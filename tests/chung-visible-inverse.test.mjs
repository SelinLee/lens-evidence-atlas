import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import {validateDevices} from '../scripts/devices.mjs';
import {axisPoints} from '../web/workspace-data.js';

const data = JSON.parse(readFileSync(new URL('../data/devices.json', import.meta.url)));
const study = data.domains.metalens.rows.filter(row => row.study_id === 'chung2020');
const get = id => study.find(row => row.id === 'chung2020_' + id);
const mean = 'simulated_spectral_efficiency_mean_pct';
const secondary = 'simulated_secondary_axial_peak_um';

test('Chung preserves design conflicts, geometry and the distinction between computed and measured focus', () => {
  assert.equal(study.length, 64);
  assert.equal(new Set(study.map(row => row.specimen_id)).size, 25);
  const low = get('const0p1').values;
  assert.equal(low.design_focal_um.value, null);
  assert.deepEqual([low.design_focal_um.reported_text_um, low.design_focal_um.reported_diagram_um], [60, 62]);
  assert.equal(low.aperture_width_um.value, 12.5);
  assert.equal(low.diameter_um, undefined);
  const blue = get('const0p9_450').values;
  assert.deepEqual([blue.simulated_focal_um.value, blue[secondary].value], [3, 1.9]);
  assert.equal(axisPoints(study, 'wavelength_nm', 'measured_focal_um').length, 0);
  for (const id of ['const0p1', 'const0p9', 'free0p99', 'glass']) {
    const plotted = study.filter(row => row.specimen_id === id && row.values.wavelength_nm);
    assert.deepEqual(plotted.map(row => row.values.wavelength_nm.value), [450,474,500,531,565,604,648,700]);
  }
  for (const wavelength of [450,650,850]) {
    const row = get('round_' + wavelength);
    assert.equal(row.achromatic_type, 'discrete');
    assert.equal(row.values.diameter_um.value, 7.5);
    assert.equal(row.values.psf_protocol.evaluation_plane_um, 15);
  }
});

test('spectral sampling and mesh convergence retain the design and aggregation for each estimate', () => {
  const a = get('grid10'), b = get('grid30');
  assert.equal(a.specimen_id, b.specimen_id);
  assert.notEqual(a.specimen_id, get('free0p99').specimen_id);
  assert.deepEqual([a,b].map(row => [row.values[mean].evaluation_count, row.values[mean].value,
    row.values.simulated_spectral_efficiency_min_pct.value]), [[10,31,20],[30,18,1]]);
  assert.equal(b.values[mean].approximate, true);
  assert.deepEqual([20,40,80].map(div => get('mesh' + div).values[mean].value), [63.4,63,63.3]);
  assert.equal(get('glass').values.efficiency_protocol.incident_medium, 'glass');
  assert.equal(axisPoints(study, 'wavelength_nm', mean).length, 0);
});

test('validation rejects a band statistic at one wavelength and a measured classification on a modeled secondary focus', () => {
  function check(edit, message) {
    const copy = structuredClone(data);
    const row = copy.domains.metalens.rows.find(item => item.id === 'chung2020_const0p9_450');
    edit(row.values);
    assert.throws(() => validateDevices(copy), message);
  }
  check(values => {
    values[mean] = get('const0p9').values[mean];
    values.efficiency_protocol = get('const0p9').values.efficiency_protocol;
  }, /simulated spectral efficiency context/);
  check(values => { values[secondary].basis = 'measured'; }, /simulated secondary axial peak context/);
});
