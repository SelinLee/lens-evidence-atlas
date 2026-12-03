import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {load} from '../scripts/catalog.mjs';
import {axisPoints, createWorkspace, filteredRows, groupRows} from '../web/workspace-data.js';

const devices = JSON.parse(readFileSync(new URL('../data/devices.json', import.meta.url)));
const catalog = load();
const domain = createWorkspace(catalog, devices).domains.find(item => item.id === 'metalens');
const all = domain.rows.filter(row => row.study_id === 'deng2016');
const visible = filteredRows(domain, {visible: true, models: null}).filter(row => row.study_id === 'deng2016');
const values = id => all.find(row => row.id === 'deng2016_' + id).values;
const ratio = 'simulated_conversion_efficiency_ratio';

test('Deng Table 2 supplies the focusing lens efficiencies at matched incidence for each color', () => {
  assert.equal(groupRows(visible).length, 1);
  assert.equal(visible.length, 13);
  assert.deepEqual([...new Set(visible.map(row => row.specimen_id))], ['focusing_metasurface']);
  const focusing = [[.477,.401,.286],[.552,.489,.335],[.420,.382,.260]];
  const deflector = [[.531,.539,.491],[.511,.536,.508],[.347,.360,.359]];
  for (const [i, wave] of [440,550,660].entries()) {
    for (const [j, angle] of [33,45,60].entries()) {
      const id = wave + '_' + angle;
      const lens = values('focus_' + id);
      assert.equal(lens.wavelength_nm.value, wave);
      assert.equal(lens.simulated_incidence_deg.value, angle);
      assert.equal(lens[ratio].value, focusing[i][j]);
      assert.equal(lens[ratio].denominator, 'author_denominator_unreported');
      assert.equal(lens[ratio].basis, 'model');
      assert.equal(values('deflector_' + id)[ratio].value, deflector[i][j]);
    }
  }
  assert.equal(all.filter(row => row.comparison_exclusion).length, 12);
  assert.equal(axisPoints(visible, 'wavelength_nm', ratio).length, 9);
});

test('Deng keeps common focus coordinates at field level and the width statement outside FWHM', () => {
  const first = 'simulated_common_focus_first_um';
  const second = 'simulated_common_focus_second_um';
  for (const [theta, a, b] of [[33,-10.7,16.8],[60,-4.4,19.0]]) {
    assert.equal(values('field_' + theta)[first].value, a);
    assert.equal(values('field_' + theta)[second].value, b);
  }
  assert.equal(values('field_45')[first], undefined);
  assert.equal(axisPoints(visible, 'wavelength_nm', first).length, 0);
  assert.equal(values('lens').design_focal_um.value, 20);
  for (const key of ['na','diameter_um','simulated_fwhm_um','measured_focal_um','simulated_focal_um','simulated_focusing_efficiency_pct']) {
    assert.ok(visible.every(row => row.values[key] === undefined), key);
  }
  const task = catalog.applicationRequirements.applications.find(a => a.id === 'beam').tasks.find(t => t.id === 'off-axis-multicolor-focus');
  const results = task.metrics.flatMap(m => m.results).filter(r => r.study_id === 'deng2016');
  assert.deepEqual(new Set(results.map(r => r.record_id)), new Set(visible.map(r => r.id)));
});
