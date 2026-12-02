import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { axisPoints, createWorkspace, filteredRows, groupRows } from '../web/workspace-data.js';
import { load } from '../scripts/catalog.mjs';

const data = JSON.parse(fs.readFileSync(new URL('../data/devices.json', import.meta.url)));
const atlas = createWorkspace(load(), data);
const lenses = atlas.domains.find(domain => domain.id === 'metalens');

test('Zhao keeps the tested QCL wavelength separate from the design band and directional curve-only widths', () => {
  const rows = lenses.rows.filter(row => row.study_id === 'zhao2020amp');
  assert.equal(groupRows(rows).length, 1);
  assert.equal(rows.length, 2);
  const summary = rows.find(row => row.id.endsWith('_summary')).values;
  const measured = rows.find(row => row.id.endsWith('_qcl254')).values;
  assert.deepEqual(summary.chromatic.tested_frequency_range_thz, [2.4, 2.6]);
  assert.equal(summary.lambda_min_nm.basis, 'model');
  assert.equal(summary.lambda_max_nm.basis, 'model');
  assert.equal(measured.frequency_thz.value, 2.54);
  assert.equal(measured.wavelength_nm.value, 118110);
  assert.equal(measured.measured_focal_um.value, null);
  assert.deepEqual([measured.fwhm_x_um.direction, measured.fwhm_y_um.direction], ['x', 'y']);
  assert.equal(measured.fwhm_x_um.value, null);
  assert.equal(measured.fwhm_y_um.value, null);
  assert.ok(!filteredRows(lenses, { visible: true, models: null }).some(row => row.study_id === 'zhao2020amp'));
});

test('Yuan preserves three single-color values and the simultaneous RGB evidence at their shared measured plane', () => {
  const rows = filteredRows(lenses, { visible: true, models: null }).filter(row => row.study_id === 'yuan2017rgbsol');
  assert.equal(rows.length, 11);
  assert.equal(groupRows(rows).length, 1);
  assert.deepEqual(axisPoints(rows, 'wavelength_nm', 'efficiency_at_lambda_pct').map(point => [point.x, point.y]),
    [[405, 1.54], [532, 1.18], [633, 1.35]]);
  const measured = rows.filter(row => row.specimen_id === 'rgb_binary_mask' && row.values.wavelength_nm);
  assert.deepEqual(measured.map(row => row.values.fwhm_um.value), [0.219, 0.237, 0.289]);
  assert.deepEqual(measured.map(row => row.values.fwhm_um.reported_error.value), [0.012, 0.021, 0.006]);
  for (const { values } of measured) {
    assert.equal(values.psf_protocol.evaluation_plane_um, 10);
    assert.equal(values.psf_protocol.collection_objective_na, 0.95);
    assert.equal(values.na.value, 0.894);
    assert.equal(values.na.basis, 'model');
    assert.equal(values.measured_focal_um.value, null);
    assert.equal(values.efficiency_protocol.denominator, 'incident_energy');
    assert.equal(values.efficiency_protocol.integration_radius_um, null);
  }
  const simultaneous = rows.find(row => row.id.endsWith('_simultaneous')).values;
  assert.deepEqual(simultaneous.chromatic.sample_wavelengths_nm, [405, 532, 633]);
  assert.equal(simultaneous.fwhm_um, undefined);
});

test('Yuan links the design target, the two modeled masks and the fixed measurement plane to the corresponding task results', () => {
  const rows = lenses.rows.filter(row => row.study_id === 'yuan2017rgbsol');
  const app = JSON.parse(fs.readFileSync(new URL('../data/application_requirements.json', import.meta.url)));
  const outcomes = app.applications.flatMap(a => a.tasks.flatMap(t => t.metrics.flatMap(m => m.results))).filter(r => r.study_id === 'yuan2017rgbsol');
  assert.deepEqual(new Set(outcomes.map(r => r.record_id)), new Set(rows.map(r => r.id)));
  assert.equal(rows.find(r => r.id.endsWith('_summary')).values.design_transverse_fwhm_lambda.value, 0.4);
  for (const row of rows.filter(r => r.specimen_id === 'rgb_binary_mask')) {
    assert.equal(row.values.fixed_psf_plane_um.value, 10);
    assert.equal(row.values.psf_protocol.evaluation_plane, 'fixed_physical_plane');
    assert.equal(row.values.simulated_fwhm_um, undefined);
  }
  const coefficients = {rgb_mask_model: [0.523, 0.422, 0.438], four_mask_model: [0.52, 0.41, 0.43, 0.42]};
  for (const [specimen, values] of Object.entries(coefficients)) {
    const models = rows.filter(row => row.specimen_id === specimen);
    assert.deepEqual(models.map(r => r.values.simulated_fwhm_um.original_value), values);
    for (const {values: v} of models) {
      assert.equal(v.fwhm_um, undefined);
      assert.equal(v.efficiency_at_lambda_pct, undefined);
      assert.equal(v.simulated_fwhm_um.value, Number((v.simulated_fwhm_um.original_value * v.wavelength_nm.value / 1000).toFixed(3)));
    }
  }
});
