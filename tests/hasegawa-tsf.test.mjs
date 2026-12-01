import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {validateDevices} from '../scripts/devices.mjs';

const data = JSON.parse(readFileSync(new URL('../data/devices.json', import.meta.url)));
const rows = data.domains.metalens.rows.filter(row => row.study_id === 'hasegawa2026');
const configuration = id => rows.filter(row => row.specimen_id === id).map(row => row.values);
const measurements = id => configuration(id).filter(values => Number.isFinite(values.wavelength_nm?.value));

test('Hasegawa axial findings keep two conjugates and the unprinted peaks distinct', () => {
 const laser = measurements('laser');
 const halogen = measurements('halogen');
 const camera = configuration('camera');
 assert.deepEqual(laser.map(v => v.wavelength_nm.value), [450, 532, 633]);
 assert.deepEqual(halogen.map(v => v.wavelength_nm.value), [400, 450, 490, 532, 580, 633, 680]);
 assert.deepEqual(laser.map(v => v.measured_focal_um.value), [5070, 5030, 4980]);
 assert.deepEqual(halogen.map(v => v.measured_image_distance_um.value), [null, 5080, null, 5100, null, 5110, null]);
 assert.ok(halogen.every(v => v.measured_focal_um === undefined && v.design_image_distance_um === undefined));
 assert.ok(halogen.every(v => v.measured_image_distance_um.reference_plane === v.psf_protocol.reference_plane));
 assert.ok(halogen.filter(v => v.axial_focus_offset_um).every(v => v.axial_focus_offset_um.reference_metric === 'design_focal_um' &&
   v.axial_focus_offset_um.reference_plane_um === 5050));
 assert.deepEqual(laser.map(v => v.axial_focus_offset_um.value), [20, -20, -70]);
 assert.deepEqual(halogen.map(v => v.axial_focus_offset_um?.value ?? null), [null, 30, null, 50, null, 60, null]);
 assert.ok(halogen.every(v => v.psf_protocol.object_distance_m === 0.5 && !v.mtf_curve));
 assert.ok([...laser, ...halogen].every(v => v.psf_protocol.detector_pixel_pitch_um === 3.45 &&
   v.psf_protocol.collection_objective_nominal_na === 0.42 &&
   v.psf_protocol.calibrated_object_space_pixel_um === null && v.psf_protocol.axial_step_um === null));
 assert.ok(halogen.every(v => v.illumination.filter_fwhm_nm === null));
 assert.ok([...laser, ...halogen, ...camera].every(v => v.diameter_um.value === 1000 && v.na.value === 0.1 && !v.lambda_min_nm && !v.lambda_max_nm));
 assert.equal(camera.length, 5);
 assert.ok(camera.every(v => !v.wavelength_nm && !v.psf_protocol && !v.mtf_curve));
 assert.ok(halogen.every(v => v.illumination.lamp_model === 'Ocean Optics HL-2000-LL' &&
   v.illumination.pinhole_diameter_um === 1000));
});

test('Hasegawa pseudo-white target criterion stays tied to the camera and nominal object-side line width', () => {
 const camera = configuration('camera');
 assert.ok(camera.every(v => v.illumination.camera_family_nominal_pixel_pitch_um === 2 &&
   v.illumination.effective_sensor_sampling_um === null && v.illumination.camera_suffix === null));
 const [white, blue, green, red, cube] = camera;
 assert.ok([white, blue, green, red].every(v => v.illumination.magnification === 0.38));
 assert.equal(cube.illumination.magnification, null);
 const width = white.resolved_test_line_width_um;
 assert.equal(width.author_frequency_lpmm, 10);
 assert.equal(width.author_frequency_reference_plane, null);
 assert.equal(width.contrast_threshold, 0.15);
 assert.equal(width.contrast_threshold_operator, 'gt');
 assert.equal(width.value, Number((500 / 2 ** (3 + 2 / 6)).toFixed(3)));
 assert.equal(width.measurement_plane, 'object_target_nominal');
 assert.equal(width.calculation_origin, 'atlas');
 assert.equal(width.basis, 'derived_from_measurement');
 assert.ok([blue, green, red, cube].every(v => !v.resolved_test_line_width_um));
 for (const id of width.sourceIds) {
   assert.equal(data.sources.find(source => source.id === id).publication_source, 'hasegawa_tsf_2026');
 }
});

test('Hasegawa spans bind the reported input positions to the same conjugate', () => {
 const summaries = rows.filter(row => row.id.endsWith('_rgb_span'));
 assert.deepEqual(summaries.map(r => [r.specimen_id, r.values.focus_variation_um.value]), [['laser', 90], ['halogen', 30]]);
 assert.deepEqual(summaries.map(r => r.values.focus_variation_um.input_metric), ['measured_focal_um', 'measured_image_distance_um']);
 assert.ok(summaries.every(r => r.values.wavelength_nm.value === null && r.values.focus_variation_um.calculation_origin === 'atlas'));
 const domain = data.domains.metalens;
 const check = selected => validateDevices({...data, domains: {metalens: {...domain, rows: selected}}});
 assert.equal(check(rows), true);
 const mixed = structuredClone(rows);
 const span = mixed.find(r => r.id === 'hasegawa2026_halogen_rgb_span').values.focus_variation_um;
 span.measurement_record_ids[0] = 'hasegawa2026_laser_450';
 assert.throws(() => check(mixed), /focal variation context/);
 const reference = structuredClone(rows);
 reference.find(r => r.id === 'hasegawa2026_halogen_450').values.axial_focus_offset_um.reference_metric = 'measured_image_distance_um';
 assert.throws(() => check(reference), /atlas axial offset reference\/input/);
});

test('Hasegawa power ratios use distinct denominators and the x-direction MTF remains a curve', () => {
 const laser = measurements('laser');
 assert.deepEqual(laser.map(v => v.fwhm_x_um.value), [2.75, 2.65, 3.39]);
 assert.deepEqual(laser.map(v => v.strehl.display), ['0.80', '0.97', '0.95']);
 assert.deepEqual(laser.map(v => v.optical_transmittance_pct.value), [55, 80, 82]);
 assert.deepEqual(laser.map(v => v.focusing_efficiency_transmitted_pct.value), [8, 26, 23]);
 assert.deepEqual(laser.map(v => v.efficiency_at_lambda_pct.value), [4.4, 20.8, 18.9]);
 assert.deepEqual(laser.map(v => v.diffraction_limited_reference_fwhm_um.value), [2.25, 2.64, 3.05]);
 assert.ok(laser.every(v => v.diffraction_limited_reference_fwhm_um.basis === 'model'));
 for (const values of laser) {
  assert.equal(values.optical_transmittance_pct.denominator, 'incident_through_aperture');
  assert.equal(values.focusing_efficiency_transmitted_pct.denominator, 'transmitted_power');
  assert.equal(values.efficiency_at_lambda_pct.denominator, 'incident_through_aperture');
  assert.equal(values.efficiency_at_lambda_pct.basis, 'derived_from_measurement');
  assert.equal(values.efficiency_at_lambda_pct.calculation_origin, 'atlas');
  assert.equal(values.efficiency_at_lambda_pct.approximate, true);
  assert.equal(values.efficiency_lambda_nm.value, values.wavelength_nm.value);
  assert.equal(values.efficiency_protocol.focus_region_geometry, null);
  assert.equal(values.mtf_curve.direction, 'x');
  assert.equal(values.mtf_curve.data_availability, 'curves_only');
  assert.equal(values.mtf_curve.frequency_unit, 'cycles/mm');
 }
 const invalidRow = structuredClone(rows[0]);
 invalidRow.values.focusing_efficiency_transmitted_pct.denominator = 'incident_through_aperture';
 const {metrics} = data.domains.metalens;
 assert.throws(() => validateDevices({...data, domains: {metalens: {metrics, rows: [invalidRow]}}}), /optical power ratio context/);
 const incorrectProduct = structuredClone(rows[0]);
 incorrectProduct.values.efficiency_at_lambda_pct.value = 8;
 assert.throws(() => validateDevices({...data, domains: {metalens: {metrics, rows: [incorrectProduct]}}}), /incident efficiency from measured power ratios/);
});

test('Hasegawa records optimization and PSF metrics only on their original models', () => {
 const before = configuration('cylindrical1000_before');
 const after = configuration('cylindrical1000_after');
 const [small] = configuration('model30_optimized');
 assert.equal(rows.length, 25);
 assert.ok(small && small.diameter_um.value === 30 && small.diameter_um.basis === 'model');
 assert.equal(small.simulated_focal_um.value, null);
 assert.deepEqual([small.simulated_focal_um.reported_center_um, small.simulated_focal_um.reported_spread_um], [150, 6]);
 assert.equal(small.simulated_focal_um.spread_definition, null);
 assert.equal(small.psf_protocol.transverse_model_geometry, 'x_row_with_periodic_y');
 assert.equal(small.wavelength_nm, undefined);
 assert.equal(small.simulated_focusing_efficiency_pct, undefined);
 const [polarizationModel] = configuration('model30_polarization');
 assert.equal(polarizationModel.simulated_focal_um, undefined);
 assert.equal(polarizationModel.simulated_focusing_efficiency_pct.value, null);
 assert.deepEqual(polarizationModel.simulated_focusing_efficiency_pct.bound, {operator:'gt', value:80});
 assert.deepEqual(before.map(v => v.simulated_phase_strehl.value), [.74, .53, .33]);
 assert.deepEqual(after.map(v => v.simulated_phase_strehl.value), [.78, .61, .54]);
 assert.deepEqual(after.map(v => v.simulated_psf_strehl.value), [.98, .97, .95]);
 assert.ok(before.every(v => !v.simulated_psf_strehl && !v.psf_protocol.dc_bias_optimized));
 assert.ok(after.every(v => v.simulated_psf_strehl.power_normalization_window_um === 50 && v.psf_protocol.dc_bias_optimized));
 for (const stage of [before, after]) {
  assert.deepEqual(stage.map(v => v.wavelength_nm.value), [450, 532, 633]);
  assert.ok(stage.every(v => v.cylindrical_aperture_width_um.value === 1000 && v.wavelength_nm.basis === 'model'));
  assert.ok(stage.every(v => !v.diameter_um && !v.strehl && !v.measured_focal_um));
 }
 const laser = measurements('laser');
 assert.deepEqual(laser.map(v => v.fwhm_x_um.theoretical_reference_fwhm_um), [2.25, 2.64, 3.05]);
 assert.ok(laser.every(v => !v.simulated_psf_strehl && !v.simulated_phase_strehl));
 const bad = structuredClone(rows.find(row => row.id === 'hasegawa2026_cyl1000_after_450'));
 bad.values.wavelength_nm.basis = 'measured';
 const {metrics} = data.domains.metalens;
 assert.throws(() => validateDevices({...data, domains:{metalens:{metrics,rows:[bad]}}}), /simulated Strehl context/);
});

test('Hasegawa magnification and the figure insets are specific to the four chart captures', () => {
 const camera=configuration('camera');
 const charts=camera.filter(v=>v.illumination.target==='USAF 1951');
 assert.equal(charts.length,4);
 assert.equal(camera.length,5);
 assert.ok(camera.every(v=>v.imaging_object_distance_mm.value===20 && v.illumination.common_sensor_plane_between_colors===null));
 for(const v of charts){
  assert.equal(v.imaging_magnification_abs.value,.38);
  assert.equal(v.illumination.target_inset_group,3);
  assert.deepEqual(v.illumination.target_inset_elements,[2,3]);
  assert.deepEqual([v.illumination.image_scale_bar_um,v.illumination.object_scale_bar_um],[10,26]);
 }
 assert.ok(!camera.find(v=>v.illumination.target==='LCD cube').imaging_magnification_abs);
 assert.deepEqual(measurements('laser').map(v=>v.lattice_period_nm.value),[340,340,340]);
 const aggregate=rows.find(r=>r.id.endsWith('halogen_rgb_span'));
 assert.deepEqual(aggregate.values.chromatic.observed_secondary_focus_wavelengths_nm,[490,580]);
 assert.equal(aggregate.values.focus_variation_um.measurement_record_ids.length,3);
 const draft=structuredClone(data);
 draft.domains.metalens.rows.find(r=>r.id==='hasegawa2026_lcd_usaf').values.imaging_magnification_abs.object_distance_mm=500;
 assert.throws(()=>validateDevices(draft),/imaging magnification context/);
});
