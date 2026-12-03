import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {load} from '../scripts/catalog.mjs';
import {axisPoints, createWorkspace, filteredRows} from '../web/workspace-data.js';

test('Pestourie Fig. 5 pairs widths in the stated RGB order and keeps the design plane distinct from spectral peaks', () => {
  const devices = JSON.parse(readFileSync(new URL('../data/devices.json', import.meta.url)));
  const catalog = load();
  const domain = createWorkspace(catalog, devices).domains.find(d => d.id === 'metalens');
  const eligible = filteredRows(domain, {visible: true, models: null}).filter(r => r.study_id === 'pestourie2018');
  assert.equal(eligible.length, 4);
  assert.deepEqual([...new Set(eligible.map(r => r.specimen_id))], ['rgb_lens']);
  const widths = axisPoints(eligible, 'wavelength_nm', 'simulated_fwhm_um').map(p => [p.x, p.y]).sort((a, b) => a[0] - b[0]);
  assert.deepEqual(widths, [[480, .850], [530, .997], [650, .975]]);
  for (const r of eligible) {
    assert.equal(r.values.diameter_um.value, 235);
    assert.equal(r.values.na.value, .3);
    assert.equal(r.values.design_focal_um.value, 350.6);
    assert.equal(r.values.measured_focal_um, undefined);
    assert.equal(r.values.simulated_focal_um, undefined);
    if (r.values.wavelength_nm) assert.equal(r.values.simulated_fwhm_um.direction, 'x');
  }
  const controls = domain.rows.filter(r => r.study_id === 'pestourie2018' && r.comparison_exclusion);
  assert.deepEqual(controls.map(r => r.specimen_id).sort(), ['angle_lens', 'demultiplexer']);
  const task = catalog.applicationRequirements.applications.find(a => a.id === 'beam').tasks.find(t => t.id === 'three-color-common-focus');
  const results = task.metrics.flatMap(m => m.results).filter(r => r.study_id === 'pestourie2018');
  assert.deepEqual(new Set(results.map(r => r.record_id)), new Set(eligible.map(r => r.id)));
});
