import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { load } from '../scripts/catalog.mjs';
import { axisPoints, createWorkspace, filteredRows, groupRows, hasVisibleLight } from '../web/workspace-data.js';

const data = JSON.parse(readFileSync(new URL('../data/devices.json', import.meta.url)));
const workspace = createWorkspace(load(), data);
const domain = workspace.domains.find(row => row.id === 'metalens');
const study = 'chen2023mwir_polarization';
const source = 'device-chen_mwir_polarization_vor_2023';

test('Chen preserves the measured radial widths and the unassigned sixth efficiency', () => {
  const rows = filteredRows(domain, {module: 'main', query: '', models: null, evidence: 'research'})
    .filter(row => row.study_id === study);
  assert.equal(rows.length, 7);
  assert.equal(groupRows(rows).length, 1);
  assert.equal(new Set(rows.map(row => row.specimen_id)).size, 1);
  assert.ok(rows.every(row => row.achromatic_type === 'discrete' && !hasVisibleLight(domain, row)));
  const report = rows.find(row => row.id.endsWith('_summary'));
  assert.equal(report.values.diameter_um.value, 400);
  assert.equal(report.values.design_focal_um.value, null);
  assert.equal(report.values.na.value, null);
  const values = rows.filter(row => row !== report).map(row => row.values);
  assert.deepEqual(values.map(value => value.wavelength_nm.value), [3000, 3600, 4500, 3000, 3600, 4500]);
  assert.deepEqual(values.map(value => value.fwhm_um.value), [8.04, 9.44, 12.43, 7.32, 9.52, 12.32]);
  assert.ok(values.every(value => value.fwhm_um.basis === 'measured' && value.fwhm_um.direction === 'radial'));
  assert.deepEqual(values.map(value => value.efficiency_at_lambda_pct.value), [36, 58.4, 74.68, 36.47, 53.34, null]);
  assert.equal(values[5].efficiency_at_lambda_pct.reported_efficiency_pct, 76.78);
  assert.equal(axisPoints(rows, 'wavelength_nm', 'fwhm_um').length, 6);
  assert.equal(axisPoints(rows, 'efficiency_lambda_nm', 'efficiency_at_lambda_pct').length, 5);
  assert.equal(axisPoints(rows, 'wavelength_nm', 'measured_focal_um').length, 0);
  assert.equal(workspace.sources.get('device-chen_mwir_polarization_si_2023').publication_source, source);
  const otherRows = domain.rows.filter(row => row.study_id === study && row.comparison_exclusion);
  assert.equal(otherRows.length, 4);
  assert.equal(otherRows.find(row => row.specimen_id === 'ten_channel_model').values.chromatic.basis, 'model');
});
