import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {load} from '../scripts/catalog.mjs';
import {axisPoints, createWorkspace, filteredRows, groupRows} from '../web/workspace-data.js';

const devices = JSON.parse(readFileSync(new URL('../data/devices.json', import.meta.url)));
const atlas = createWorkspace(load(), devices);
const lens = atlas.domains.find(domain => domain.id === 'metalens');
const rows = lens.rows.filter(row => row.study_id === 'zheng2015graphene');
const [white, broad] = rows;
const radius = 'first_zone_radius_um';

test('Zheng white-light focus dimensions stay with the 1.2 µm ring design', () => {
  assert.equal(rows.length, 2);
  assert.equal(groupRows(rows).length, 1);
  const visible = filteredRows(lens, {visible:true,models:null}).filter(row => row.study_id === white.study_id);
  assert.deepEqual(visible.map(row => row.id), [white.id]);
  assert.equal(white.values.chromatic.basis, 'model');
  for (const [metric, width] of [['polychromatic_lateral_focus_fwhm_um',0.577], ['polychromatic_axial_focus_fwhm_um',1.56]]) {
    assert.deepEqual(axisPoints(visible, radius, metric).map(({x,y}) => [x,y]), [[1.2,width]]);
    assert.equal(white.values[metric].basis, 'derived_from_measurement');
  }
  for (const metric of ['measured_focal_um','wavelength_nm','focus_shift_um','diameter_um','na','design_focal_um','efficiency_band_mean_pct']) {
    assert.equal(white.values[metric], undefined);
  }
  assert.equal(atlas.sources.get('device-zheng_go_2015').bibliography.authors.split(',')[0], 'Zheng');
});

test('Zheng broadband intensity specimen retains its own band and strict efficiency lower bound', () => {
  assert.ok(broad.comparison_exclusion);
  assert.equal(broad.values[radius].value, 3.3);
  assert.deepEqual([broad.values.lambda_min_nm.value,broad.values.lambda_max_nm.value], [450,1500]);
  assert.equal(broad.values.efficiency_band_mean_pct.value, null);
  assert.deepEqual(broad.values.efficiency_band_mean_pct.bound, {operator:'gt',value:32,unit:'%'});
  assert.equal(broad.values.polychromatic_lateral_focus_fwhm_um, undefined);
  assert.equal(broad.values.polychromatic_axial_focus_fwhm_um, undefined);
  assert.equal(atlas.sources.get('device-zheng_go_sup_2015').publication_source,'device-zheng_go_2015');
});
