import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {load} from '../scripts/catalog.mjs';
import {validateDevices} from '../scripts/devices.mjs';
import {axisPoints, createWorkspace, groupRows, hasVisibleLight} from '../web/workspace-data.js';

const read = name => JSON.parse(readFileSync(new URL('../data/' + name + '.json', import.meta.url)));
const devices = read('devices');
const atlas = createWorkspace(load(), devices);
const lens = atlas.domains.find(d => d.id === 'metalens');
const rows = lens.rows.filter(r => r.study_id === 'chang2024');
const scans = rows.filter(r => r.values.psf_relay_objective_na);
const simulations = rows.filter(r => r.values.simulated_layer_offset_nm);

test('Chang has four seven-wavelength focal scans under the correct relay objectives', () => {
  assert.deepEqual(groupRows(rows).map(g => g.paper), ['device-chang_dispersion_2024']);
  assert.equal(scans.length, 28);
  assert.ok(scans.every(r => hasVisibleLight(lens,r) && r.achromatic_type === 'continuous'));
  for (const [d,na,relay,mag,z,figure] of [
    [16,.27,.6,50,[15,55],'S8'], [66,.11,.25,10,[210,480],'S9'],
    [200,.04,.25,10,[1600,3400],'S10'], [400,.02,.25,10,[8000,17000],'3D']
  ]) {
    const samples = scans.filter(r => r.specimen_id === 'd' + d);
    assert.deepEqual(samples.map(r => r.values.wavelength_nm.value), [400,450,500,550,600,650,700]);
    for (const {values:v} of samples) {
      assert.equal(v.diameter_um.value,d);
      assert.equal(v.na.value,na);
      assert.equal(v.psf_relay_objective_na.value,relay);
      assert.equal(v.psf_protocol.relay_magnification,mag);
      assert.deepEqual(v.psf_protocol.displayed_z_range_um,z);
      assert.ok(v.wavelength_nm.location.includes('Fig. ' + figure));
      assert.equal(v.psf_protocol.evaluation_plane_rule,null);
      assert.equal(v.measured_focal_um.value,null);
      assert.equal(v.strehl.value,null);
      assert.equal(v.design_focal_um?.value,d===400 ? 12500 : undefined);
      assert.equal(v.mtf_curve?.data_availability.status,d===400 ? 'curves_only' : undefined);
    }
  }
  for (const y of ['measured_focal_um','strehl','fwhm_um','efficiency_band_mean_pct','author_reported_mtf_cutoff_lpmm']) {
    assert.deepEqual(axisPoints(scans,'wavelength_nm',y),[]);
  }
});

test('Chang peak efficiency appears once and group estimates do not become specimen means', () => {
  assert.deepEqual(axisPoints(rows,'efficiency_lambda_nm','efficiency_at_lambda_pct')
    .map(p => [p.row.id,p.x,p.y]), [['chang2024_d66_psf_550',550,88]]);
  for (const {values:v} of scans) {
    const rule = v.efficiency_protocol;
    assert.deepEqual(rule.group_diameters_um,[16,200].includes(v.diameter_um.value) ? [16,200] : [66,400]);
    assert.equal(rule.denominator,'incident_through_aperture');
    assert.equal(rule.integration_extent_fwhm,3);
    assert.equal(rule.extent_kind,null);
  }
});

test('Chang alignment changes belong to an independent numerical design, not the measured NA 0.27 lens', () => {
  assert.deepEqual(simulations.map(r => r.values.simulated_layer_offset_nm.value),[0,500,1000]);
  assert.equal(new Set(simulations.map(r => r.specimen_id)).size,3);
  for(const r of simulations){
    assert.ok(hasVisibleLight(lens,r));
    assert.equal(r.values.diameter_um.value,2*r.values.diameter_um.radius_um);
    assert.equal(r.values.diameter_um.value,24.36);
    assert.ok(Object.values(r.values).every(v => v.basis==='model'));
    assert.ok(!r.values.efficiency_at_lambda_pct && !r.values.measured_focal_um && !r.values.wavelength_nm);
  }
  const task = read('application_requirements').applications.find(a=>a.id==='beam')
    .tasks.find(t=>t.id==='transmissive-visible-focus');
  const items=task.metrics.flatMap(m=>m.results).filter(r=>r.study_id==='chang2024');
  assert.equal(items.length,36);
  assert.deepEqual(new Set(items.map(item=>item.record_id)),new Set([...scans,...simulations,
    ...rows.filter(r=>/^chang2024_d\d+$/.test(r.id))].map(r=>r.id)));
  assert.ok(items.every(r=>r.supportingRefs.length>0));
});

test('Relay objective and offset validations reject inconsistent context', () => {
  const d = structuredClone(devices);
  const find = id => d.domains.metalens.rows.find(r=>r.id==='chang2024_'+id).values;
  const catalog=load();
  const relay=find('d16_psf_400').psf_relay_objective_na;
  relay.value=.27;
  assert.throws(()=>validateDevices(d,catalog), /PSF relay objective context/);
  relay.value=.6;
  find('alignment_500').simulated_layer_offset_nm.basis='measured';
  assert.throws(()=>validateDevices(d,catalog), /simulated layer alignment context/);
});
