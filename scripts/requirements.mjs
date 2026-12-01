import fs from 'node:fs';
import path from 'node:path';

const roles = new Map([['验收项','accept'], ['关键项','key'], ['条件项','condition']]);
const escapeHtml = value => String(value).replace(/[&<>"']/g, char =>
  ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[char]));
const appFile = app => 'requirements-' + app.id + '.html';

export function requirementStudyRecords(workspace, comparisons = []) {
  const records = new Map(workspace.domains.flatMap(domain => domain.rows
    .filter(row => row.study_id)
    .map(row => [domain.id + '/' + row.id, row])));
  const papers = new Map(workspace.domains.find(domain => domain.id === 'metalens')?.rows
    .filter(row => !row.comparison_exclusion).map(row => [row.study_id, row.paper]));
  for (const comparison of comparisons) {
    const domain = workspace.domains.find(domain => domain.id === comparison.application_id);
    if (!domain?.app) continue;
    for (const entry of comparison.entries) {
      const row = domain.rows.find(row => row.id === entry.record_id);
      if (row?.paper && papers.get(entry.study_id) === row.paper) {
        records.set(domain.id + '/' + row.id, {...row, study_id:entry.study_id});
      }
    }
  }
  return records;
}

export function validateRequirements(data, applicationIds, sourceIds, categories = {}, records = new Map()) {
  function check(ok, reason) {
    if (!ok) throw new Error('application requirements: ' + reason);
  }
  function fields(record, keys, context) {
    for (const key of keys) check(typeof record?.[key] === 'string' && record[key].trim(), context + '/' + key);
  }
  function source(ref, context) {
    fields(ref, ['source_id', 'location'], context);
    check(sourceIds.has(ref.source_id) && data.labels[ref.source_id]?.trim(), context + '/unknown source');
    check(ref.anchor === undefined || /^#[a-zA-Z0-9_=-]+$/.test(ref.anchor), context + '/source anchor');
  }
  check(/^\d{4}-\d{2}-\d{2}$/.test(data?.checked_on), 'review date');
  check(data.applications?.length > 0, 'empty applications');
  const apps = new Set();
  for (const app of data.applications) {
    const knownApp = app.category_id === undefined ? applicationIds.has(app.id) :
      app.category_id === app.id && Object.hasOwn(categories, app.category_id);
    check(knownApp && !apps.has(app.id), 'unknown or duplicate application ' + app.id);
    apps.add(app.id);
    fields(app, ['name'], app.id);
    check(app.tasks?.length > 0, app.id + '/tasks');
    const tasks = new Set();
    for (const task of app.tasks) {
      const context = app.id + '/' + task.id;
      fields(task, ['id','title','goal'], context);
      check(/^[a-z][a-z0-9_-]*$/.test(task.id) && !tasks.has(task.id), context + '/task anchor');
      tasks.add(task.id);
      check(task.metrics?.length > 0, context + '/metrics');
      check(task.metrics.flatMap(m=>m.results || []).filter(r=>r.overview?.trim()).length === 1, context + '/highlight');
      const metrics = new Set();
      for (const metric of task.metrics) {
        fields(metric, ['id','name','importance','why','basis','requirement','gap'], context);
        check(roles.has(metric.importance) && /^[a-z][a-z0-9-]*$/.test(metric.id) && !metrics.has(metric.id), context + '/role or metric');
        metrics.add(metric.id);
        check(metric.basisRefs?.length > 0 && Array.isArray(metric.results), context + '/evidence');
        for (const ref of metric.basisRefs) source(ref, context);
        for (const result of metric.results) {
          fields(result, ['kind','value','conditions'], context);
          source(result, context);
          if (result.supportingRefs !== undefined) {
            check(Array.isArray(result.supportingRefs) && result.supportingRefs.length > 0, context + '/supporting sources');
            for (const ref of result.supportingRefs) source(ref, context);
          }
          if (result.record_id !== undefined || result.study_id !== undefined || result.record_domain !== undefined) {
            const record = records.get((result.record_domain ?? 'metalens') + '/' + result.record_id);
            const material = sourceIds.get(result.source_id);
            check(record && !record.comparison_exclusion && record.study_id === result.study_id &&
              record.paper === (material.publication_source || material.id), context + '/study record');
          }
        }
      }
    }
  }
}

function role(metric) {
  return `<span class="role role-${roles.get(metric.importance)}">${escapeHtml(metric.importance)}</span>`;
}
function page(data, app, content) {
  const title = app ? app.name + ' · 应用需求' : '应用需求';
  const tabs = [{name:'全部应用',file:'requirements.html',current:!app}, ...data.applications.map(item =>
    ({name:item.name, file:appFile(item), current:item.id===app?.id}))];
  return `<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(title)} · 透镜评价证据库</title>
<link rel="stylesheet" href="style.css"><link rel="stylesheet" href="requirements.css"></head>
<body class="needs-page"><header class="needs-header">
<a class="brand" href="index.html"><span class="brand-mark">L / E</span><span>透镜评价证据库<small>LENS EVIDENCE ATLAS</small></span></a>
<nav aria-label="页面导航"><a href="index.html">图表</a><a href="requirements.html" aria-current="true">应用需求</a></nav></header>
<main class="needs-main"><div class="needs-heading"><h1>应用需求</h1><span>资料核验 <time>${escapeHtml(data.checked_on)}</time></span></div>
<nav class="app-nav" aria-label="试点应用">${tabs.map(t=>`<a href="${t.file}"${t.current?' aria-current="page"':''}>${escapeHtml(t.name)}</a>`).join('')}</nav>
${content}</main></body></html>\n`;
}

function overview(data) {
  const rows = data.applications.map(app => app.tasks.map((task,index) => {
    const url = appFile(app) + '#' + task.id;
    const result = task.metrics.flatMap(metric=>metric.results).find(r=>r.overview);
    return `<tr>${index===0?`<th scope="rowgroup" rowspan="${app.tasks.length}"><a href="${appFile(app)}">${escapeHtml(app.name)}</a></th>`:''}
      <th scope="row"><a href="${url}">${escapeHtml(task.title)} →</a></th>
      <td>${task.metrics.map(m=>`<a class="mini-metric" href="${url}-${m.id}">${role(m)} ${escapeHtml(m.name)}</a>`).join('')}</td><td class="highlight"><a href="${appFile(app)}#sample-${task.id}">${escapeHtml(result.value)}</a><small>${escapeHtml(result.overview)}</small></td></tr>`;
  }).join(''));
  return `<section aria-labelledby="overview-title"><div class="section-intro"><h2 id="overview-title">任务与关键指标</h2>
    <p>重要性按任务判断。性能栏选录产品规格、研究实测和论文内最佳值，点击数字可查测试条件与出处。</p></div>
    <table class="matrix"><thead><tr><th scope="col">应用</th><th scope="col">具体任务</th><th scope="col">指标及其作用</th><th scope="col">已报道的性能</th></tr></thead>${rows.map(row=>'<tbody>'+row+'</tbody>').join('')}</table>
    <p class="role-guide"><b>验收项</b>直接判断任务是否达标　 <b>关键项</b>直接影响结果　 <b>条件项</b>限定测量或比较适用范围</p></section>`;
}

function readingLink(result) {
  if (!result.record_id) return '';
  const domain = encodeURIComponent(result.record_domain ?? 'metalens');
  const href = 'index.html?domain=' + domain + '#row-' + domain + '-' + encodeURIComponent(result.record_id);
  return ' · <a href="' + escapeHtml(href) + '">器件测量记录</a>';
}

function metricCard(metric, taskId, citation) {
  const readings = metric.results.map(r => {
    const citations = [r, ...(r.supportingRefs || [])].map(citation).join(' · ');
    return `<div class="reading"${r.overview?` id="sample-${taskId}"`:''}><div class="reading-head"><span>${escapeHtml(r.kind)}</span><strong>${escapeHtml(r.value)}</strong></div><p>${escapeHtml(r.conditions)}</p><small>${citations}${readingLink(r)}</small></div>`;
  }).join('');
  return `<article class="metric-entry" id="${taskId}-${metric.id}"><div class="metric-head">${role(metric)}<h4>${escapeHtml(metric.name)}</h4></div>
    <p class="why">${escapeHtml(metric.why)}</p>
    <div class="requirement"><b>需求门槛</b><span>${escapeHtml(metric.requirement)}</span></div>
    <details class="basis"><summary>重要性依据 · ${escapeHtml(metric.basis)}</summary><ul>${metric.basisRefs.map(ref=>'<li>'+citation(ref)+'</li>').join('')}</ul></details>${readings ? '\n    ' + readings : ''}
    <p class="gap"><b>比较边界</b>　${escapeHtml(metric.gap)}</p></article>`;
}
function applicationPage(app, citation) {
  const samples = app.category_id ? 'index.html?domain=metalens&amp;mode=applications&amp;application=' + encodeURIComponent(app.category_id)
    : 'index.html?domain=' + encodeURIComponent(app.id) + '#data-table';
  const sidebar = `<div class="task-index"><nav aria-label="本应用任务"><b>本应用任务</b>${app.tasks.map(t=>`<a href="#${t.id}">${escapeHtml(t.title)}</a>`).join('')}</nav>
    <a class="chart-return" href="${samples}">查看本应用样本表 →</a></div>`;
  const tasks = app.tasks.map(task=>`<section class="task-section" id="${task.id}" aria-labelledby="title-${task.id}">
    <h3 id="title-${task.id}">${escapeHtml(task.title)}</h3><p class="goal">${escapeHtml(task.goal)}</p>
    ${task.metrics.map(metric=>metricCard(metric,task.id,citation)).join('')}</section>`).join('');
  return `<h2 class="app-title">${escapeHtml(app.name)}</h2><div class="task-layout">${sidebar}<div>${tasks}</div></div>`;
}

export function writeRequirementPages(directory, data, sources) {
  const sourceMap = sources instanceof Map ? sources : new Map(sources.map(source=>[source.id,source]));
  const citation = ref => {
    const sourceUrl = sourceMap.get(ref.source_id).url;
    const url = ref.anchor ? sourceUrl.split('#', 1)[0] + ref.anchor : sourceUrl;
    return `<a href="${escapeHtml(url)}" target="_blank" rel="noopener">${escapeHtml(data.labels[ref.source_id])} · ${escapeHtml(ref.location)} ↗</a>`;
  };
  const pages = new Map([['requirements.html', page(data,null,overview(data))]]);
  for (const app of data.applications) pages.set(appFile(app), page(data,app,applicationPage(app,citation)));
  for (const [file, html] of pages) fs.writeFileSync(path.join(directory,file),html);
  for (const file of fs.readdirSync(directory)) {
    if (/^requirements-[a-z0-9_]+\.html$/.test(file) && !pages.has(file)) fs.unlinkSync(path.join(directory,file));
  }
}
