import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {load} from '../scripts/catalog.mjs';
import {validateRequirements,writeRequirementPages} from '../scripts/requirements.mjs';

const catalog = load();
const data = catalog.applicationRequirements;
const apps = new Set(catalog.applications.map(app=>app.id));
const sources = new Set(catalog.sources.map(source=>source.id));

test('requirements reject missing evidence, unscoped numbers, and conflicting routes', () => {
  for (const edit of [
    metric => {metric.basisRefs=[];},
    metric => {metric.results[0].conditions='';},
    metric => {metric.results[0].source_id='missing-source';},
    metric => {metric.importance='行业最高';}
  ]) {
    const draft=structuredClone(data);
    edit(draft.applications[0].tasks[0].metrics[0]);
    assert.throws(()=>validateRequirements(draft,apps,sources), /application requirements/);
  }
  const draft=structuredClone(data);
  draft.applications[0].tasks[1].id=draft.applications[0].tasks[0].id;
  assert.throws(()=>validateRequirements(draft,apps,sources), /task anchor/);
});

test('overview task, metric and reading links resolve in the generated app pages', t => {
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'atlas-demand-'));
  t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
  writeRequirementPages(dir,data,catalog.sources);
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
