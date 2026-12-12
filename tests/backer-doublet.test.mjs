import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {load} from '../scripts/catalog.mjs';
import {axisPoints, createWorkspace, filteredRows} from '../web/workspace-data.js';

test('Backer Fig. 3 keeps the two designs apart and the disputed z scale off the focal-position axis', () => {
  const devices = JSON.parse(readFileSync(new URL('../data/devices.json', import.meta.url)));
  const domain = createWorkspace(load(), devices).domains.find(d => d.id === 'metalens');
  const backer = r => r.study_id === 'backer2019';
  const rows = filteredRows(domain, {visible: true, models: null}).filter(backer);
  const controls = domain.rows.filter(r => backer(r) && r.comparison_exclusion);
  assert.equal(rows.length, 10);
  assert.equal(controls.length, 9);
  assert.ok(controls.every(r => r.specimen_id === 'rear_only'));
  assert.ok(rows.every(r => r.specimen_id === 'doublet' && r.achromatic_type === 'continuous'));
  assert.deepEqual(filteredRows(domain, {hybrid: true, models: null}).filter(backer), []);
  const waves = [480,500,520,540,560,580,600,620,640];
  for (const set of [rows, controls]) {
    assert.deepEqual(set.filter(r => r.values.wavelength_nm).map(r => r.values.wavelength_nm.value), waves);
  }
  for (const key of ['measured_focal_um', 'simulated_focal_um', 'simulated_focal_offset_from_design_um', 'simulated_focusing_efficiency_pct']) {
    assert.deepEqual(axisPoints(rows, 'wavelength_nm', key), []);
  }
  for (const {values} of rows) {
    assert.equal(values.design_focal_um.value, 2000);
    assert.equal(values.design_focal_um.reference_plane, 'rear_metasurface');
    assert.equal(values.inter_lens_spacing_um.value, 1000);
    assert.equal(values.efficiency_protocol.integration_radius_um, 1.6);
    if (values.wavelength_nm) {
      assert.equal(values.simulated_focal_um.value, null);
      assert.match(values.simulated_focal_um.note, /2 mm.*200 μm/);
    }
  }
});
