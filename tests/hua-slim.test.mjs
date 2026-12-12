import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {load} from '../scripts/catalog.mjs';
import {axisPoints, createWorkspace, groupRows, hasVisibleLight} from '../web/workspace-data.js';

const read = name => JSON.parse(readFileSync(new URL('../data/' + name + '.json', import.meta.url)));
const lens = createWorkspace(load(), read('devices')).domains.find(d => d.id === 'metalens');
const study = 'hua2022slim';
const rows = lens.rows.filter(row => row.study_id === study);
const pairs = metric => axisPoints(rows, 'wavelength_nm', metric).map(p => [p.x, p.y]);

test('Hua 2022 corrects longitudinal color while deliberately separating the transverse foci', () => {
  assert.equal(rows.length, 25);
  assert.deepEqual(groupRows(rows).map(g => g.paper), ['device-hua_slim_pdf_2022']);
  assert.ok(rows.every(r => r.achromatic_type === 'continuous' && hasVisibleLight(lens, r)));
  const design = rows.find(r => r.id === study + '_design').values;
  assert.equal(design.chromatic.correction_axis, 'longitudinal');
  assert.equal(design.chromatic.transverse_dispersion, 'intentional');
  assert.deepEqual(design.chromatic.array_shape, [48, 48]);
  assert.equal(design.design_focal_um.value, 165);
  assert.equal(design.diameter_um.value, 30);
  assert.deepEqual(pairs('design_transverse_focus_x_um'), [[400, 11.15], [667, -13.85]]);
  assert.deepEqual(rows.filter(r => r.values.wavelength_nm?.basis === 'model')
    .map(r => r.values.wavelength_nm.value), [400, 450, 500, 550, 600, 667]);
  for (const key of ['na', 'measured_focal_um', 'simulated_focal_x_um', 'fwhm_um', 'resolved_test_line_width_um']) {
    assert.deepEqual(pairs(key), []);
  }
});

test('Hua laser powers, filter calibration and spectral reconstructions keep separate denominators and axes', () => {
  assert.deepEqual(pairs('efficiency_at_lambda_pct'), [[633, 39], [520, 55], [455, 72]]);
  for (const {values: v} of rows.filter(r => r.values.efficiency_at_lambda_pct)) {
    assert.equal(v.efficiency_lambda_nm.value, v.wavelength_nm.value);
    assert.equal(v.efficiency_at_lambda_pct.basis, 'measured');
    assert.equal(v.efficiency_protocol.denominator, 'incident_light');
    assert.equal(v.efficiency_protocol.integration_aperture_diameter_um, null);
    assert.equal(v.illumination_bandwidth_nm, undefined);
  }
  const calibration = rows.filter(r => r.specimen_id === 'array_calibration');
  assert.deepEqual(calibration.map(r => r.values.wavelength_nm.value), [450, 500, 550, 600, 650]);
  assert.ok(calibration.every(r => r.values.illumination_bandwidth_nm.value === 10 && r.values.chromatic.lateral_shift_um === null));
  const images = rows.filter(r => r.specimen_id === 'array_image' && r.values.wavelength_nm);
  assert.deepEqual(images.map(r => r.values.wavelength_nm.value), [450, 500, 550, 600, 650]);
  assert.ok(images.every(r => !r.values.illumination_bandwidth_nm));
  const systems = rows.filter(r => r.values.reconstructed_spectral_resolution_nm);
  assert.deepEqual(systems.map(r => r.values.reconstructed_spectral_resolution_nm.value), [8, 4, 3]);
  assert.ok(systems.every(r => !r.values.wavelength_nm && r.values.reconstructed_spectral_resolution_nm.basis === 'reconstruction'));
  assert.equal(new Set(systems.map(r => r.specimen_id)).size, 3);
});

test('Hua applications lead to all and only the corresponding measurements and configurations', () => {
  assert.deepEqual(read('achromatic_applications').studies[study].needs.map(n => n.application), ['array', 'hyperspectral', 'beam']);
  const results = read('application_requirements').applications.flatMap(a => a.tasks)
    .flatMap(t => t.metrics).flatMap(m => m.results).filter(r => r.study_id === study);
  assert.deepEqual(results.map(r => r.record_id).sort(), rows.map(r => r.id).sort());
  assert.ok(results.every(r => r.supportingRefs.length > 0));
});
