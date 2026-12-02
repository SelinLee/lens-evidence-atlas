import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {load} from '../scripts/catalog.mjs';
import {applicationEvidence} from '../scripts/application-needs.mjs';
import {applicationCounts, createWorkspace, filteredRows} from '../web/workspace-data.js';

const catalog = load();
const devices = JSON.parse(fs.readFileSync(new URL('../data/devices.json',import.meta.url)));
const atlas = createWorkspace(catalog,devices);
const data = applicationEvidence(catalog.achromaticApplications,atlas,devices);
const lens = atlas.domains.find(d=>d.id==='metalens');
const evidence = data.get('metalens');

test('each eligible publication is reviewed once and each application counts distinct publications',()=>{
  const rows = filteredRows(lens,{models:null});
  assert.equal(evidence.papers.length,new Set(rows.map(r=>r.study_id)).size);
  assert.equal(new Set(evidence.papers.map(p=>p.url)).size,evidence.papers.length);
  const groups = applicationCounts(evidence,[...rows,...rows]);
  assert.deepEqual(groups.map(g=>g.count),groups.map(g=>g.count).sort((a,b)=>b-a));
  assert.equal(groups.find(g=>g.id==='xr').count,18);
  assert.ok(groups.find(g=>g.id==='unspecified').count>0);
  assert.equal(new Set(groups.flatMap(g=>[...g.papers])).size,evidence.papers.length);
  const hu = rows.filter(r=>r.study_id==='hu2023');
  for (const subset of [hu,hu.filter(r=>r.achromatic_type==='continuous'),hu.filter(r=>r.achromatic_type==='discrete')]) {
    assert.equal(applicationCounts(evidence,subset).find(g=>g.id==='camera').count,1);
  }
  assert.deepEqual(applicationCounts(evidence,[]),[]);
  assert.equal(applicationCounts(evidence,rows,'modeled').find(g=>g.id==='micro').count,1);
  assert.ok(!applicationCounts(evidence,rows,'demonstrated').find(g=>g.id==='xr').papers.has('feng2022'));
});

test('peer categories expose the same studies, scoped needs and sourced values as the chart',()=>{
  for (const [id,group] of Object.entries(evidence.categories)) {
    const papers = evidence.papers.filter(p=>p.needs.some(n=>n.application===id));
    for (const peer of group.domains) {
      const linked = data.get(peer).papers.filter(p=>p.needs.some(n=>n.application===id));
      assert.deepEqual(linked.map(p=>p.id),papers.map(p=>p.id));
      assert.ok(linked.every(p=>p.needs.every(n=>evidence.categories[n.application].domains.includes(peer))));
      assert.deepEqual(linked.map(p=>p.readings),papers.map(p=>p.readings));
    }
  }
  const choi = data.get('xr').papers.find(p=>p.id==='choi2025');
  assert.ok(choi.related.some(r=>r.id==='choi2025_holographic_ned'));
  assert.ok(choi.readings.every(m=>m.text && m.location && m.url.startsWith('https://')));
});

test('missing reviews, duplicate assignments and metrics borrowed from another paper fail the build',()=>{
  for (const change of [
    d=>delete d.studies.choi2025,
    d=>{d.studies.lin2025.needs.find(n=>n.application==='beam').record='lin2019_unit_summary';},
    d=>d.studies.choi2025.needs.push(d.studies.choi2025.needs[0]),
    d=>{d.studies.choi2025.record='lin2019_unit_summary';},
    d=>d.studies.choi2025.metrics.push('absent'),
    d=>d.categories.xr.domains.push('missing-domain'),
    d=>{d.studies.feng2022.needs[0].source='pan_multilayer_si_2023';},
    d=>{d.studies.feng2022.needs[0].source='unknown';}
  ]) {
    const draft = structuredClone(catalog.achromaticApplications);
    change(draft);
    assert.throws(()=>applicationEvidence(draft,atlas,devices),/achromatic applications/);
  }
});
