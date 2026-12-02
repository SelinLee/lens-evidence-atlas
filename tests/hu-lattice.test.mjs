import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {axisPoints,createWorkspace,filteredRows} from '../web/workspace-data.js';
import {load} from '../scripts/catalog.mjs';
import {validateDevices} from '../scripts/devices.mjs';

const db = JSON.parse(readFileSync(new URL('../data/devices.json',import.meta.url)));
const catalog = load();
const domain = createWorkspace(catalog, db).domains.find(d => d.id === 'metalens');
const rows = domain.rows.filter(r => r.study_id === 'hu2016lattice');
const byId = id => rows.find(r => r.id === 'hu2016lattice_' + id);

test('Hu four discrete targets separate design wavelengths, diagnostic wavelengths and numerical repeats', () => {
 assert.equal(rows.length,28);
 for (const f of [3,5,7,10]) {
  const specimen = rows.filter(r => r.specimen_id === 'hu2016lattice_f' + f);
  const spectral = specimen.filter(r => Number.isFinite(r.values.wavelength_nm?.value));
  assert.deepEqual(spectral.map(r => r.values.wavelength_nm.value), f === 10 ? [600,785,980] : [532,600,690,785,900,980,1080]);
  assert.deepEqual(spectral.filter(r => r.values.wavelength_nm.design_wavelength).map(r => r.values.wavelength_nm.value),[600,785,980]);
  assert.equal(byId('f'+f+'_summary').values.psf_protocol.optimization_repetitions,16);
 }
 assert.ok(rows.every(r => r.achromatic_type === 'discrete' && !r.values.measured_focal_um));
 const visible = filteredRows(domain,{visible:true,models:rows.map(r=>r.id)});
 assert.equal(visible.length,14);
 assert.ok(!visible.some(r => r.values.wavelength_nm?.value > 780));
});

test('Hu seven-colour model aggregate preserves the strict bound and a numeric percent only for its reference design', () => {
 const short = byId('f3_summary').values.simulated_max_focal_error_pct;
 const long = byId('f7_summary').values.simulated_max_focal_error_um;
 assert.deepEqual([short.value,short.reference_focal_um,short.denominator],[34,3,'design_focal_length']);
 assert.deepEqual([long.value,long.strict_upper_bound_um,long.reference_focal_um],[null,1.4,7]);
 assert.deepEqual(axisPoints(rows,'design_focal_um','simulated_max_focal_error_pct').map(p => [p.x,p.y]),[[3,34]]);
 assert.deepEqual(axisPoints(rows,'design_focal_um','simulated_max_focal_error_um'),[]);
 const draft = structuredClone(db);
 const bound = draft.domains.metalens.rows.find(r=>r.id==='hu2016lattice_f7_summary').values.simulated_max_focal_error_um;
 bound.value = 1.4;
 assert.throws(() => validateDevices(draft),/simulated maximum focal error context/);
 const beam = catalog.applicationRequirements.applications.find(a => a.id === 'beam');
 const task = beam.tasks.find(t => t.id === 'visible-nir-three-wavelength-focus');
 const huResults = task.metrics.find(m => m.id === 'axial-error').results.filter(r => r.study_id === 'hu2016lattice');
 assert.deepEqual(huResults.map(r => [r.record_id, r.anchor]),[['hu2016lattice_f3_summary','#page=21'],['hu2016lattice_f7_summary','#page=21']]);
});
