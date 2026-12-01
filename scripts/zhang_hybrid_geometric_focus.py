"""Recompute per-wavelength geometric best focus from Zhang et al.'s 8 mm models.

Usage: python scripts/zhang_hybrid_geometric_focus.py /path/to/DeepHybridMetalens
Writes CSV to stdout. Distances are in micrometres relative to the author's
fixed model sensor. Requires the author's Python dependencies and a Git checkout.
"""
import argparse
import contextlib
import csv
import math
import os
import runpy
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

os.environ.setdefault("MPLBACKEND", "Agg")
import torch

REVISION = "2a5d4ecb157af59e733b4d2e7660f95938a36cdf"
SCRIPT = Path("hybrid_optimize/Load_optimized_Geometric_hybrid_vs_SingleLens.py")
PRESCRIPTION = Path("results/Optimize_Geometric_hybrid_achromatic/optimized_lens.mat")


def best_focus(lens, wavelength, sampling_radius, fixed_radius_um):
    ray = lens.sample_ray(wavelength.unsqueeze(0), M=201, R=sampling_radius,
                          sampling="grid", valid=True)
    outgoing, valid = lens.trace(ray)
    origins = outgoing.o[valid].detach().double()
    directions = outgoing.d[valid].detach().double()
    slopes = directions[:, :2] / directions[:, 2:3]
    # In final image-space air each ray has p(z0 + h) = p(z0) + h * slope.
    fixed_z = lens.d_sensor
    fixed_xy = origins[:, :2] + (fixed_z - origins[:, 2:3]) * slopes
    h = -(fixed_xy * slopes).sum() / slopes.square().sum()
    minimum_um = (fixed_xy + h * slopes).square().sum(1).mean().sqrt().item() * 1000
    rms0_um = fixed_xy.square().sum(1).mean().sqrt().item() * 1000
    if not math.isclose(rms0_um, fixed_radius_um, abs_tol=0.001):
        raise ValueError("Fixed-plane radius differs from the author's trace")
    if minimum_um > fixed_radius_um + 0.001:
        raise ValueError("Minimum RMS exceeds the fixed-plane RMS")
    try:
        lens.d_sensor = fixed_z + h.item()
        check_ray = lens.sample_ray(wavelength.unsqueeze(0), M=201, R=sampling_radius,
                                    sampling="grid", valid=True)
        direct_xy = lens.trace_to_sensor(check_ray, ignore_invalid=True)[:, :2].detach().double()
        direct_um = direct_xy.square().sum(1).mean().sqrt().item() * 1000
        if not math.isclose(minimum_um, direct_um, abs_tol=0.001):
            raise ValueError(f"Shifted-plane radius {minimum_um} differs from direct trace {direct_um}")
    finally:
        lens.d_sensor = fixed_z
    return len(origins), h.item() * 1000, minimum_um


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("checkout", type=Path)
    checkout = parser.parse_args().checkout.resolve()
    inputs = [str(SCRIPT), "diffoptics", str(Path("hybrid_optimize") / PRESCRIPTION)]
    subprocess.run(["git", "-C", str(checkout), "diff", "--quiet", REVISION, "--", *inputs],
                   check=True)
    torch.set_num_threads(1)
    with tempfile.TemporaryDirectory() as directory, contextlib.chdir(directory):
        PRESCRIPTION.parent.mkdir(parents=True)
        shutil.copyfile(checkout / "hybrid_optimize" / PRESCRIPTION, PRESCRIPTION)
        with contextlib.redirect_stdout(sys.stderr):
            model = runpy.run_path(str(checkout / SCRIPT))
        writer = csv.writer(sys.stdout, lineterminator="\n")
        writer.writerow(["model", "wavelength_nm", "valid_rays", "fixed_rms_um",
                         "best_plane_offset_um", "minimum_rms_um"])
        for name, key in [("hybrid", "hybrid_lens"), ("control", "single_lens")]:
            lens = model[key]
            fixed = model["hybrid_RMS" if name == "hybrid" else "single_RMS"]
            for wave, radius in zip(model["wavelengths"], fixed, strict=True):
                count, offset, minimum = best_focus(lens, wave, model["R_sampling"], radius)
                writer.writerow([name, int(wave.item()), count, radius, offset, minimum])


if __name__ == "__main__":
    main()
