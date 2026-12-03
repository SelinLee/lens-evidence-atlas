import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {load} from '../scripts/catalog.mjs';
import {axisPoints, createWorkspace, filteredRows, groupRows} from '../web/workspace-data.js';

const devices = JSON.parse(readFileSync(new URL('../data/devices.json', import.meta.url)));
const workspace = createWorkspace(load(), devices);
const lens = workspace.domains.find(domain => domain.id === 'metalens');
const rows = lens.rows.filter(row => row.study_id === 'mcclung2020');
const eligible = filteredRows(lens, {visible:true, models:null}).filter(row => row.study_id === 'mcclung2020');
const specimen = name => eligible.filter(row => row.specimen_id === name);
const values = name => rows.find(row => row.id === 'mcclung2020_' + name).values;
const xy = (data, x, y) => axisPoints(data, x, y).map(point => [point.x,point.y]);

test('McClung groups two modeled bilayers under one paper and keeps all three controls outside comparison', () => {
  assert.equal(rows.length, 20);
  assert.equal(eligible.length, 17);
  const [group] = groupRows(eligible);
  assert.equal(group.paper, 'device-mcclung_cascade_2020');
  assert.deepEqual(new Set(eligible.map(row => row.specimen_id)), new Set(['twisted','radial']));
  assert.equal(values('twisted').inter_lens_spacing_um.value, 500);
  assert.equal(values('radial').inter_lens_spacing_um.value, 1000);
  assert.equal(values('annular_radial_control').design_focal_um.value, 1400);
  assert.equal(values('annular_radial_control').simulated_spectral_focus_span_um.approximate, true);
  assert.ok(eligible.every(row => Object.values(row.values).every(cell => cell.basis === 'model')));
});

test('McClung preserves the strict shift bound, wavelength-specific NA and reference planes', () => {
  const axis = 'simulated_spectral_focus_span_um';
  const span = values('radial')[axis];
  assert.equal(span.value, null);
  assert.deepEqual(span.bound, {operator:'lt',value:5,unit:'μm'});
  assert.deepEqual(xy(eligible, 'design_focal_um', axis), []);
  assert.deepEqual(xy(eligible, 'wavelength_nm', 'na'), [[550,.21]]);
  assert.deepEqual(xy(eligible, 'wavelength_nm', 'simulated_incidence_deg'), [[550,.1]]);
  assert.deepEqual(xy(eligible, 'wavelength_nm', 'measured_focal_um'), []);
  assert.deepEqual(xy(eligible, 'wavelength_nm', 'simulated_focal_um'), []);
  assert.deepEqual(xy(specimen('twisted'), 'wavelength_nm','inter_lens_spacing_um'),
    [520,530,540,550,560,570,580].map(w => [w,500]));
  const fixed = specimen('radial').filter(row => row.values.psf_protocol?.evaluation_plane_um === 1000);
  assert.deepEqual(fixed.map(row => row.values.wavelength_nm.value), [450,500,550,600,650]);
  assert.deepEqual(xy(eligible,'dispersion_stationary_wavelength_nm','design_focal_um'), [[494.1,1000],[604.5,1000]]);
  for (const row of eligible.filter(row => row.values.dispersion_stationary_wavelength_nm)) {
    assert.equal(row.values.wavelength_nm, undefined);
  }
});
