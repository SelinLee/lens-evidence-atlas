import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { axisPoints, createWorkspace, filteredRows, groupRows, valueSources } from '../web/workspace-data.js';
import { load } from '../scripts/catalog.mjs';

test('Dai links five reproduced experimental profiles to one device and preserves evidence limits', () => {
  const devices = JSON.parse(fs.readFileSync(new URL('../data/devices.json', import.meta.url)));
  const atlas = createWorkspace(load(), devices);
  const metalens = atlas.domains.find(domain => domain.id === 'metalens');
  const rows = filteredRows(metalens, { visible: true, achromatic: 'discrete', models: null }).filter(row => row.study_id === 'dai2021holographic');
  const wavelengths = [520, 555, 632.8, 660, 690];
  const widths = ['0.458', '0.419', '0.408', '0.43', '0.477'];
  const paper = 'device-dai_holo_acs_2021';

  assert.equal(rows.length, 6);
  assert.equal(groupRows(rows).length, 1);
  assert.ok(rows.every(row => row.paper === paper));
  assert.equal(new Set(rows.map(row => row.specimen_id)).size, 1);
  assert.deepEqual(axisPoints(rows, 'wavelength_nm', 'na').map(point => [point.x, point.y]),
    wavelengths.map(wavelength => [wavelength, 0.95]));
  assert.deepEqual(axisPoints(rows, 'wavelength_nm', 'measured_focal_um'), []);
  assert.deepEqual(axisPoints(rows, 'wavelength_nm', 'fwhm_um'), []);

  const { values } = rows.find(row => row.id.endsWith('_summary'));
  assert.equal(values.fwhm_um.value, null);
  assert.match(values.fwhm_um.display, /0\.408–0\.477λ/);
  assert.equal(values.focus_variation_um.value, null);
  assert.equal(values.diameter_um.value, null);
  assert.equal(values.design_focal_um.value, null);
  assert.ok(valueSources(values.chromatic).includes('device-dai_holo_crossref_2021'));
  assert.ok(valueSources(values.chromatic).includes('device-dai_holo_openalex_2021'));
  assert.equal(values.lambda_min_nm, undefined);
  assert.equal(values.lambda_max_nm, undefined);
  assert.deepEqual(values.chromatic.separately_reported_simulation_bands_nm, [[510, 590], [620, 700]]);

  const spectralRows = rows.filter(row => row.values.wavelength_nm);
  for (const [index, row] of spectralRows.entries()) {
    const { psf_protocol: psf, fwhm_um: width, measured_focal_um: focal } = row.values;
    assert.match(psf.location, new RegExp('图 3d.*第 ' + (index + 1) + ' 列'));
    assert.equal(psf.basis, 'measured');
    assert.equal(psf.evaluation_plane_um, null);
    assert.equal(focal.value, null);
    assert.equal(width.basis, 'unresolved');
    assert.ok(width.display.startsWith(widths[index] + 'λ'));
    assert.ok(valueSources(psf).every(source =>
      source === paper || atlas.sources.get(source).publication_source === paper));
  }
});
