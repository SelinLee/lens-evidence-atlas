import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {load} from '../scripts/catalog.mjs';
import {axisPoints, createWorkspace, filteredRows, valueSources} from '../web/workspace-data.js';

const devices = JSON.parse(readFileSync(new URL('../data/devices.json', import.meta.url)));
const atlas = createWorkspace(load(), devices);
const domain = atlas.domains.find(item => item.id === 'metalens');
const study = 'wang2025dispersionmicrowave';
const paper = 'device-wang_dual_layer_mw_2025';
const rows = domain.rows.filter(row => row.study_id === study);
const select = options => filteredRows(domain, {models: null, ...options}).filter(row => row.study_id === study);

test('Wang preserves seven measured frequencies and the original curve-only focal and efficiency evidence', () => {
  const active = select({achromatic: 'continuous'});
  assert.equal(rows.length, 20);
  assert.equal(active.length, 13);
  assert.deepEqual([...new Set(rows.map(row => row.paper))], [paper]);
  assert.deepEqual(select({visible: true}), []);
  const full = active.filter(row => row.specimen_id === 'full_achromat' && row.values.frequency_thz);
  assert.deepEqual(full.map(row => row.values.frequency_thz.original_value), [7, 8, 9, 10, 11, 12, 13]);
  assert.deepEqual(axisPoints(full, 'frequency_thz', 'design_focal_um').map(({x, y}) => [x, y]),
    [7, 8, 9, 10, 11, 12, 13].map(ghz => [ghz / 1000, 30000]));
  for (const row of full) {
    assert.equal(row.values.wavelength_nm.value, Math.round(299792458 / row.values.frequency_thz.original_value));
    assert.equal(row.values.measured_focal_um.value, null);
    assert.equal(row.values.fwhm_um.value, null);
    assert.equal(row.values.efficiency_at_lambda_pct.value, null);
    assert.equal(row.values.efficiency_protocol.integration_radius_fwhm_factor, 1.5);
    assert.equal(row.values.efficiency_protocol.denominator, 'total_incident_power');
  }
  const summary = active.find(row => row.id.endsWith('full_summary')).values;
  assert.equal(summary.focus_variation_um.value, null);
  assert.equal(summary.focus_variation_um.reported_bound_fraction_of_center_wavelength, .05);
  assert.equal(summary.mtf_curve.frequency_unit, 'lp/m');
  assert.deepEqual(summary.mtf_curve.frequency_axis_extent, [0, 180]);
  assert.equal(summary.mtf_curve.data_availability.author_numeric_mtf, null);
  assert.equal(summary.mtf_curve.data_availability.raw_psf, null);
  assert.ok(valueSources(summary.mtf_curve).every(id => id === paper || atlas.sources.get(id).publication_source === paper));
});

test('Wang comparison includes the corrected segment and keeps off-band dispersion and target convolution distinct', () => {
  const active = select({achromatic: 'continuous'});
  const segmented = active.filter(row => row.specimen_id === 'segment_achromat' && row.values.frequency_thz);
  assert.deepEqual(segmented.map(row => row.values.frequency_thz.original_value), [7, 8, 9]);
  assert.ok(segmented.every(row => row.values.design_focal_um.value === 95000 && row.values.measured_focal_um.value === null));
  const archived = rows.filter(row => row.comparison_exclusion);
  assert.equal(archived.length, 7);
  assert.deepEqual(archived.filter(row => row.specimen_id === 'segment_achromat')
    .map(row => row.values.frequency_thz.original_value), [10, 11, 12, 13]);
  const imaging = active.find(row => row.specimen_id === 'full_computational_imaging').values;
  assert.equal(imaging.chromatic.basis, 'reconstruction');
  assert.equal(imaging.chromatic.author_reconstructed_label_1_line_width_mm, 30);
  assert.equal(imaging.resolved_test_line_width_um, undefined);
});
