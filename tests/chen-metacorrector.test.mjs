import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {load} from '../scripts/catalog.mjs';
import {validateDevices} from '../scripts/devices.mjs';
import {axisPoints, createWorkspace, groupRows, hasVisibleLight} from '../web/workspace-data.js';

const data = JSON.parse(readFileSync(new URL('../data/devices.json', import.meta.url)));
const catalog = load();
const lens = createWorkspace(catalog, data).domains.find(domain => domain.id === 'metalens');
const rows = lens.rows.filter(row => row.study_id === 'chen2018metacorrector');

test('Chen 2018 preserves direct axial scans, fixed-plane spots and the two imaging reference wavelengths', () => {
  assert.equal(rows.length, 49);
  assert.equal(new Set(rows.map(row => row.specimen_id)).size, 7);
  assert.deepEqual(groupRows(rows).map(group => group.paper), ['device-chen_metacorrector_pdf_2018']);
  assert.ok(rows.every(row => hasVisibleLight(lens, row)));
  for (const id of ['hybrid', 'bare']) {
    const axial = rows.filter(row => row.specimen_id === id && row.id.includes('_axial_'));
    assert.deepEqual(axial.map(row => row.values.wavelength_nm.value), [460, 490, 530, 570, 590, 640, 700]);
    assert.ok(axial.every(row => row.values.psf_protocol.axial_scan_step_um === 5 && row.values.measured_focal_um.value === null));
    const spots = rows.filter(row => row.specimen_id === id && row.id.includes('_spot_'));
    assert.deepEqual(spots.map(row => row.values.wavelength_nm.value), [460, 490, 530, 570, 630, 700]);
    assert.ok(spots.every(row => row.values.psf_protocol.focal_plane_reference_wavelength_nm === 460));
  }
  const imaging = rows.find(row => row.id === 'chen2018metacorrector_hybrid_imaging_458');
  assert.deepEqual(imaging.values.illumination.reported_reference_wavelengths_nm, [458, 460]);
  assert.equal(axisPoints(rows, 'wavelength_nm', 'measured_focal_um').length, 0);
  assert.equal(axisPoints(rows, 'na', 'focus_variation_um').length, 0);
});

test('Chen 2018 reports one spectral peak relative to the bare lens with parallel polarizers', () => {
  const peak = rows.find(row => row.id === 'chen2018metacorrector_hybrid_efficiency_peak').values;
  assert.equal(peak.reference_lens_efficiency_peak_pct.value, 35);
  assert.equal(peak.reference_lens_efficiency_peak_pct.peak_wavelength_nm, null);
  assert.equal(peak.efficiency_protocol.reference_polarizers, 'parallel');
  assert.equal(peak.efficiency_protocol.integration_aperture_diameter_um, null);
  assert.equal(peak.reported_effective_focal_um.value, 9960);
  const polar = rows.find(row => row.id === 'chen2018metacorrector_hybrid_efficiency_pol').values;
  assert.equal(polar.wavelength_nm.value, 500);
  assert.equal(polar.efficiency_protocol.analyzer, false);
  assert.notEqual(polar.efficiency_protocol.denominator, peak.efficiency_protocol.denominator);
  assert.equal(axisPoints(rows, 'na', 'reference_lens_efficiency_peak_pct').length, 1);
  assert.equal(axisPoints(rows, 'wavelength_nm', 'efficiency_at_lambda_pct').length, 0);
  const invalid = structuredClone(data);
  const stored = invalid.domains.metalens.rows.find(row => row.id === 'chen2018metacorrector_hybrid_efficiency_peak');
  stored.values.efficiency_protocol.reference_polarizers = 'crossed';
  assert.throws(() => validateDevices(invalid, catalog), /reference-lens efficiency peak context/);
});

test('Chen application results use the physical camera and the modeled immersion objective separately', () => {
  const purposes = JSON.parse(readFileSync(new URL('../data/achromatic_applications.json', import.meta.url)));
  const requirements = JSON.parse(readFileSync(new URL('../data/application_requirements.json', import.meta.url)));
  const card = purposes.studies.chen2018metacorrector;
  assert.equal(card.record, 'chen2018metacorrector_hybrid_overview');
  assert.deepEqual(Object.fromEntries(card.needs.map(n => [n.application, n.stage])), {
    camera: 'demonstrated', beam: 'component', micro: 'modeled'
  });
  function readingsFor(application) {
    const tasks = requirements.applications.find(app => app.id === application).tasks;
    return tasks.flatMap(task => task.metrics).flatMap(metric => metric.results)
      .filter(r => r.study_id === 'chen2018metacorrector');
  }
  assert.ok(readingsFor('camera').some(r => r.record_id.endsWith('_hybrid_white') && r.anchor === '#page=13'));
  const microscopy = readingsFor('micro');
  assert.ok(microscopy.length > 0 && microscopy.every(r => r.record_id.endsWith('_zeiss_gdd')));
  const modeled = rows.find(r => r.id.endsWith('_zeiss_gdd')).values.chromatic;
  assert.deepEqual(modeled.wavefront_field_angles_deg, [0, 0.75, 1.5]);
  assert.equal(modeled.rms_criterion_operator, '<');
  assert.equal(rows.find(r => r.id.endsWith('_hybrid_white')).values.chromatic.lateral_shift_um, null);
});

const bySuffix = suffix => rows.find(row => row.id === 'chen2018metacorrector_' + suffix);
const wavelengths = [458, 488, 530, 580, 620, 660];
const spotWaves = [460, 490, 530, 570, 630, 700];

test('S8 keeps the uncorrected controls and the two conjugate constraints separate', () => {
  for (const [column, wave] of wavelengths.entries()) {
    const control = bySuffix('bare_imaging_' + wave);
    const corrected = bySuffix('hybrid_imaging_' + wave);
    assert.ok(control.comparison_exclusion && !corrected.comparison_exclusion);
    assert.equal(control.specimen_id, 'bare');
    assert.equal(control.values.wavelength_nm.value, wave);
    assert.equal(control.values.diameter_um.value, 5500);
    assert.equal(control.values.imaging_capture_protocol.iris_diameter_um, 1500);
    assert.equal(control.values.chromatic.paired_hybrid_id, corrected.id);
    assert.equal(corrected.values.chromatic.paired_control_id, control.id);
    assert.equal(control.values.chromatic.value.includes('明显模糊'), wave > 530);
    assert.ok(control.values.wavelength_nm.location.includes('S8a 上排第 ' + (column + 1)));
    const capture = corrected.values.imaging_capture_protocol;
    assert.ok(capture.location.includes('S8b 下排第 ' + (column + 1)));
    assert.equal(capture.camera_plane_reference_nm, 458);
    assert.equal(capture.object_distance_reference_nm, 460);
    assert.equal(capture.refocus_between_colors, false);
    assert.equal(control.values.polarization, undefined);
    assert.equal(corrected.values.polarization.polarizer_axes, 'crossed');
    assert.equal(corrected.values.chromatic.lateral_shift_um, null);
  }
});

test('Chen fixed-plane spot and scan sampling cannot be mistaken for raw results', () => {
  const spots = spotWaves.map(w => bySuffix('hybrid_spot_' + w));
  assert.deepEqual(axisPoints(spots, 'wavelength_nm', 'atlas_airy_reference_fwhm_um').map(p => p.y),
    [3.153, 3.358, 3.632, 3.906, 4.318, 4.797]);
  assert.equal(axisPoints(spots, 'wavelength_nm', 'fwhm_um').length, 0);
  for (const r of spots) {
    assert.equal(r.values.atlas_airy_reference_fwhm_um.basis, 'model');
    assert.equal(r.values.atlas_airy_reference_fwhm_um.calculation_origin, 'atlas');
    assert.equal(r.values.psf_protocol.focal_plane_reference_wavelength_nm, 460);
    assert.equal(r.values.illuminated_aperture_diameter_um.value, 1500);
  }
  for (const id of ['hybrid', 'bare']) {
    const scan = rows.filter(r => r.specimen_id === id && r.id.includes('_axial_'));
    assert.equal(scan.filter(r => r.values.axial_scan_step_um.value === 5).length, 7);
    assert.equal(axisPoints(scan, 'wavelength_nm', 'measured_focal_um').length, 0);
    assert.equal(bySuffix(id + '_white').values.chromatic.lateral_shift_um, null);
  }
  assert.deepEqual(rows.filter(r => r.values.illumination_bandwidth_nm?.value === 10).map(r => r.id),
    ['chen2018metacorrector_hybrid_efficiency_peak']);
});

test('the ideal width recomputation requires audited inputs, units and model attribution', () => {
  const one = structuredClone(data);
  const cell = one.domains.metalens.rows.find(r => r.id === 'chen2018metacorrector_hybrid_spot_630')
    .values.atlas_airy_reference_fwhm_um;
  for (const [key, bad] of Object.entries({value: 4318, basis: 'measured', calculation_origin: 'authors',
    input_wavelength_nm: 640, input_na: .3, coefficient: 1.22, evaluation_plane: 'fixed_plane'})) {
    const before = cell[key];
    cell[key] = bad;
    assert.throws(() => validateDevices(one, catalog), /atlas Airy FWHM reference context/);
    cell[key] = before;
  }
});

test('Chen application comparisons route to the correct filter or PSF sample', () => {
  const requirements = JSON.parse(readFileSync(new URL('../data/application_requirements.json', import.meta.url)));
  const readings = id => requirements.applications.flatMap(a => a.tasks).flatMap(t => t.metrics)
    .find(m => m.id === id).results.filter(r => r.study_id === 'chen2018metacorrector');
  assert.deepEqual(readings('paired-filter-images').map(r => r.record_id),
    wavelengths.map(w => bySuffix('hybrid_imaging_' + w).id));
  assert.deepEqual(readings('fixed-spot-reference').map(r => r.record_id),
    spotWaves.map(w => bySuffix('hybrid_spot_' + w).id));
  assert.ok(readings('fixed-spot-reference').every(r => r.anchor === '#page=10' && r.kind.includes('本库复算')));
});
