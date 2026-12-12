import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createWorkspace} from '../web/workspace-data.js';
import {load} from '../scripts/catalog.mjs';
import {requirementStudyRecords,validateRequirements,writeRequirementPages} from '../scripts/requirements.mjs';

const catalog = load();
const data = catalog.applicationRequirements;
const apps = new Set(catalog.applications.map(app=>app.id));
const devices = JSON.parse(fs.readFileSync(new URL('../data/devices.json', import.meta.url)));
const workspace = createWorkspace(catalog, devices);
const sources = workspace.sources;
const records = requirementStudyRecords(workspace, catalog.comparisons);
const validate = draft => validateRequirements(draft, apps, sources, catalog.achromaticApplications.categories, records);

test('requirements reject missing evidence, unscoped numbers, and conflicting routes', () => {
  for (const edit of [
    metric => {metric.basisRefs=[];},
    metric => {metric.results[0].conditions='';},
    metric => {metric.results[0].source_id='missing-source';},
    metric => {metric.results[0].supportingRefs=[{source_id:'missing', location:'table'}];},
    metric => {metric.importance='行业最高';}
  ]) {
    const draft=structuredClone(data);
    edit(draft.applications[0].tasks[0].metrics[0]);
    assert.throws(()=>validate(draft), /application requirements/);
  }
  const draft=structuredClone(data);
  draft.applications[0].tasks[1].id=draft.applications[0].tasks[0].id;
  assert.throws(()=>validate(draft), /task anchor/);
});

test('overview task, metric and reading links resolve in the generated app pages', t => {
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'atlas-demand-'));
  t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
  writeRequirementPages(dir,data,sources);
  const overview=fs.readFileSync(path.join(dir,'requirements.html'),'utf8');
  for(const app of data.applications) {
    const file='requirements-'+app.id+'.html';
    const page=fs.readFileSync(path.join(dir,file),'utf8');
    assert.doesNotMatch(page, /href="[^"#]*#page=\d+#page=/);
    for(const task of app.tasks) {
      for(const anchor of [task.id,'sample-'+task.id,...task.metrics.map(m=>task.id+'-'+m.id)]) {
        assert.ok(overview.includes('href="'+file+'#'+anchor+'"'));
        assert.ok(page.includes('id="'+anchor+'"'));
      }
    }
  }
  const thermal=fs.readFileSync(path.join(dir,'requirements-app_10.html'),'utf8');
  assert.ok(thermal.includes('&lt;25 mK'));
  assert.ok(thermal.includes('https://support.flir.com/dsdownload/assets/85903-0102-en-us.html'));
});


test('category requirements link task readings to an active configuration of their publication', () => {
  const draft = structuredClone(data);
  const app = draft.applications.find(app => app.category_id === 'polarimetry');
  const readings = app.tasks[0].metrics[0].results;
  assert.deepEqual(readings.map(r => r.value), ['7.08%（9.3 μm）','8.62%（9.6 μm）','7.15%（10.3 μm）','7.59%（10.6 μm）']);
  assert.doesNotThrow(() => validate(draft));
  readings[0].source_id = 'richards';
  assert.throws(() => validate(draft), /study record/);
});

test('microlens application readings link each cohort average and single-sample Strehl to its matching wavelength', () => {
  const task = data.applications.find(app => app.id === 'app_14').tasks.find(task => task.id === 'multicolor-focus');
  for (const [id,field] of [['efficiency','efficiency_at_lambda_pct'],['strehl','strehl']]) {
    const metric = task.metrics.find(metric => metric.id === id);
    const results = metric.results.filter(result => result.source_id === 'device-richards_pmc_si_2023');
    assert.deepEqual(results.map(result => {
      const row = records.get('metalens/' + result.record_id);
      assert.equal(row.study_id, result.study_id);
      assert.equal(parseFloat(result.value), row.values[field].value);
      return row.values.wavelength_nm.value;
    }), [488,542,612,633]);
  }
});

test('the RGB target and holographic display link to measurements in their own domains', () => {
  const task = data.applications.find(app => app.id === 'xr').tasks[0];
  const camera = data.applications.find(app => app.id === 'camera').tasks[0];
  const readChoi = id => camera.metrics.find(m=>m.id===id).results.filter(r=>r.study_id==='choi2025');
  const lines = readChoi('line-width').map(r=>records.get('metalens/' + r.record_id));
  const target = lines.filter(r=>r.values.resolved_test_line_width_um.target_group===6);
  const group4 = lines.filter(r=>r.values.resolved_test_line_width_um.target_group===4);
  assert.deepEqual(group4.map(r=>r.values.wavelength_nm.value), [450,532,635]);
  assert.ok(group4.every(r=>r.values.resolved_test_line_width_um.value===2.74));
  assert.deepEqual(readChoi('input-objective-abbe').map(r=>r.record_id),target.map(r=>r.id));
  const images = readChoi('target-elements');
  assert.equal(images.length,5);
  assert.deepEqual(images.slice(0,3).map(r=>r.record_id),group4.map(r=>r.id));
  assert.ok(images.every(r=>r.source_id==='device-choi_rgb_ned_fig3_2025' &&
    r.supportingRefs.some(s=>s.anchor==='#page=22')));
  for (const r of images.slice(3)){
    const v=records.get('metalens/'+r.record_id).values;
    assert.equal(v.wavelength_nm,undefined);
    assert.equal(v.resolved_test_line_width_um.value,null);
  }
  assert.deepEqual(target.map(r => r.values.wavelength_nm.value), [450,532,635]);
  assert.deepEqual(target.map(r => r.values.resolved_test_line_width_um.value), [0.8625,0.96875,1.0875]);
  for (const [id,key,expected] of [
    ['scene-psnr','captured_psnr_reported',[14,15.2,15.8,14.2,15.2,15.8,12.4,14.6,15.5]],
    ['speckle','speckle_contrast',[0.107,0.112,0.078,0.134,0.135,0.08,0.113,0.111,0.081]]
  ]) {
    const results = task.metrics.find(metric => metric.id === id).results;
    assert.deepEqual(results.map(result => Number(result.value)), expected);
    results.forEach((result,i) => {
      const row = records.get('xr/' + result.record_id);
      assert.equal(result.record_domain,'xr');
      assert.equal(row.study_id,result.study_id);
      assert.equal(row.specimen_id,'ned_benchtop');
      assert.equal(row.values[key].value, expected[i]);
      assert.equal(row.values.superposed_hologram_frames.value,[8,8,24][i%3]);
      assert.equal(row.values[key].aberration_correction, i%3 !== 0);
      assert.deepEqual(row.values[key].sample_wavelengths_nm,[450,520,638]);
    });
  }
  const summary = records.get('xr/choi2025_holographic_ned');
  assert.deepEqual(summary.values.mtf.frequencies_cycles_per_mm,[1,1.8,3.5,7,14,28]);
  assert.equal(summary.values.mtf.value,null);
  assert.deepEqual(task.metrics.find(m => m.id === 'stripe-contrast').results,[]);
  const draft = structuredClone(data);
  draft.applications.find(app => app.id === 'xr').tasks[0].metrics[0].results[0].record_domain='metalens';
  assert.throws(() => validate(draft), /study record/);
});

test('Li target, mask and scanned-pattern readings retain their optical paths and stimulus conditions', () => {
  const tasks = data.applications.flatMap(application => application.tasks);
  const readings = (taskId, metricId) => tasks.find(task => task.id === taskId)
    .metrics.find(metric => metric.id === metricId).results.filter(result => result.study_id === 'li2021');
  const target = readings('rgb-target-detail', 'line-width');
  assert.deepEqual(target.map(r => records.get('metalens/' + r.record_id).values.wavelength_nm.value), [488,532,658]);
  for (const r of target) {
    assert.equal(records.get('metalens/' + r.record_id).values.resolved_test_line_width_um.value, 2.2);
    assert.match(r.value, /约 2\.2 μm/);
    assert.equal(r.anchor, '#page=4');
  }
  for (const [task,metric,field,path,expected] of [
    ['near-eye-mask-detail','mask-dot','resolved_test_dot_diameter_um','vr_passive',1.3],
    ['near-eye-mask-detail','eye-relief','nominal_eye_relief_cm','vr_passive',7],
    ['fiber-scanned-pattern','pattern-pixels','scan_pattern_megapixels','vr_scan_binary',1],
    ['fiber-scanned-pattern','pattern-colors','displayed_pattern_color_count','vr_scan_shield',7]
  ]) {
    const [result] = readings(task,metric);
    assert.equal(result.record_id,'li2021_system_' + path);
    assert.equal(records.get('metalens/' + result.record_id).values[field].value,expected);
    assert.match(result.value,new RegExp(String(expected).replace('.', '\\.')));
  }
  const levels = readings('fiber-scanned-pattern','intensity-levels');
  const rows = levels.map(r => records.get('metalens/' + r.record_id));
  assert.deepEqual(rows.map(r => r.values.scan_intensity_levels.value),[2,4,5]);
  assert.deepEqual(levels.map(r => parseInt(r.value)),[2,4,5]);
  assert.ok(rows.every(r => r.specimen_id === 'system_vr_scan'));
  assert.equal(rows[0].values.wavelength_nm.value,548);
  assert.equal(rows[0].values.displayed_pattern_color_count,undefined);
  assert.equal(records.get('metalens/li2021_system_vr_scan_shield').values.scan_pattern_megapixels,undefined);
});

test('Li 2022 separates the USAF optical path, eyepiece measurements and micro-LCD demonstrations', () => {
  const task = id => data.applications.flatMap(app => app.tasks).find(task => task.id === id);
  const readings = (taskId, metricId) => task(taskId).metrics.find(m => m.id === metricId)
    .results.filter(r => r.study_id === 'li2022');
  const row = r => records.get((r.record_domain ?? 'metalens') + '/' + r.record_id);
  const target = readings('rgb-target-detail','line-width');
  assert.deepEqual(target.map(r => row(r).values.wavelength_nm.value), [488,532,658]);
  for (const r of target) {
    assert.equal(row(r).specimen_id,'rgb2_na07');
    assert.equal(row(r).values.resolved_test_line_width_um.value,2.2);
    assert.equal(parseFloat(r.value),2.2);
  }
  for (const suffix of ['bg','br','gr','white']) {
    const v = records.get('metalens/li2022_rgb2_na07_usaf_' + suffix).values;
    assert.equal(v.chromatic.basis,'measured');
    assert.equal(v.wavelength_nm,undefined);
    assert.equal(v.resolved_test_line_width_um,undefined);
  }
  for (const [metric,key,expected] of [
    ['eyepiece-strehl','strehl',[0.90,0.92,0.84]],
    ['eyepiece-efficiency','efficiency_at_lambda_pct',[16.1,13.6,15.8]]
  ]) {
    const results = readings('microdisplay-detail',metric);
    assert.deepEqual(results.map(r => parseFloat(r.value)),expected);
    assert.deepEqual(results.map(r => row(r).values[key].value),expected);
    assert.deepEqual(results.map(r => row(r).values.wavelength_nm.value),[488,532,658]);
    assert.ok(results.every(r => row(r).specimen_id === 'rgb10_na03' && r.anchor === '#page=15'));
  }
  const [pixels] = readings('microdisplay-detail','pixel-size');
  const [motion] = readings('microdisplay-motion','display-refresh');
  assert.equal(row(pixels).values.display_pixel_size_um.value,8);
  assert.equal(row(pixels).values.display_pixel_size_um.approximate,true);
  assert.equal(row(motion).values.hz.value,60);
  assert.equal(row(motion).values.hz.basis,'reported_configuration');
  const timing = row(motion).values.spatial_protocol;
  assert.equal(timing.file_metadata.average_fps,25);
  assert.deepEqual(timing.figure_timestamps_ms,[0,180,460,600]);
  assert.equal(row(motion).values.latency,undefined);
  const combined = records.get('xr/li2022_microdisplay_composite').values.spatial_protocol;
  assert.equal(combined.basis,'reconstruction');
  assert.equal(records.get('xr/' + combined.input_record).values.spatial_protocol.basis,'measured');
  assert.deepEqual(readings('microdisplay-detail','channel-registration'),[]);
});

test('Jeon OLED field measurements, geometrical calculations and laser bench readings keep their own conditions', () => {
  const tasks = data.applications.flatMap(app => app.tasks);
  const metric = (task, id) => tasks.find(t => t.id === task).metrics.find(m => m.id === id);
  const results = (task,id) => metric(task,id).results.filter(r => r.study_id === 'jeon2026');
  const values = id => records.get('metalens/jeon2026_oled_' + id).values;
  const field = results('near-eye-field','field-angle');
  assert.deepEqual(field.map(r => [r.value,r.record_id]), [
    ['47°','jeon2026_oled_main'], ['45°','jeon2026_oled_geometry_model']
  ]);
  assert.equal(values('main').fov_deg.basis,'measured');
  assert.equal(values('main').system_eye_relief_mm,undefined);
  assert.equal(values('geometry').system_eye_relief_mm.value,2);
  assert.equal(values('geometry').fov_deg,undefined);
  assert.equal(values('geometry_model').system_eye_relief_mm.value,10);
  assert.equal(values('geometry_model').calculated_system_fov_deg.basis,'model');
  assert.equal(values('geometry_model').fov_deg,undefined);
  assert.equal(values('main').wavelength_nm.value,null);
  assert.equal(values('main').display_primary_fwhm_nm.value,40);
  assert.ok(values('main').display_primary_fwhm_nm.approximate);
  for (const id of ['source-bandwidth','pixel-size','spot-width','eyepiece-strehl','eyepiece-efficiency']) {
    const r = results('microdisplay-detail',id);
    const info = r.map(x => records.get('metalens/' + x.record_id));
    if (id === 'source-bandwidth' || id === 'pixel-size') {
      assert.deepEqual(info.map(row => row.specimen_id),['oled_main']);
    } else {
      assert.deepEqual(info.map(row => row.values.wavelength_nm.value),[450,532,635]);
      assert.ok(info.every(row => row.specimen_id === 'characterization'));
    }
  }
  const lines = results('rgb-target-detail','line-width');
  assert.ok(lines.length === 3 && lines.every(r => r.kind.includes('本库')));
  assert.deepEqual(results('microdisplay-motion','display-refresh'),[]);
  assert.deepEqual(values('motion').chromatic.file_metadata.map(m => m.encoded_frame_count),[770,464]);
});

test('Feng microscopy distinguishes the demonstrated task from the design NA and unmeasured limits', () => {
  const study = catalog.achromaticApplications.studies.feng2022;
  const micro = study.needs.find(need => need.application === 'micro');
  assert.equal(micro.stage, 'demonstrated');
  assert.equal(micro.source, 'feng_doublet_sysu_2022');
  for (const category of ['xr', 'projection']) {
    assert.equal(study.needs.find(need => need.application === category).stage, 'proposed');
  }
  const task = data.applications.find(app => app.id === 'micro').tasks[0];
  const results = task.metrics.flatMap(metric => metric.results);
  assert.deepEqual(results.map(r => r.value), ['取得彩色 SYSU 图像', '1 mm', '0.8']);
  assert.ok(results.every(r => r.record_id === study.record));
  assert.equal(results[2].kind, '器件设计');
  for (const id of ['resolved-detail', 'frame-rate']) {
    assert.deepEqual(task.metrics.find(m => m.id === id).results, []);
  }
});

test('Pan experimental test elements keep the blue discrepancy at its own configuration', () => {
  const task = data.applications.find(app => app.id === 'camera').tasks.find(task=>task.id==='rgb-target-detail');
  const metric = task.metrics.find(m => m.id === 'target-elements');
  const pan = metric.results.filter(r => r.study_id === 'pan2023');
  assert.equal(pan.length, 4);
  for (const r of pan) {
    const row = records.get('metalens/' + r.record_id);
    assert.equal(row.study_id, 'pan2023');
    assert.equal(r.anchor, '#page=11');
    assert.match(r.value, /G6E5、G6E6/);
  }
  assert.match(pan[0].conditions, /450 nm.*458 nm/);
  assert.equal(records.get('metalens/' + pan[0].record_id).values.wavelength_nm.value, null);
});

test('Lin broadband microscopy keeps the reported resolution on the NA 0.7 imaging system and its unknown processing stage', () => {
  const publication = catalog.achromaticApplications.studies.lin2025;
  const task = data.applications.find(app => app.id === 'micro').tasks.find(t => t.id === 'broadband-target');
  const [line, images, spots, efficiency, focal] = task.metrics;
  const [result] = line.results;
  assert.equal(publication.record, result.record_id);
  const summary = records.get('metalens/' + result.record_id);
  assert.deepEqual([summary.values.diameter_um.value, summary.values.na.value], [60, .7]);
  assert.equal(result.value, '1.10 μm');
  assert.equal(summary.values.resolved_test_line_width_um.processing_stage, 'author_resolution_stage_unreported');
  assert.deepEqual(publication.needs.map(n => [n.application,n.stage]), [['micro','demonstrated'],['array','proposed'],['bio','proposed'],['beam','component']]);
  assert.equal(result.anchor, '#page=8');
  const linImages = images.results.filter(r => r.study_id === 'lin2025');
  assert.equal(linImages.length, 10);
  for (const item of linImages) {
    const row = records.get('metalens/' + item.record_id);
    const raw = row.values.chromatic.processing_stage === 'captured';
    assert.equal(item.kind, raw ? '系统实拍' : '作者图像处理');
    assert.match(item.location, raw ? /S6/ : /Fig. 4/);
    assert.equal(row.values.resolved_test_line_width_um?.value, undefined);
  }
  for (const [i, wave] of [650,700,800,900,1000].entries()) {
    const item = spots.results[i], power = efficiency.results[i];
    assert.equal(item.record_id, 'lin2025_na07_' + wave);
    assert.equal(power.record_id, item.record_id);
    const v = records.get('metalens/' + item.record_id).values;
    assert.equal(item.value, Math.round(v.fwhm_x_um.value*1000) + ' / ' + Math.round(v.fwhm_y_um.value*1000) + ' nm（' + wave + ' nm）');
    assert.equal(power.value, v.efficiency_at_lambda_pct.value + '%（' + wave + ' nm）');
  }
  assert.deepEqual(focal.results, []);
  assert.equal(summary.values.chromatic.value, null);
});

test('Wang fluorescence uses the existing microscope scan record, with the two optical channels and the resolution estimate scoped to the microplate', () => {
  const task = data.applications.find(app => app.id === 'bio').tasks[0];
  const results = task.metrics.flatMap(m => m.results);
  const scoped = records.get('app_04/wang_upconversion_scan_2021');
  assert.equal(scoped.study_id, 'wang2021');
  assert.equal(scoped.paper, 'wang_low_na_2021');
  assert.ok(results.every(r => r.record_domain === 'app_04' && r.record_id === scoped.id));
  assert.deepEqual(results.map(r => r.value), ['取得 HeLa 细胞荧光图','取得微板边缘荧光图','980 nm','655 nm（发射中心）','20 nm（发射线宽）','约 1.46 μm','1/3 Airy unit']);
  assert.match(results[5].kind, /估计.*微板/);
  assert.equal(catalog.achromaticApplications.studies.wang2021.needs.find(n => n.application === 'bio').stage, 'demonstrated');
  const wrongStudy = [{application_id:'app_04', entries:[{record_id:scoped.id, study_id:'lin2025'}]}];
  assert.ok(!requirementStudyRecords(workspace, wrongStudy).has('app_04/' + scoped.id));
  const draft = structuredClone(data);
  draft.applications.find(app => app.id === 'bio').tasks[0].metrics[0].results[0].record_domain = 'metalens';
  assert.throws(() => validate(draft), /study record/);
});

test('Wang off-axis camera distinguishes model bounds, experimental field labels, and the restored T1 result', () => {
  const task = data.applications.find(app => app.id === 'camera').tasks.find(t => t.id === 'off-axis-color-field');
  const metric = id => task.metrics.find(m => m.id === id);
  const rows = id => metric(id).results.map(r => records.get('metalens/' + r.record_id));
  const [stitched, captured] = rows('stitched-field');
  assert.equal(catalog.achromaticApplications.studies.wang2026metaaxicon.record, stitched.id);
  assert.equal(stitched.values.fov_deg.basis, 'reconstruction');
  assert.equal(captured.values.fov_deg.basis, 'reported_configuration');
  assert.equal(rows('field-consistency')[0].values.psf_protocol.design_ncc_minimum, .9);
  const [model] = rows('lateral-color');
  assert.equal(model.values.chromatic.basis, 'model');
  assert.deepEqual(model.values.chromatic.bound, {operator:'lt',value:.1,unit:'μm'});
  assert.deepEqual(rows('psf-field').map(r => r.values.psf_protocol.field_theta_y_deg), [4,2.5,5,4.62,2.50]);
  for (const row of rows('psf-field')) {
    assert.equal(row.values.chromatic.value, null);
    assert.equal(row.values.wavelength_nm.value, null);
    assert.equal(row.values.psf_protocol.evaluation_plane_um, 21000);
  }
  const [after, before] = rows('angular-detail');
  assert.equal(after.values.restored_angular_resolution_lp_mrad.value, 3.76);
  assert.equal(before.values.restored_angular_resolution_lp_mrad.value, null);
  assert.ok(task.metrics.flatMap(m => m.results).every(r => !records.get('metalens/' + r.record_id).comparison_exclusion));
});

test('Jiahao Wang pairs microwave focus width and efficiency with the measured spin channel', () => {
  const study = 'wang2025spinunlocked';
  const task = data.applications.find(app => app.id === 'beam').tasks.find(t => t.id === 'spin-selective-focus');
  const readings = id => task.metrics.find(m => m.id === id).results;
  const record = result => records.get('metalens/' + result.record_id);
  const widths = readings('spot-width').map(record);
  assert.deepEqual(widths.map(r => [
    r.values.polarization.value, r.values.frequency_thz.original_value, r.values.fwhm_um.value
  ]), [['RCP',8,36500],['RCP',12,26500],['LCP',8,36000],['LCP',12,29000]]);
  for (const r of widths) {
    assert.equal(r.study_id, study);
    assert.equal(r.values.measured_focal_um.value, null);
    assert.equal(r.values.efficiency_at_lambda_pct.value, null);
  }
  const means = readings('focus-efficiency').map(record);
  assert.deepEqual(means.map(r => r.values.efficiency_band_mean_pct.value), [45,55]);
  assert.ok(means.every(r => r.specimen_id === widths[0].specimen_id && r.values.wavelength_nm?.value == null));
  const rows = [...records.values()].filter(r => r.study_id === study);
  assert.equal(rows.length, 16);
  assert.equal(new Set(rows.map(r => r.specimen_id)).size, 3);
  const simulations = rows.filter(r => r.specimen_id !== widths[0].specimen_id);
  assert.ok(simulations.every(r => r.values.chromatic.basis === 'model' && !r.values.efficiency_band_mean_pct));
  assert.ok(rows.every(r => !r.visible_light_use));
});

test('Chang links the white-light target, extracted camera channels and seven single-wavelength PSF measurements', () => {
  const study = catalog.achromaticApplications.studies.chang2024;
  const task = data.applications.find(a => a.id === 'camera').tasks.find(t => t.id === 'white-light-color-chart');
  const metric = id => task.metrics.find(m => m.id === id);
  const target = result => records.get('metalens/' + result.record_id);
  const white = target(metric('chart-detail').results[0]);
  assert.equal(study.record, white.id);
  assert.equal(white.values.resolved_test_frequency_lpmm.value, 57);
  assert.equal(white.values.resolved_test_line_width_um.value, 8.77);
  const channels = metric('color-channels').results.map(target);
  assert.deepEqual(channels.map(r => r.values.chromatic.chart_channel), ['red','green','blue','gray']);
  assert.ok(channels.every(r => r.values.chromatic.same_color_camera_frame && r.values.resolved_test_frequency_lpmm.value === null && !r.values.wavelength_nm));
  const spectral = metric('psf-mtf').results.map(target);
  assert.deepEqual(spectral.map(r => r.values.wavelength_nm.value), [400,450,500,550,600,650,700]);
  for (const r of spectral) {
    assert.equal(r.specimen_id, 'd400');
    assert.equal(r.values.mtf_curve.basis, 'derived_from_measurement');
    assert.deepEqual(r.values.mtf_curve.directions, ['tangential','sagittal']);
    assert.equal(r.values.mtf_curve.data_availability.raw_psf, null);
    assert.equal(r.values.mtf_curve.data_availability.author_numeric_mtf, null);
    assert.equal(r.values.author_reported_mtf_cutoff_lpmm.value, null);
    assert.equal(r.values.measured_focal_um.value, null);
  }
  const lcd = target(metric('color-scenes').results[0]);
  assert.equal(lcd.values.illumination.object_pattern_reduction_factor, 15);
  assert.notEqual(lcd.specimen_id, white.specimen_id);
});

test('Wang application readings keep chart detail, camera calibration and three aperture settings on their respective results', () => {
 const tasks = data.applications.flatMap(a => a.tasks);
 const byTask = id => tasks.find(t => t.id === id).metrics.flatMap(m => m.results).filter(r => r.study_id === 'wang2018');
 const camera = byTask('white-light-color-chart');
 assert.equal(camera.length,9);
 assert.deepEqual(camera.filter(r => r.kind.includes('图像处理')).map(r => r.record_id),['wang2018_color_blue_red','wang2018_color_green_red']);
 const widths = [...camera,...byTask('broadband-target')].filter(r => r.value.includes('2.19'));
 assert.equal(widths.length,2);
 assert.ok(widths.every(r => r.record_id === 'wang2018_chart_c' && r.anchor === '#page=5'));
 const focus = byTask('transmissive-visible-focus');
 assert.equal(focus.length,9);
 assert.deepEqual(focus.filter(r => r.value.includes('40%')).map(r => r.record_id),['wang2018_na0106']);
 const modeled = tasks.find(t => t.id === 'near-ir-achromatic-focus').metrics.flatMap(m => m.results).filter(r => r.study_id === 'li2016plasmonic');
 assert.equal(modeled.length,4);
 assert.ok(modeled.every(r => r.kind.includes('模拟') && r.anchor === '#page=6'));
});

test('polarization-converted focus links the three Hsiao wavelengths and keeps the Wang band statistic separate', () => {
 const beam = data.applications.find(a => a.id === 'beam');
 const task = beam.tasks.find(t => t.id === 'polarization-converted-focus');
 const items = task.metrics.find(m => m.id === 'channel-power').results;
 assert.equal(catalog.achromaticApplications.studies.hsiao2018iru.needs[0].stage,'component');
 assert.deepEqual(items.slice(0,3).map(r => [r.record_id,r.value]),[
  ['hsiao2018iru_na0124_eff_420','26.31%'],['hsiao2018iru_na0124_eff_550','19.71%'],['hsiao2018iru_na0124_eff_650','20.37%']
 ]);
 for (const r of items.slice(0,3)) {
  assert.equal(r.source_id,'device-hsiao_iru_thesis_2018');
  assert.equal(records.get('metalens/' + r.record_id).values.efficiency_protocol.denominator,null);
 }
 assert.equal(items[3].record_id,'wang2018_na0106');
 assert.equal(items[3].value,'约 40% 带内平均');
});

test('Li task results keep the eleven-channel specimen separate from simulated focusing and imaging',()=>{
  const expected=[
    ['beam','near-ir-achromatic-focus',15,'main11'],
    ['beam','visible-to-mid-ir-common-focus',9,'nine_share_model'],
    ['camera','visible-swir-target',1,'three_share_imaging_model'],
    ['swir','three-wavelength-common-image',5,'three_share_imaging_model'],
  ];
  for(const [application,task,count,specimen] of expected){
    const item=data.applications.find(a=>a.id===application).tasks.find(t=>t.id===task);
    const readings=item.metrics.flatMap(m=>m.results).filter(r=>r.study_id==='li2026mosaic');
    assert.equal(readings.length,count);
    assert.ok(readings.every(r=>records.get('metalens/'+r.record_id).specimen_id===specimen));
  }
  const focus=data.applications.find(a=>a.id==='beam').tasks.find(t=>t.id==='near-ir-achromatic-focus');
  const profile=focus.metrics.find(m=>m.id==='sampled-line-width').results.find(r=>r.study_id==='li2026mosaic');
  assert.equal(profile.source_id,'device-li_mosaic_source_2026');
  assert.match(profile.location,/fig4d!A2:B54/);
  assert.deepEqual(catalog.achromaticApplications.studies.li2026mosaic.needs.map(n=>[n.application,n.stage]),
    [['beam','component'],['camera','modeled'],['swir','modeled']]);
});

test('Ndao aperture and polarization evidence links to the matching scans, while the power mean stays at study level',()=>{
 const beam=data.applications.find(a=>a.id==='beam');
 const getResults=(task,metric)=>beam.tasks.find(t=>t.id===task).metrics.find(m=>m.id===metric).results.filter(r=>r.study_id==='ndao2020');
 const t='near-ir-achromatic-focus',red='transmissive-visible-focus';
 const row=r=>records.get('metalens/'+r.record_id);
 assert.deepEqual(getResults(red,'axial').map(r=>row(r).values.wavelength_nm.value),[640,700]);
 const focalProfiles=[...getResults(red,'width'),...getResults(t,'paired')];
 assert.equal(focalProfiles.length,14);
 for(const r of focalProfiles){
  const v=row(r).values;
  assert.equal(r.source_id,'device-ndao_fishnet_si_2020');
  assert.ok(r.location.includes(v.diameter_um.value===15?'S6':'S7'));
  assert.ok(r.location.includes(v.wavelength_nm.value+' nm'));
 }
 assert.ok(getResults(t,'power').every(r=>r.record_id==='ndao2020_efficiency_aggregate'));
 const polarization=getResults(t,'scan').filter(r=>r.record_id.includes('polarization_'));
 assert.deepEqual(polarization.map(r=>row(r).specimen_id),['polarization_unassigned','polarization_unassigned']);
 assert.ok(polarization.every(r=>row(r).values.diameter_um.value===null));
 const uses=catalog.achromaticApplications.studies.ndao2020.needs;
 assert.deepEqual(uses.filter(n=>n.stage==='component').map(n=>n.application),['beam']);
 assert.ok(uses.filter(n=>n.application!=='beam').every(n=>n.stage==='proposed'));
});

test('Zhang target photos, ray-traced model and Aieta cylindrical simulation resolve to their actual configurations',()=>{
 const studies=new Set(['zhang2025visiblehybrid','aieta2015']);
 const results=(app,task)=>data.applications.find(a=>a.id===app).tasks.find(t=>t.id===task).metrics.flatMap(m=>m.results).filter(r=>studies.has(r.study_id));
 const images=results('camera','visible-swir-target');
 assert.deepEqual(images.map(r=>r.record_id.split('_').at(-1)),['white','460','500','550','600','640']);
 assert.ok(images.every(r=>r.source_id==='device-zhang_visible_hybrid_fig4_2025'));
 const hybrid=results('beam','visible-hybrid-focus');
 assert.equal(hybrid.length,31);
 assert.ok(hybrid.filter(r=>r.kind.includes('本库')).every(r=>records.get('metalens/'+r.record_id).specimen_id==='hybrid_model'));
 assert.equal(hybrid.find(r=>r.value.includes('83%')).source_id,'device-zhang_visible_hybrid_abstract_2025');
 const aieta=results('beam','infrared-three-line-cylindrical-focus');
 assert.equal(aieta.length,8);
 assert.ok(aieta.every(r=>r.source_id==='device-aieta_achromat_author_2015'&&['#page=7','#page=15'].includes(r.anchor)));
 assert.deepEqual(catalog.achromaticApplications.studies.aieta2015.needs.map(n=>n.stage),['modeled']);
});

test('green AR projection keeps design wavelengths, filter experiments and image processing on their own records', () => {
  const task = data.applications.find(app => app.id === 'xr').tasks.find(task => task.id === 'green-ar-projection');
  const readings = task.metrics.flatMap(metric => metric.results);
  const evidence = suffix => records.get('metalens/chen2024arhybrid_' + suffix).values;
  assert.ok(readings.every(reading => reading.study_id === 'chen2024arhybrid'));
  assert.equal(evidence('summary').entrance_pupil_diameter_mm.value, 3.2);
  assert.equal(evidence('summary').diameter_um, undefined);
  assert.deepEqual(evidence('summary').distortion_protocol.distortion_pct, {operator: '<', limit: 2});
  assert.equal(evidence('ideal').wavelength_nm.basis, 'model');
  assert.equal(evidence('filters').wavelength_nm, undefined);
  assert.equal(evidence('reproject').ssim.value, null);
  assert.equal(readings.find(reading => reading.value === '< 7.7 mm').record_id, 'chen2024arhybrid_summary');
  assert.equal(readings.find(reading => reading.value === '525 nm').record_id, 'chen2024arhybrid_ideal');
});

test('Wang target frequencies link both the reported target and the independent manufacturer specification', () => {
  const task = data.applications.find(app => app.id === 'camera').tasks.find(task => task.id === 'broadband-chart-features');
  const inputs = task.metrics.find(metric => metric.id === 'input-frequency').results.filter(result => result.study_id === 'wang2022ann');
  assert.deepEqual(inputs.map(result => parseFloat(result.value)), [32, 36, 40.3, 45.3, 50.8, 57]);
  for (const [i, result] of inputs.entries()) {
    const row = records.get('metalens/' + result.record_id);
    assert.equal(row.paper, 'device-wang_ann_2022');
    assert.equal(result.source_id, 'device-wang_ann_fig5_2022');
    assert.equal(result.supportingRefs[0].source_id, 'device-thorlabs_usaf_v21_catalog');
    assert.equal(row.values.test_pattern_frequency_lpmm.target_element, i + 1);
    assert.equal(row.values.test_pattern_frequency_lpmm.evidence, '厂商标称');
    assert.equal(row.values.test_pattern_frequency_lpmm.value, parseFloat(result.value));
    assert.equal(row.values.resolved_test_frequency_lpmm, undefined);
    assert.equal(row.values.resolved_test_line_width_um, undefined);
  }
  assert.ok(!task.metrics.find(metric => metric.id === 'resolution').results.some(result => result.study_id === 'wang2022ann'));
});
