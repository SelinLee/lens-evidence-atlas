import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { load } from '../scripts/catalog.mjs';
import { validateDevices } from '../scripts/devices.mjs';
import { axisPoints, createWorkspace, filteredRows, groupRows } from '../web/workspace-data.js';

const raw = JSON.parse(readFileSync(new URL('../data/devices.json', import.meta.url)));
const atlas = createWorkspace(load(), raw);
const lens = atlas.domains.find(domain => domain.id === 'metalens');
const study = 'shi2018multiwavelength';
const rows = lens.rows.filter(row => row.study_id === study);
const byId = suffix => rows.find(row => row.id === study + '_' + suffix).values;
const xy = points => points.map(point => [point.x, point.y]);

test('Shi plots four published axial foci and their 9 µm span for one specimen', () => {
  const [group] = groupRows(rows);
  assert.equal(groupRows(rows).length, 1);
  assert.equal(group.paper, 'device-shi_multicolor_2018');
  assert.equal(atlas.sources.get('device-shi_multicolor_si_2018').publication_source, group.paper);
  assert.equal(rows.length, 18);
  assert.equal(new Set(rows.map(row => row.specimen_id)).size, 4);
  assert.equal(filteredRows(lens, {query:'Shi 2018',visible:true,models:null}).filter(row => row.study_id === study).length, 16);
  assert.deepEqual(xy(axisPoints(rows.filter(row => !row.id.endsWith('_off_design')),'wavelength_nm','measured_focal_um')), [[460,979],[540,985],[567,976],[700,982]]);
  assert.deepEqual(xy(axisPoints(rows,'diameter_um','focus_variation_um')), [[400,9]]);
  const mam = byId('mam_summary');
  assert.equal(mam.design_focal_um.value, null);
  assert.deepEqual(mam.focus_variation_um.measurement_record_ids, [460,540,567,700].map(wave => study+'_mam_'+wave));
  assert.equal(mam.focus_variation_um.calculation_origin, 'atlas');
  assert.equal(mam.psf_protocol.scan_step_um, 3);
  assert.equal(mam.psf_protocol.coarse_scan_step_um, 10);
  const changed = structuredClone(raw);
  changed.domains.metalens.rows.find(row => row.id === study+'_mam_540').values.measured_focal_um.value = 984;
  assert.throws(() => validateDevices(changed), /focal variation context/);
});

test('Shi records off-design axial peaks from the original supplement separately from the four-design-wavelength result', () => {
  const offDesign = rows.filter(row => row.id.endsWith('_off_design'));
  const supplement = 'device-shi_multicolor_original_si_2018';
  assert.equal(atlas.sources.get(supplement).publication_source, 'device-shi_multicolor_2018');
  assert.ok(offDesign.every(row => row.specimen_id === 'mam'));
  assert.deepEqual(xy(axisPoints(offDesign,'wavelength_nm','measured_focal_um')), [[510,870],[520,1030]]);
  assert.deepEqual(xy(axisPoints(offDesign,'wavelength_nm','secondary_axial_peak_um')), [[510,1050]]);

  for (const row of offDesign) {
    const {measured_focal_um: peak, psf_protocol: protocol} = row.values;
    assert.equal(peak.source, supplement);
    assert.equal(peak.reference_plane, 'mam_surface');
    assert.equal(protocol.reference_plane, peak.reference_plane);
    assert.match(peak.location, /p\.6.*Fig\. S7/);
  }

  const unitConflict = byId('mam_520_off_design').secondary_axial_peak_um;
  assert.equal(unitConflict.value, null);
  assert.match(unitConflict.display, /0\.85 nm/);
});

test('Shi keeps each Strehl and silver-mirror referenced efficiency with its published wavelength', () => {
  assert.deepEqual(xy(axisPoints(rows,'wavelength_nm','strehl')), [[460,.86],[540,.91],[567,.81],[700,.92]]);
  assert.deepEqual(xy(axisPoints(rows,'efficiency_lambda_nm','efficiency_at_lambda_pct')), [[460,17.7],[540,16],[567,21.4],[700,22.6]]);
  for (const wavelength of [460,540,567,700]) {
    const values = byId('mam_'+wavelength);
    assert.equal(values.strehl.normalization, 'same_focused_power_as_diffraction_limited_psf');
    const power = values.efficiency_protocol;
    assert.equal(power.denominator, 'adjusted_same_size_silver_mirror_reflected_power');
    assert.equal(power.iris_diameter_um, 250);
    assert.equal(power.reference_mirror_diameter_um, 400);
    assert.equal(power.calibration_mirror_diameter_um, 200);
  }
});

test('Shi preserves both fixed-plane vortex sets with their distinct charges and author efficiency text', () => {
  for (const [device,spectra] of [
    ['wcbg1',[[455,2,31],[540,1,37],[700,0,33]]],
    ['wcbg2',[[480,1,31],[515,0,32],[690,0,33]]]
  ]) {
    assert.equal(byId(device+'_summary').design_focal_um.value, 980);
    for (const [wavelength,charge,efficiency] of spectra) {
      const values = byId(device+'_'+wavelength);
      assert.equal(values.psf_protocol.evaluation_plane_um, 980);
      assert.equal(values.chromatic.topological_charge, charge);
      assert.equal(values.measured_focal_um.value, null);
      assert.equal(values.efficiency_at_lambda_pct.value, null);
      assert.equal(values.efficiency_at_lambda_pct.reported_author_pct, efficiency);
    }
  }
  assert.deepEqual(xy(axisPoints(rows,'wavelength_nm','fwhm_x_um')), []);
});

test('Shi uses the measured 540 nm focal position as the reference for four signed offsets', () => {
  const key = 'axial_color_shift_from_reference_wavelength_um';
  assert.deepEqual(xy(axisPoints(rows, 'wavelength_nm', key)), [[460,-6],[540,0],[567,-9],[700,-3]]);
  for (const wave of [460,540,567,700]) {
    const values = byId('mam_' + wave);
    assert.equal(values.measured_focal_um.reference_plane, 'mam_surface');
    assert.equal(values[key].reference_record_id, study + '_mam_540');
    assert.equal(values[key].reference_focal_um, 985);
    assert.equal(values[key].calculation_origin, 'atlas');
  }
  const changed = structuredClone(raw);
  const cell = changed.domains.metalens.rows.find(row => row.id === study + '_mam_460').values[key];
  cell.reference_record_id = study + '_wcbg1_540';
  assert.throws(() => validateDevices(changed), /reference-wavelength axial color shift inputs/);
});

test('Shi S8 holds three simulated wavelengths on a shared but unquantified plane', () => {
  const model = rows.filter(row => row.specimen_id === 'wcbg_highna_model');
  assert.deepEqual(xy(axisPoints(model, 'wavelength_nm', 'na')), [[600,.8],[535,.8],[512,.8]]);
  assert.deepEqual(model.map(row => row.values.chromatic.topological_charge), [0,1,0]);
  for (const row of model) {
    assert.ok(Object.values(row.values).every(cell => cell.basis === 'model' && cell.calculation_origin === 'authors'));
    assert.equal(row.values.chromatic.focus_mode, 'shared_focal_plane');
    assert.equal(row.values.measured_focal_um, undefined);
    assert.equal(row.values.diameter_um, undefined);
    assert.equal(row.values.design_focal_um, undefined);
  }
});
