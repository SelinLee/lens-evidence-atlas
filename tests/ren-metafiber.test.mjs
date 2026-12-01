import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { load } from '../scripts/catalog.mjs';
import { validateDevices } from '../scripts/devices.mjs';
import { axisPoints, createWorkspace, groupRows, hasVisibleLight } from '../web/workspace-data.js';

const data = JSON.parse(readFileSync(new URL('../data/devices.json', import.meta.url)));
const workspace = createWorkspace(load(), data);
const lens = workspace.domains.find(domain => domain.id === 'metalens');
const rows = lens.rows.filter(row => row.study_id === 'ren2022metafiber');
const specimen = name => rows.filter(row => row.specimen_id === name);
const waves = [1250, 1350, 1450, 1550, 1650];

test('Ren uses one publication for the measured lenses, confocal systems and simulations', () => {
 const [paper, ...extra] = groupRows(rows);
 assert.deepEqual(extra, []);
 assert.equal(paper.paper, 'device-ren_metafiber_pdf_2022');
 assert.equal(workspace.sources.get('device-ren_metafiber_si_2022').publication_source, paper.paper);
 assert.equal(workspace.sources.get('device-ren_metafiber_review_2022').publication_source, paper.paper);
 assert.equal(workspace.sources.get('device-ren_metafiber_author_thesis_2024').publication_source, paper.paper);
 assert.equal(rows.length, 56);
 assert.equal(new Set(rows.map(row => row.specimen_id)).size, 21);
 assert.ok(rows.every(row => !hasVisibleLight(lens, row)));
});

test('Ren reports three distinct efficiency ratios and preserves the author basis of its focal measurements', () => {
 for (const [type, expectedWidths, totals] of [
  ['glass_achromat', [3.03, 3.83, 3.79, 3.84, 4.24], [14.13, 18.11, 24.58, 30.87, 32.01]],
  ['glass_control', null, [20.11, 24.58, 27, 30.1, 30.96]],
  ['fiber_achromat', [4.97, 5.45, 5.81, 6.27, 6.74], null],
 ]) {
  const measured = specimen(type).filter(row => row.values.wavelength_nm);
  assert.deepEqual(measured.map(row => row.values.wavelength_nm.value), waves);
  assert.equal(measured[0].values.diameter_um.value, 100);
  assert.equal(measured[0].values.na.value, type === 'fiber_achromat' ? 0.12 : 0.2);
  if (expectedWidths) assert.deepEqual(measured.map(row => row.values.fwhm_um.value), expectedWidths);
  if (!totals) {
   assert.ok(measured.every(row => !row.values.efficiency_at_lambda_pct));
   continue;
  }
  assert.deepEqual(measured.map(row => row.values.efficiency_at_lambda_pct.value), totals);
  for (const {values} of measured) {
   assert.equal(values.optical_transmittance_pct.denominator, 'incident_light_total_intensity');
   assert.equal(values.focusing_efficiency_transmitted_pct.denominator, 'transmitted_power');
   assert.equal(values.efficiency_protocol.focus_region_dimension_kind, null);
  }
 }
 const control = specimen('glass_control');
 const spectral = control.filter(row => row.values.wavelength_nm);
 assert.deepEqual(spectral.map(row => row.values.measured_focal_um.value), [306, null, null, null, 225]);
 const endpoints = [spectral[0], spectral.at(-1)];
 assert.deepEqual(endpoints.map(row => row.values.axial_focus_offset_um.value), [56,-25]);
 assert.ok(endpoints.every(row => {
  const peak = row.values.measured_focal_um;
  return peak.basis === 'measured' &&
   peak.sourceIds.includes('device-ren_metafiber_author_thesis_2024') &&
   peak.note.includes('Fig. 3E') &&
   row.values.axial_focus_offset_um.reference_plane_um === 250;
 }));
 const span = control.find(row => row.values.focus_variation_protocol).values.focus_variation_um;
 assert.equal(span.value,81);
 assert.equal(span.calculation_origin,'atlas');
 assert.deepEqual(span.sample_wavelengths_nm,[1250,1650]);
 assert.deepEqual(span.measurement_record_ids,endpoints.map(row => row.id));
 assert.equal(axisPoints(rows, 'wavelength_nm', 'measured_focal_um').length, 3);
 const reported = specimen('glass_achromat').find(row => row.values.wavelength_nm?.value === 1650).values;
 assert.equal(reported.measured_focal_um.value, 225);
 assert.equal(reported.axial_focus_offset_um.value, -25);
 assert.equal(reported.axial_focus_offset_um.calculation_origin, 'atlas');
 assert.equal(reported.psf_protocol.collection_objective_magnification,10);
 assert.equal(reported.psf_protocol.collection_objective_na,0.2);
 const fiber = specimen('fiber_achromat').find(row => !row.values.wavelength_nm).values;
 assert.equal(fiber.material.support_tower_sidewall_thickness_um,10);
 assert.equal(fiber.psf_protocol.axial_step_um,0.5);
 assert.equal(fiber.psf_protocol.collection_objective_na,0.8);
 assert.deepEqual(specimen('model_s11_control').map(row => row.values.simulated_focal_um.value), [292, 271, 258, 237, 217]);
 const invalid = structuredClone(data);
 const sample = invalid.domains.metalens.rows.find(row => row.id === 'ren2022metafiber_glass_achromat_1250');
 sample.values.efficiency_protocol.denominator = 'transmitted_power';
 assert.throws(() => validateDevices(invalid), /optical power ratio context/);
});

test('Ren task results link the experimental charts, glass model and fiber measurements to their own records', () => {
 const study = 'ren2022metafiber';
 const raw = data.domains.metalens.rows.filter(row => row.study_id === study);
 const requirements = JSON.parse(readFileSync(new URL('../data/application_requirements.json', import.meta.url)));
 const readings = requirements.applications.flatMap(app => app.tasks.flatMap(task =>
  task.metrics.flatMap(metric => metric.results.filter(result => result.study_id === study))));
 const eligible = raw.filter(row => !row.comparison_exclusion);
 assert.deepEqual(new Set(readings.map(result => result.record_id)), new Set(eligible.map(row => row.id)));
 const curve = raw.filter(row => row.id.includes('_chart_curve_'));
 assert.deepEqual(curve.map(row => row.values.wavelength_nm.value), waves);
 assert.ok(curve.every(row => !row.values.reported_chart_contrast && row.values.chromatic.basis === 'derived_from_measurement'));
 const sampling = raw.filter(row => row.id.includes('_pitch_model_'));
 assert.equal(sampling.length, 8);
 assert.ok(sampling.every(row => row.comparison_exclusion && row.values.simulated_focal_um.basis === 'model'));
 assert.deepEqual(sampling.map(row => row.values.simulated_focal_um.value), [218,223,229,231,236,238,239,240]);
 const slice = raw.find(row => row.id.endsWith('_offaxis_slice_7p5'));
 assert.equal(slice.values.simulated_off_axis_image_height_um.value, 52);
 assert.equal(slice.values.simulated_off_axis_image_height_um.basis, 'model');
 for (const [kind, widths] of [['glass_achromat',[3.05,3.52,3.82,4.01,4.32]], ['fiber_achromat',[5.41,5.83,6.23,6.63,7.13]]]) {
  const points = specimen(kind).filter(row => row.values.wavelength_nm);
  assert.deepEqual(points.map(row => row.values.diffraction_limited_reference_fwhm_um.value), widths);
 }
 const broadband = raw.find(row => row.id.endsWith('_confocal_achromat_broadband'));
 assert.equal(broadband.values.resolved_test_line_width_um.value, 4.92);
 assert.equal(broadband.values.wavelength_nm.value, null);
});
