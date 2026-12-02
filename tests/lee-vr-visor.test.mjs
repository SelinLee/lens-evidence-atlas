import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {load} from '../scripts/catalog.mjs';
import {axisPoints, createWorkspace, groupRows, hasVisibleLight} from '../web/workspace-data.js';

const data = JSON.parse(readFileSync(new URL('../data/devices.json', import.meta.url)));
const atlas = createWorkspace(load(), data);
const lens = atlas.domains.find(domain => domain.id === 'metalens');
const rows = lens.rows.filter(row => row.study_id === 'lee2026vrvisor');
const laser = rows.filter(row => row.specimen_id === 'laser_bench');
const filters = rows.filter(row => row.specimen_id === 'oled_eye_5_filtered');

test('Lee VR visor links one discrete three-color eyepiece to the measured laser PSFs', () => {
  assert.equal(groupRows(rows).length, 1);
  assert.equal(rows.length, 11);
  assert.ok(rows.every(row => hasVisibleLight(lens, row) && row.achromatic_type === 'discrete'));
  assert.deepEqual(axisPoints(laser, 'wavelength_nm', 'psf_sensor_pixel_pitch_um').map(({x,y}) => [x,y]),
    [[474,2.4], [521,2.4], [617,2.4]]);
  for (const {values} of laser) {
    assert.equal(values.diameter_um.value, 10000);
    assert.equal(values.design_focal_um.value, 20000);
    assert.equal(values.na.value, 0.25);
    assert.equal(values.mtf_curve.basis, 'derived_from_measurement');
    assert.equal(values.mtf_curve.orientation, 'radial_average');
    assert.equal(values.mtf_curve.data_availability.numeric_mtf, null);
    assert.equal(values.measured_focal_um, undefined);
  }
});

test('Lee OLED filter widths and physical eye-model irises remain tied to their display configuration', () => {
  assert.deepEqual(axisPoints(filters, 'wavelength_nm', 'illumination_bandwidth_nm').map(({x,y}) => [x,y]),
    [[473,3], [520,10], [620,10]]);
  assert.ok(filters.every(row => row.values.eye_model_iris_diameter_mm.value === 5));
  const irises = rows.filter(row => row.id.includes('_iris_'));
  assert.deepEqual(irises.map(row => row.values.eye_model_iris_diameter_mm.value), [1,7]);
  assert.ok(irises.every(row => row.values.wavelength_nm === undefined));
  assert.ok(rows.find(row => row.id.endsWith('_tube')).values.eye_model_iris_diameter_mm === undefined);
  assert.equal(atlas.sources.get('device-lee_vr_author_2026').publication_source, 'device-lee_vr_2026');
});
