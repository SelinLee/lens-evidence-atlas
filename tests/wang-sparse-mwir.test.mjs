import assert from 'node:assert/strict';
import fs from 'node:fs';
import {test} from 'node:test';
import {load} from '../scripts/catalog.mjs';
import {axisPoints, createWorkspace, filteredRows, groupRows} from '../web/workspace-data.js';

test('Wang MS-ID keeps finite-conjugate filtered captures, model spectra and the control traceable', () => {
  const devices = JSON.parse(fs.readFileSync(new URL('../data/devices.json', import.meta.url)));
  const atlas = createWorkspace(load(), devices);
  const domain = atlas.domains.find(candidate => candidate.id === 'metalens');
  const rows = domain.rows.filter(row => row.study_id === 'wang2026mwir_sparse');
  const optical = rows.filter(row => row.specimen_id === 'msid_imaging');
  const modeled = rows.filter(row => row.specimen_id === 'msid_model');
  const captures = optical.filter(row => row.values.wavelength_nm);

  assert.equal(groupRows(rows).length, 1);
  assert.equal(optical.length, 7);
  assert.equal(modeled.length, 5);
  assert.equal(rows.filter(row => row.comparison_exclusion).length, 1);
  assert.equal(filteredRows(domain, {visible: true, models: null})
    .filter(row => row.study_id === 'wang2026mwir_sparse').length, 0);
  assert.deepEqual(axisPoints(captures, 'wavelength_nm', 'diameter_um').map(({x, y}) => [x, y]),
    [3250, 3500, 4500, 5000].map(wavelength => [wavelength, 89000]));
  const conflicts = captures.filter(row => row.values.wavelength_nm.value === null);
  assert.deepEqual(conflicts.map(row => {
    const filter = row.values.wavelength_nm;
    return [filter.filter_center_figure_nm, filter.filter_center_specification_nm, filter.filter_fwhm_nm];
  }), [[3400, 3420, 180], [3950, 3930, 170]]);
  assert.ok(captures.every(row => row.values.measured_image_distance_um.value === null && !row.values.fwhm_um &&
    row.values.illumination.object_distance_m === 8 && row.values.illumination.reference_wavelength_nm === 4500));
  assert.deepEqual(axisPoints(modeled, 'wavelength_nm', 'simulated_focal_um').map(({x, y}) => [x, y]), [
    [3000, 356060], [3500, 356124], [4000, 356128], [4500, 356055], [5000, 356110],
  ]);
  assert.deepEqual(modeled.map(row => row.values.simulated_fwhm_um.value), [15, 17.1, 21.1, 22.9, 24.6]);
  assert.equal(axisPoints(rows, 'wavelength_nm', 'measured_focal_um').length, 0);
  assert.equal(axisPoints(rows, 'wavelength_nm', 'efficiency_at_lambda_pct').length, 0);
});
