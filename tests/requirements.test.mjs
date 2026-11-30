import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createWorkspace} from '../web/workspace-data.js';
import {load} from '../scripts/catalog.mjs';
import {validateRequirements,writeRequirementPages} from '../scripts/requirements.mjs';

const catalog = load();
const data = catalog.applicationRequirements;
const apps = new Set(catalog.applications.map(app=>app.id));
const devices = JSON.parse(fs.readFileSync(new URL('../data/devices.json', import.meta.url)));
const workspace = createWorkspace(catalog, devices);
const sources = workspace.sources;
const records = new Map(workspace.domains.find(domain => domain.id === 'metalens').rows.map(row => [row.id, row]));
const validate = draft => validateRequirements(draft, apps, sources, catalog.achromaticApplications.categories, records);

test('requirements reject missing evidence, unscoped numbers, and conflicting routes', () => {
  for (const edit of [
    metric => {metric.basisRefs=[];},
    metric => {metric.results[0].conditions='';},
    metric => {metric.results[0].source_id='missing-source';},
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
      const row = records.get(result.record_id);
      assert.equal(row.study_id, result.study_id);
      assert.equal(parseFloat(result.value), row.values[field].value);
      return row.values.wavelength_nm.value;
    }), [488,542,612,633]);
  }
});
