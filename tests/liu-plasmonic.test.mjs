import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {load} from '../scripts/catalog.mjs';
import {validateDevices} from '../scripts/devices.mjs';
import {axisPoints, createWorkspace, groupRows, hasVisibleLight} from '../web/workspace-data.js';

const read = file => JSON.parse(readFileSync(new URL('../data/' + file + '.json', import.meta.url)));
const devices = read('devices');
const catalog = load();
const lens = createWorkspace(catalog, devices).domains.find(d => d.id === 'metalens');
const rows = lens.rows.filter(r => r.study_id === 'liu2025plasmonic');
const [band, ...rest] = rows;
const spectra = rest.filter(r => Number.isFinite(r.values.frequency_thz?.value));
const average = rest.at(-1);

test('Liu microwave sweeps retain one sample, four measured frequencies and a common reference plane', () => {
  assert.equal(rows.length, 6);
  assert.equal(groupRows(rows).length, 1);
  assert.equal(new Set(rows.map(r => r.specimen_id)).size, 1);
  assert.ok(rows.every(r => r.paper === 'device-liu_plasmonic_2025' && !hasVisibleLight(lens,r)));
  assert.deepEqual(spectra.map(r => r.values.frequency_thz.original_value), [9,9.5,10,10.5]);
  assert.deepEqual(axisPoints(spectra,'frequency_thz','design_focal_um').map(p => [p.x,p.y]),
    [[.009,100000],[.0095,100000],[.01,100000],[.0105,100000]]);
  assert.deepEqual(axisPoints(rows,'frequency_thz','measured_focal_um'), []);
  for (const r of spectra) {
    assert.equal(r.values.wavelength_nm.value, Math.round(299792458 / r.values.frequency_thz.original_value));
    assert.equal(r.values.chromatic.reference_plane_um, 100000);
    assert.equal(r.values.fwhm_x_um.value, null);
    assert.equal(r.values.efficiency_at_lambda_pct.value, null);
  }
  assert.equal(band.values.na.value, null);
  assert.equal(band.values.na.simulated_band_mean_lower_bound, .8);
  assert.deepEqual(band.values.chromatic.simulated_frequencies_ghz, [8,8.5,9,9.5,10,10.5,11]);
});

test('Liu experimental efficiency mean keeps its unknown averaging interval separate from the operating band', () => {
  const values = average.values;
  assert.equal(values.efficiency_band_mean_pct.value, 60);
  assert.equal(values.efficiency_band_mean_pct.averaging_band_status, 'unreported');
  assert.equal(values.efficiency_protocol.window_x_fwhm_multiple, 6);
  assert.equal(values.efficiency_protocol.power_denominator, null);
  assert.deepEqual(values.chromatic.curve_range_ghz, [8.5,11]);
  assert.deepEqual(values.chromatic.achromatic_band_ghz, [9,10.5]);
  assert.deepEqual(axisPoints(rows,'lambda_min_nm','efficiency_band_mean_pct'), []);
  for (const edit of [
    v => { v.lambda_min_nm = structuredClone(band.values.lambda_min_nm); },
    v => { v.efficiency_band_mean_pct.basis = 'model'; },
    v => { delete v.efficiency_band_mean_pct.averaging_band_status; }
  ]) {
    const copy = structuredClone(devices);
    edit(copy.domains.metalens.rows.find(r => r.id === average.id).values);
    assert.throws(() => validateDevices(copy,catalog), /efficiency band mean/);
  }
});

test('Liu task links the four measured scans, the efficiency summary and the simulated NA to their source materials', () => {
  const uses=read('achromatic_applications').studies.liu2025plasmonic;
  assert.deepEqual(uses.needs.map(n => [n.application,n.stage]), [['beam','component']]);
  const task=read('application_requirements').applications.find(a => a.id === 'beam').tasks.find(t => t.id === 'common-microwave-focus');
  const samples=task.metrics.flatMap(m => m.results).filter(r => r.study_id === 'liu2025plasmonic');
  assert.equal(samples.length,11);
  assert.deepEqual(new Set(samples.map(s => s.record_id)),new Set(rows.map(r => r.id)));
  assert.equal(samples.find(s => s.value==='60%').record_id, average.id);
  assert.equal(samples.find(s => s.value==='>0.8').kind, '模拟 · 带内平均 NA 下界');
  assert.ok(samples.every(s => s.study_id === 'liu2025plasmonic' && s.location && s.conditions));
});
