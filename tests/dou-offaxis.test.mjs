import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import {load} from '../scripts/catalog.mjs';
import {axisPoints, createWorkspace, groupRows} from '../web/workspace-data.js';

const devices = JSON.parse(fs.readFileSync(new URL('../data/devices.json', import.meta.url)));
const lens = createWorkspace(load(), devices).domains.find(domain => domain.id === 'metalens');
const rows = lens.rows.filter(row => row.study_id === 'dou2020');
const values = tag => rows.find(row => row.id === 'dou2020_' + tag).values;

test('Dou preserves the three angle-selected model inputs and the sign of the focal residual', () => {
  assert.equal(groupRows(rows).length, 1);
  assert.equal(rows.length, 13);
  for (const [wave, angle, peak, shift, width] of [
    [473, 0, 49.9, -.10, .592], [532, -17, 49.45, -.55, .669], [632, 17, 50.05, .05, .730]
  ]) {
    const v = values('te_' + wave);
    assert.equal(v.simulated_incidence_deg.signed_angle_deg, angle);
    assert.equal(v.simulated_focal_um.value, peak);
    assert.equal(v.simulated_fwhm_um.direction, 'y');
    assert.equal(v.simulated_fwhm_um.value, width);
    assert.equal(v.simulated_focal_offset_from_design_um.reference_focal_um, 50);
    assert.equal(v.simulated_focal_offset_from_design_um.value, shift);
    assert.equal(v.simulated_focal_offset_from_design_um.calculation_origin, 'atlas');
  }
  assert.equal(axisPoints(rows, 'wavelength_nm', 'measured_focal_um').length, 0);
  assert.equal(axisPoints(rows, 'wavelength_nm', 'simulated_focal_um').length, 3);
});

test('Dou keeps the conflicting TM panel label, pupil efficiency and image-channel ratios separate', () => {
  const tm = values('tm_red');
  assert.equal(tm.wavelength_nm.value, null);
  assert.equal(tm.wavelength_nm.panel_wavelength_nm, 532);
  assert.equal(tm.wavelength_nm.caption_wavelength_nm, 632);
  assert.equal(tm.simulated_focal_um, undefined);
  assert.equal(values('power_532').simulated_focusing_efficiency_pct.denominator, 'author_denominator_unreported');
  assert.equal(values('power_532').polarization, undefined);
  assert.equal(values('dmd_532').simulated_reflected_channel_intensity_ratio.value, .878);
  assert.equal(values('dmd_532').simulated_input_channel_intensity_ratio.value, 1.138);
  const projection = load().applicationRequirements.applications.find(app => app.id === 'projection');
  assert.equal(projection.tasks[0].metrics.flatMap(metric => metric.results).length, 13);
});
