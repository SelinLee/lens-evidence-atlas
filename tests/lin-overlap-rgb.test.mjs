import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {load} from '../scripts/catalog.mjs';
import {axisPoints, createWorkspace, filteredRows} from '../web/workspace-data.js';

test('Lin and Johnson keep the three per-color efficiencies and the broadband lower bound on their respective models', () => {
  const devices = JSON.parse(readFileSync(new URL('../data/devices.json', import.meta.url)));
  const domain = createWorkspace(load(), devices).domains.find(d => d.id === 'metalens');
  const rows = filteredRows(domain, {visible: true, models: null}).filter(r => r.study_id === 'lin2019overlap');
  const rgb = rows.filter(r => r.achromatic_type === 'discrete');
  const broadband = rows.filter(r => r.specimen_id === 'broadband');
  assert.equal(rows.length, 27);
  assert.equal(rgb.length, 16);
  assert.deepEqual(new Set(rgb.map(r => r.specimen_id)), new Set(['lpa', 'oda_small', 'oda_mid', 'oda_large']));
  assert.deepEqual(broadband.filter(r => r.values.wavelength_nm).map(r => r.values.wavelength_nm.value).sort((a,b) => a-b),
    [480, 504, 529, 553, 578, 602, 627, 651, 676, 700]);
  const efficiencies = axisPoints(rows, 'wavelength_nm', 'simulated_focusing_efficiency_pct');
  assert.deepEqual(efficiencies.map(p => [p.x, p.y]).sort((a,b) => a[0]-b[0]), [[480,35], [560,48], [700,45]]);
  for (const row of rows) {
    assert.equal(row.values.diameter_um.value, 140);
    assert.equal(row.values.na.value, .71);
    assert.equal(row.values.design_focal_um?.value, row.specimen_id === 'broadband' ? undefined : 70);
    for (const key of ['measured_focal_um', 'simulated_focal_um', 'simulated_fwhm_um']) assert.equal(row.values[key], undefined);
    const eff = row.values.simulated_focusing_efficiency_pct;
    if (eff) {
      assert.equal(row.specimen_id, 'oda_large');
      assert.equal(eff.integration_radius_fwhm, 3);
      assert.equal(eff.denominator, 'incident_power_on_metalens');
    }
  }
  const mean = 'simulated_spectral_efficiency_mean_pct';
  const bound = broadband.find(r => r.values[mean]).values[mean];
  assert.equal(bound.value, null);
  assert.deepEqual(bound.bound, {operator:'gt',value:50});
  assert.deepEqual(axisPoints(broadband, 'diameter_um', mean), []);
  const discreteMean = rgb.find(r => r.values[mean]).values[mean];
  assert.equal(discreteMean.value, 43);
  assert.equal(discreteMean.approximate, true);
});
