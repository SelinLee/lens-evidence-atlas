import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {load} from '../scripts/catalog.mjs';
import {validateDevices} from '../scripts/devices.mjs';
import {axisPoints, createWorkspace, filteredRows} from '../web/workspace-data.js';

const fraction = 'simulated_focal_fraction_of_image_plane_pct';
const mean = 'simulated_mean_transmittance_pct';
const readDevices = () => JSON.parse(readFileSync(new URL('../data/devices.json', import.meta.url)));

test('the freeform RGB lens uses one specimen, two simulation methods and an unresolved published NA', () => {
  const domain = createWorkspace(load(), readDevices()).domains.find(d => d.id === 'metalens');
  const rows = filteredRows(domain, {visible: true, models: null}).filter(r => r.study_id === 'lin2019freeform');
  assert.equal(rows.length, 7);
  assert.equal(new Set(rows.map(r => r.specimen_id)).size, 1);
  assert.deepEqual(axisPoints(rows, 'diameter_um', 'na'), []);
  for (const r of rows) {
    assert.equal(r.values.na.body_na, .71);
    assert.equal(r.values.na.figure_caption_na, .45);
    assert.equal(r.values.simulated_focusing_efficiency_pct, undefined);
    assert.equal(r.values.measured_focal_um, undefined);
  }
  const results = method => rows.filter(r => r.values[fraction]?.model_method === method)
    .sort((a,b) => a.values.wavelength_nm.value-b.values.wavelength_nm.value);
  assert.deepEqual(results('full').map(r => [r.values.wavelength_nm.value,r.values[fraction].value,r.values.simulated_fwhm_um.value]),
    [[470,45,.3572],[540,50,.3888],[650,51,.4615]]);
  assert.deepEqual(results('lpa').map(r => [r.values[fraction].value,r.values.simulated_fwhm_um]), [[60,undefined],[55,undefined],[78,undefined]]);
  assert.deepEqual(axisPoints(rows,'diameter_um',mean).map(p => [p.x,p.y]),[[130,71]]);
});

test('a converted simulated width must reproduce the author wavelength scale, and a focal fraction needs its image-plane denominator', () => {
  const devices = readDevices();
  const row = devices.domains.metalens.rows.find(r => r.id === 'lin2019freeform_full_540');
  row.values.simulated_fwhm_um.value *= 1.1;
  assert.throws(() => validateDevices(devices), /simulated transverse focal width context/);
  row.values.simulated_fwhm_um.value = .3888;
  row.values[fraction].denominator = 'incident_power_on_metalens';
  assert.throws(() => validateDevices(devices), /simulated power ratio context/);
});
