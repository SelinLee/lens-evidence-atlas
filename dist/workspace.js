import {applicationCounts, groupRows, valueSources, filteredRows, axisPoints, metricAvailability, availableAxes, customSampleAxes, metricKey, customImportTemplate, mergeCustomImport} from './workspace-data.js?v=ce280f8d885864fc';

const $ = id => document.getElementById(id);
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const atlas = {domains:window.WORKSPACE_INDEX.domains, sources:new Map()}, evidence = window.LensEvidence;
let currentDomain, pendingDomain, domainDefinitions;
function requestedDomain(url) {
  const id = url.searchParams.get('domain') || url.hash.slice(1).split('/')[0];
  return atlas.domains.some(d=>d.id===id) ? id : 'phone';
}
function setDomainLoading(busy) {
  $('workspace').setAttribute('aria-busy',String(busy));
  for (const el of document.querySelectorAll('.settings > :not(#domain):not([for="domain"]), .chart-panel, .data-section')) el.inert = busy;
}
async function activateDomain(id) {
  pendingDomain?.abort();
  const request = new AbortController();
  pendingDomain = request;
  if (currentDomain?.id === id) { setDomainLoading(false); return true; }
  const entry = atlas.domains.find(d=>d.id===id);
  setDomainLoading(true);
  $('domain').value = id;
  $('status').textContent = '正在加载'+entry.name+'…';
  try {
    const response = await fetch(entry.url,{signal:request.signal});
    if (!response.ok) throw new Error('HTTP '+response.status);
    const bundle = await response.json();
    if (request.signal.aborted) return false;
    for (const row of bundle.domain.rows) {
      for (const key of Object.keys(row.values)) row.values[key] = bundle.values[row.values[key]];
    }
    currentDomain = bundle.domain;
    currentDomain.applicationEvidence = bundle.applicationEvidence;
    domainDefinitions = bundle.evidence.metrics;
    atlas.sources = new Map(bundle.sources.map(s=>[s.id,s]));
    evidence.setEvidenceCatalog({sources:[],...bundle.evidence,meta:window.WORKSPACE_INDEX.meta,
      coverage:window.WORKSPACE_INDEX.coverage,applications:currentDomain.app ? [currentDomain.app] : []});
    return true;
  } catch (error) {
    if (request.signal.aborted) return false;
    if (!currentDomain) throw error;
    $('domain').value = currentDomain.id;
    $('status').textContent = entry.name+'加载失败，请重新选择该领域重试。';
    return false;
  } finally {
    if (!request.signal.aborted) setDomainLoading(false);
  }
}
const initial = new URL(location.href), oldRoute = initial.hash.slice(1).split('/');
const state = {domain:'phone', module:'main', x:'mp', y:'f', mode:'scatter', sort:'original', visible:false, hybrid:false, achromatic:'', models:null, columns:null, query:'', evidence:'', evidenceTab:'metrics', compare:[]};
let viewQuery = location.search, zoom = null;
let referenceGroups = new Map(), citations = new Map(), activeRows = [], activeColumns = [], activePoints = [], activeSetting = 'models';
let customData, draftDomain, draftMetrics, chartRows = [];
const domain = () => currentDomain;
const chartMetrics = () => [...domain().metrics, ...customData.metrics];
const storageKey = id => `lens-atlas.custom-samples.${id}`;
const rowAnchor = r => `row-${state.domain}-${r.id}`;
const cellAnchor = (r, m) => `cell-${state.domain}-${r.id}-${m.id}`;
const definitionAnchor = m => `definition-${state.domain}-${m.id}`;
const refAnchor = id => 'ref-' + id;
const citation = id => citations.has(id) ? `<a class="citation" href="#${esc(refAnchor(id))}" aria-label="参考文献 ${citations.get(id)}">[${citations.get(id)}]</a>` : '';
const sourceKind = kind => ({manufacturer:'厂商资料',manufacturer_technical:'原厂技术说明',scholarly_book:'学术书章',paper:'原始研究论文',peer_reviewed_paper:'同行评议论文',paper_review:'学术综述',standard:'标准 / 公开预览',supplementary_material:'论文补充材料',research_data:'作者原始数据',research_software:'作者研究代码',author_webpage:'作者课题组网页',author_manuscript:'论文作者稿',author_patent:'原作者关联专利（非期刊补件）',doctoral_thesis:'博士论文（原始研究）',conference_paper:'会议论文',metrology_reference:'计量与统计参考',trial_protocol:'原始试验方案',software_documentation:'原厂软件文档'})[kind] || kind || '厂商资料';
const valueText = value => value?.display ?? (value?.value === null || value?.value === undefined ? '未公开 / 未核验' : String(value.value));

function loadCustomData(id) {
  try {
    const data = JSON.parse(localStorage.getItem(storageKey(id)));
    if (Array.isArray(data?.metrics) && Array.isArray(data.samples)) {
      return {
        metrics:data.metrics.filter(m=>typeof m?.id==='string' && m.id.startsWith('custom-') && typeof m.label==='string'),
        samples:data.samples.filter(s=>typeof s?.id==='string' && typeof s.name==='string' && s.values && s.marker)
      };
    }
  } catch {}
  return {metrics:[], samples:[]};
}

function customRow(sample, metrics) {
  const values = Object.fromEntries(metrics.flatMap(metric=>{
    const value = sample.values[metricKey(metric)];
    return Number.isFinite(value) ? [[metric.id,{value}]] : [];
  }));
  return {id:sample.id, model:sample.name, marker:sample.marker, values, variant:'自定义 · 用户录入'};
}

function customError(message = '') {
  $('custom-error').hidden = !message;
  $('custom-error').textContent = message;
}

function fieldMarkup(metric, value) {
  return `<label>${esc(metric.label)}<input type="number" step="any" data-custom-value="${esc(metricKey(metric))}" value="${esc(value)}"></label>`;
}

function fillCustomForm() {
  delete $('custom-form').dataset.edited;
  const sample = customData.samples.find(s=>s.id===$('custom-sample').value);
  draftMetrics = chartMetrics().filter(m=>m.numeric);
  draftMetrics.sort((a,b)=>Number([state.x,state.y].includes(b.id))-Number([state.x,state.y].includes(a.id)));
  $('custom-name').value = sample?.name ?? '';
  $('custom-shape').value = sample?.marker.shape ?? 'diamond';
  $('custom-color').value = sample?.marker.color ?? '#a34522';
  $('custom-values').innerHTML = draftMetrics.map(m=>fieldMarkup(m,sample?.values[metricKey(m)])).join('');
  $('custom-metric-name').value = $('custom-metric-unit').value = '';
  $('remove-custom').hidden = !sample;
  customError();
}

function sampleOptions() {
  return '<option value="">新增样本</option>' + customData.samples.map(sample=>`<option value="${esc(sample.id)}">${esc(sample.name)}</option>`).join('');
}
function openCustom(id = '') {
  $('custom-import-file').value = '';
  $('custom-import-result').hidden = true;
  draftDomain = state.domain;
  $('custom-scope').textContent = `${domain().name} · 数据保存在当前浏览器。`;
  $('custom-sample').innerHTML = sampleOptions();
  $('custom-sample').value = id;
  fillCustomForm();
  $('custom-dialog').showModal();
}

function saveCustomData(id, sample = null) {
  const latest = loadCustomData(draftDomain);
  const samples = latest.samples.filter(s=>s.id!==id);
  if (sample) {
    const index = latest.samples.findIndex(s=>s.id===id);
    samples.splice(index<0 ? samples.length : index,0,sample);
  }
  const metrics = [...new Map([...latest.metrics,...draftMetrics.filter(m=>m.custom)].map(m=>[m.id,m])).values()]
    .filter(m=>samples.some(s=>Number.isFinite(s.values[m.id])));
  const next = {metrics,samples};
  try { writeCustomData(next); }
  catch (error) { customError(error.message); return; }
  $('custom-dialog').close();
  if (draftDomain !== state.domain) return;
  customData = next;
  if (sample) {
    state.achromatic = '';
    state.hybrid = false;
    Object.assign(state,customSampleAxes(customRow(sample,chartMetrics()),state.x,state.y));
  }
  zoom = null;
  render();
}

function writeCustomData(data) {
  try { localStorage.setItem(storageKey(draftDomain),JSON.stringify(data)); }
  catch { throw new Error('浏览器无法保存数据，请检查网站存储空间和权限。'); }
}

async function importCustomFile() {
  const input = $('custom-import-file'), file = input.files[0];
  if (!file) return;
  const result = $('custom-import-result');
  const active = () => input.files[0]===file && $('custom-dialog').open && draftDomain===state.domain;
  try {
    const contents = await file.text();
    if (!active()) return;
    let parsed;
    try { parsed = JSON.parse(contents.replace(/^\uFEFF/,'')); }
    catch { throw new Error('JSON 格式有误，请检查引号、括号和逗号。'); }
    const {data,added,duplicates} = mergeCustomImport(parsed,domain(),loadCustomData(draftDomain),draftMetrics);
    const message = added.length ? `已导入 ${added.length} 个样本`+(duplicates ? `，跳过 ${duplicates} 个重复样本` : '')+'。' : '这些样本已在当前浏览器中。';
    if (added.length) {
      writeCustomData(data);
      customData = data;
      const metrics = chartMetrics(), rows = added.map(sample=>customRow(sample,metrics));
      const row = rows.find(row=>axisPoints([row],state.x,state.y).length) ?? rows[0];
      state.achromatic = '';
      state.hybrid = false;
      Object.assign(state,customSampleAxes(row,state.x,state.y));
      zoom = null;
      render();
      if (!$('custom-form').dataset.edited) {
        $('custom-dialog').close();
        $('status').textContent = message+' '+$('status').textContent;
        return;
      }
      const selected = $('custom-sample').value;
      $('custom-sample').innerHTML = sampleOptions();
      $('custom-sample').value = selected;
      // Keep unsaved manual inputs available alongside the imported metrics.
      for (const metric of data.metrics.filter(m=>!draftMetrics.some(d=>d.id===m.id))) {
        draftMetrics.push(metric);
        $('custom-values').insertAdjacentHTML('beforeend',fieldMarkup(metric,''));
      }
    }
    result.removeAttribute('data-error');
    result.textContent = message;
  } catch (error) {
    if (!active()) return;
    result.setAttribute('data-error','');
    result.textContent = error.message || '无法读取该 JSON 文件。';
  } finally {
    if (input.files[0]===file) input.value='';
  }
  result.hidden = false;
}

function citeSources(ids) {
  const targets = new Map();
  for (const id of new Set(ids)) {
    const main = atlas.sources.get(id)?.publication_source || id;
    if (!targets.has(main)) targets.set(main,id);
  }
  return [...targets.values()].map(citation).join('');
}

function defaults(id) {
  zoom = null;
  refPage = 0;
  state.mode = 'scatter'; state.stage = ''; state.application = '';
  state.domain = id; state.models = null; state.columns = null; state.query = ''; state.evidence = ''; state.hybrid = false; state.achromatic = ''; state.compare = [];
  customData = loadCustomData(id);
  const numeric = domain().metrics.filter(m => m.numeric);
  if (domain().app) {
    const mostReported = [...numeric].sort((a,b) => domain().rows.filter(r=>Number.isFinite(r.values[b.id]?.value)).length - domain().rows.filter(r=>Number.isFinite(r.values[a.id]?.value)).length)[0];
    state.x = '$model'; state.y = mostReported?.id || '';
  } else { state.x = numeric[0]?.id || '$model'; state.y = numeric[1]?.id || numeric[0]?.id || ''; }
  state.evidenceTab = 'metrics';
}
function sourceIndex() {
  const d = domain(), ids = new Set([...d.sourceIds, ...(d.task_guidance || []).map(g=>g.source)]);
  for (const m of d.metrics) for (const ref of m.definition_refs || []) ids.add(ref.source);
  for (const r of activeRows) {
    for (const id of r.sourceIds || []) ids.add(id);
    for (const v of Object.values(r.values)) for (const id of valueSources(v)) ids.add(id);
  }
  referenceGroups = new Map();
  citations = new Map();
  for (const id of ids) {
    const source = atlas.sources.get(id);
    if (!source) continue;
    const main = source.publication_source || id;
    if (!referenceGroups.has(main)) referenceGroups.set(main,{number:referenceGroups.size+1, materials:new Set([main])});
    const group = referenceGroups.get(main);
    group.materials.add(id);
    citations.set(id,group.number);
    citations.set(main,group.number);
  }
}
function currentViewURL() {
  const url = new URL(location.href); url.search = '';
  for (const key of ['domain','module','x','y','mode','sort','evidence']) if (state[key]) url.searchParams.set(key, state[key]);
  if (zoom) url.searchParams.set('zoom',JSON.stringify(zoom));
  if (state.hybrid) url.searchParams.set('hybrid','1');
  if (state.visible) url.searchParams.set('visible','1');
  if (showingApplications() && state.application) url.searchParams.set('application',state.application);
  if (showingApplications() && state.stage) url.searchParams.set('stage',state.stage);
  if (state.achromatic) url.searchParams.set('achromatic',state.achromatic);
  if (state.query) url.searchParams.set('q', state.query);
  for (const key of ['models','columns']) if (state[key] !== null) url.searchParams.set(key, JSON.stringify(state[key]));
  if (state.compare.length) url.searchParams.set('compare', JSON.stringify(state.compare));
  return url;
}
function saveView() {
  const url = currentViewURL();
  if (/^#app_\d+/.test(url.hash) || (/^#(?:row|cell|ref|paper|specimen)-/.test(url.hash) && !knownAnchor(decodeAnchor(url.hash)))) url.hash = '';
  history.replaceState(null, '', url);
  viewQuery = url.search;
}
function restore(url) {
  const oldRoute = url.hash.slice(1).split('/'), p = url.searchParams, id = requestedDomain(url);
  defaults(atlas.domains.some(d => d.id === id) ? id : 'phone');
  const valid = {module:['main','ultrawide','tele','external_macro','native_research'], mode:['scatter'], sort:['original','model','x','y'], evidence:['','manufacturer','research']};
  for (const [key, choices] of Object.entries(valid)) if (choices.includes(p.get(key))) state[key] = p.get(key);
  for (const key of ['x','y']) { const value = p.get(key); if (chartMetrics().some(m => m.numeric && m.id === value) || (key === 'x' && value === '$model')) state[key] = value; }
  // Older device links selected model names. New links use stable row IDs.
  for (const key of ['models','columns','compare']) {
    try { const values = JSON.parse(p.get(key)); if (Array.isArray(values) && values.every(v => typeof v === 'string')) state[key] = key === 'models' ? domain().rows.filter(r => values.includes(r.id) || values.includes(r.model)).map(r => r.id) : values; } catch {}
  }
  try {
    const range = JSON.parse(p.get('zoom'));
    if (Array.isArray(range) && range.length === 4 && range.every(Number.isFinite) &&
        range[0] < range[1] && range[2] < range[3]) zoom = range;
  } catch {}
  state.hybrid = state.domain === 'metalens' && p.get('hybrid') === '1';
  state.visible = p.get('visible')==='1';
  if (id === 'metalens' && p.get('mode') === 'applications') {
    state.mode = 'applications';
    if (Object.hasOwn(domain().applicationEvidence.categories,p.get('application'))) state.application = p.get('application');
    if (['demonstrated','component','modeled','proposed'].includes(p.get('stage'))) state.stage = p.get('stage');
  }
  const achromatic = p.get('achromatic');
  if (state.domain === 'metalens' && ['continuous','discrete'].includes(achromatic)) state.achromatic = achromatic;
  state.query = p.get('q') || '';
  if (oldRoute[1] === 'compare' && evidence.comparisonFor(state.domain)) { state.evidenceTab = 'compare'; state.compare = oldRoute.slice(2); }
  else if (['metrics','priority','best'].includes(oldRoute[1])) state.evidenceTab = oldRoute[1];
}
const sampleLists = new WeakMap();
function groupedSamples(container, rows, item, list=false) {
  const opened = new Set([...container.querySelectorAll('details[open]')].map(el=>el.dataset.paper));
  const wrap = html => list ? '<li>'+html+'</li>' : html;
  const bodies = new Map();
  sampleLists.set(container,bodies);
  return groupRows(rows).map(group=>{
    const entries = () => group.rows.map(row=>wrap(item(row))).join('');
    if (!group.paper || group.rows.length===1) return entries();
    const paper = atlas.sources.get(group.paper);
    const title = (list && paper.paperLabel) || paper.title.split(/[:：]/)[0];
    const body = () => list ? '<ul>'+entries()+'</ul>' : entries();
    const open = opened.has(group.key);
    if (!open) bodies.set(group.key,body);
    return wrap(`<details data-paper="${esc(group.key)}" ${open?'open':''}><summary>${esc(title)} · ${group.rows.length} 条记录</summary>${open?body():''}</details>`);
  }).join('');
}
document.addEventListener('toggle',event=>{
  const node = event.target;
  if (!node.open || !node.hasAttribute('data-paper')) return;
  const bodies = sampleLists.get(node.closest('#models,.chart-legend'));
  const body = bodies?.get(node.dataset.paper);
  if (body) { bodies.delete(node.dataset.paper); node.insertAdjacentHTML('beforeend',body()); }
},true);
function controls() {
  const d = domain();
  if(d.id==='phone')$('module').innerHTML=[...new Set(d.rows.map(r=>r.module))].map(id=>`<option value="${esc(id)}">${esc(({main:'主摄',ultrawide:'超广角',tele:'长焦',external_macro:'外接微距（研究）',native_research:'原生摄像头（研究）'})[id]||id)}</option>`).join('');
  $('domain').value = d.id; $('module').value = state.module; $('mode').value = state.mode; $('sort').value = state.sort; $('evidence').value = state.evidence;
  $('module-label').hidden = d.id !== 'phone';
  const numeric = chartMetrics().filter(m => m.numeric);
  for (const axis of ['x','y']) {
    $(axis).innerHTML = (axis === 'x' ? '<option value="$model">型号 / 样本（类别轴）</option>' : '') + numeric.map(m => {const count=metricAvailability(chartRows,m.id);return `<option value="${esc(m.id)}"${count?'':' disabled'}>${esc(m.label)}${m.custom?'（自定义）':''} · ${count?count+'项有值':'暂无数据'}</option>`;}).join('') + (!numeric.length && axis === 'y' ? '<option value="">暂无可绘制单值</option>' : '');
    $(axis).value = state[axis];
  }
  $('refractive-hybrid').checked = state.hybrid;
  $('visible-light').checked = state.visible;
  $('achromatic-setting').hidden = d.id !== 'metalens';
  $('achromatic-type').value = state.achromatic;
  const bars = showingApplications();
  document.querySelector('.axis-controls').hidden = bars;
  $('sort').closest('label').hidden = bars;
  $('custom-samples').hidden = bars;
  $('application-stage-label').hidden = !bars;
  $('application-stage').value = state.stage;
  document.querySelector('.inspection-tools').hidden = bars;
  $('model-search').value = state.query;
  const candidates = filteredRows(d, {...state, models:null});
  $('selection-count').textContent = `${activeRows.length} / ${candidates.length} 条记录`;
  $('models').innerHTML = candidates.length ? groupedSamples($('models'),candidates,r => `<label><input type="checkbox" data-row="${esc(r.id)}" ${state.models === null || state.models.includes(r.id) ? 'checked' : ''}><span>${esc(r.model)}</span></label>`) : '<p class="muted">没有匹配样本</p>';
  $('columns').innerHTML = d.metrics.map(m => `<label><input type="checkbox" data-column="${esc(m.id)}" ${state.columns === null || state.columns.includes(m.id) ? 'checked' : ''}><span>${esc(m.label)}</span></label>`).join('');
}
function sortRows(rows) {
  return [...rows].sort((a,b) => {
    if (state.sort === 'model') return a.model.localeCompare(b.model, 'zh-CN');
    if (['x','y'].includes(state.sort)) {
      const axis = state[state.sort];
      return (a.values[axis]?.value ?? Infinity) - (b.values[axis]?.value ?? Infinity) || a.model.localeCompare(b.model, 'zh-CN');
    }
    return 0;
  });
}
function coordinateText(p, axis) {
  const value = p.row.values[state[axis]], error = value?.reported_error;
  return `${value?.approximate ? '约' : ''}${p[axis]}${error ? ' ± ' + error.value : ''}`;
}
function pointDescription(p) {
  const ms = chartMetrics(), xm = ms.find(m => m.id === state.x), ym = ms.find(m => m.id === state.y);
  const xv = p.row.values[state.x], yv = p.row.values[state.y];
  return `${p.label}；${xm?.label || '样本序号'}：${valueText(xv) === '未公开 / 未核验' && state.x === '$model' ? p.x : valueText(xv)}；${ym?.label || '纵轴'}：${valueText(yv)}；${p.row.variant}；${[xv,yv].filter(Boolean).map(v=>[v.evidence,v.note,v.location].filter(Boolean).join(' · ')).join('；')}；${[...new Set([...valueSources(xv), ...valueSources(yv)])].map(id => { const s = atlas.sources.get(id); return `[${citations.get(id)}] ${s?.title}；${s?.evidence_scope || s?.scope || ''}；核验 ${s?.checked_on}`; }).join('；')}`;
}
const inspectHint = '鼠标拖动框选放大，点击数据点固定读数。';
let plotWidth = 0, applicationSize = '', positionReadout;
const pinnedRows = new Set();
function drawChart() {
  pinnedRows.clear();
  plotWidth = Math.min(900, Math.max(280, $('chart').clientWidth - 2));
  positionReadout = null;

  if (showingApplications()) { applicationChart(); return; }
  $('point-detail').textContent = inspectHint;
  const d = domain(), ms = chartMetrics(), categorical = state.x === '$model';
  for (const row of $('table').querySelectorAll('.plot-selected')) row.classList.remove('plot-selected');
  const allPoints = axisPoints(chartRows, state.x, state.y);
  const xMetric = ms.find(m=>m.id===state.x), yMetric = ms.find(m=>m.id===state.y);
  if (zoom) {
    const limits = (axis, metric) => window.LensPlot.axisRange(allPoints.map(p=>p[axis]),metric?.axis_bounds);
    const [left,right] = limits('x',xMetric), [bottom,top] = limits('y',yMetric);
    if (!allPoints.length || zoom[0]<left || zoom[1]>right || zoom[2]<bottom || zoom[3]>top) zoom = null;
  }
  activePoints = zoom ? allPoints.filter(p=>p.x>=zoom[0] && p.x<=zoom[1] && p.y>=zoom[2] && p.y<=zoom[3]) : allPoints;
  const customCount = activePoints.filter(p=>p.row.marker).length;
  const customStatus = customCount ? `（${customCount} 个自定义）` : '';
  $('reset-zoom').disabled = !zoom;
  $('status').textContent = zoom ? `局部显示 ${activePoints.length} / ${allPoints.length} 个点${customStatus}` :
    `${allPoints.length} 个点${customStatus} · ${chartRows.length-allPoints.length} 项缺少所选单值`;
  if (!allPoints.length) {
    const absent = [state.x,state.y].filter(id=>id!=='$model'&&!metricAvailability(chartRows,id)).map(id=>ms.find(m=>m.id===id)?.label).filter(Boolean);
    const reason = !chartRows.length ? (state.hybrid ? '当前条件下没有折超混合透镜记录，可调整波段、消色差类型或样本筛选。' : state.achromatic ? '当前条件下没有符合该消色差类型的记录，可调整波段或样本筛选。' : state.visible ? '当前范围没有符合可见光条件的记录。可取消可见光或调整样本筛选。' : '当前没有选中的样本，请全选样本或清除筛选条件。') : absent.length ? `当前 ${chartRows.length} 个样本暂无“${absent.join(' / ')}”的数值。` : '所选两个指标没有同时具备数值的样本。';
    const recovery=availableAxes({metrics:ms},chartRows),canRecover=axisPoints(chartRows,recovery.x,recovery.y).length>0;
    $('chart').innerHTML = `<div class="empty-plot" role="status"><strong>当前指标暂无可绘制数据</strong><p>${esc(reason)}</p><p>未知值不补零，区间或复合参数保留原文。</p>${canRecover?'<button class="recover-chart" data-recover-chart>显示已有数据的散点图</button>':''}<a href="#data-table">查看已收集的数据 ↓</a></div>`;
    return;
  }
  if (!activePoints.length) $('point-detail').textContent = '框选范围内没有数据点，可重置缩放。';
  const groups = window.LensPlot.groupPoints(activePoints);
  const xLabel = categorical ? '样本序号' : xMetric.label, yLabel = yMetric.label;
  $('chart').innerHTML = window.LensPlot.scatterMarkup(groups, xLabel, yLabel, {
    width:plotWidth, categorical, zoom, xBounds:xMetric?.axis_bounds, yBounds:yMetric.axis_bounds
  });
  const svg = $('chart').querySelector('svg'), nodes = [...svg.querySelectorAll('[data-point]')];
  svg.setAttribute('aria-label', d.name + '散点图');
  const legend = $('chart').querySelector('.chart-legend');
  legend.setAttribute('aria-label','样本、坐标与来源');
  const groupByRow = new Map();
  groups.forEach((group,index) => {
    group.forEach(p => groupByRow.set(p.row.id,index));
    const node = nodes[index];
    node.classList.add('plot-point');
    node.setAttribute('tabindex','0');
    node.setAttribute('role','button');
    node.setAttribute('aria-pressed','false');
    node.setAttribute('aria-label',group.map(p=>p.label).join('、') + '，' + xLabel + ' ' + coordinateText(group[0],'x') + '，' + yLabel + ' ' + coordinateText(group[0],'y'));
    node.querySelector('title').remove(); // The inspector supplies the visible tooltip.
  });
  const pointByRow = new Map(activePoints.map(p=>[p.row,p]));
  const customLegend = activePoints.filter(p=>p.row.marker).map(p=>{
    const glyph = window.LensPlot.customMarkerMarkup(p.row.marker,7,7,5);
    return `<li><button type="button" class="custom-legend" data-legend-point="${groupByRow.get(p.row.id)}" data-edit-custom="${esc(p.row.id)}"><svg viewBox="0 0 14 14" aria-hidden="true">${glyph}</svg>${categorical ? p.x+'. ' : ''}${esc(p.row.model)} · (${esc(coordinateText(p,'x'))}, ${esc(coordinateText(p,'y'))}) · 自定义</button></li>`;
  }).join('');
  legend.innerHTML = customLegend + groupedSamples(legend,[...pointByRow.keys()].filter(row=>!row.marker),row=>{
    const p = pointByRow.get(row);
    const ids = [...new Set([...valueSources(p.row.values[state.x]), ...valueSources(p.row.values[state.y])])];
    const index = groupByRow.get(p.row.id), color = nodes[index].querySelector('circle').getAttribute('fill');
    return `<a data-legend-point="${index}" href="#${esc(rowAnchor(p.row))}"><i class="legend-dot" style="background:${color}" aria-hidden="true"></i>${categorical ? p.x+'. ' : ''}${esc(p.label)} · (${esc(coordinateText(p,'x'))}, ${esc(coordinateText(p,'y'))})</a>${citeSources(ids)}`;
  }, true);
  inspectPlot(svg, nodes, groups, xLabel, yLabel);
  enableBoxZoom(svg);
}

function inspectPlot(svg, nodes, groups, xLabel, yLabel) {
  const chart = $('chart'), plot = svg.parentElement;
  const left = Number(svg.dataset.axisLeft), bottom = Number(svg.dataset.axisBottom);
  svg.insertAdjacentHTML('beforeend', `<g class="axis-inspection" display="none" pointer-events="none" aria-hidden="true">
    <path fill="none" stroke="#176b60" stroke-width="1.4" stroke-dasharray="4 4"/>
    <g class="x-reading"><rect rx="3" fill="#185f56"/><text text-anchor="middle" dominant-baseline="middle" font-size="13" fill="white"></text></g>
    <g class="y-reading"><rect rx="3" fill="#185f56"/><text text-anchor="end" dominant-baseline="middle" font-size="13" fill="white"></text></g>
  </g>`);
  const guides = svg.querySelector('.axis-inspection');
  const tip = document.createElement('div');
  tip.className = 'plot-readout'; tip.hidden = true; tip.setAttribute('aria-hidden','true');
  plot.append(tip);
  let hover = null, focus = null, pinned = null, shown = null;
  const readIndex = el => {
    const item = el?.closest('[data-point],[data-legend-point]');
    return item ? Number(item.dataset.point ?? item.dataset.legendPoint) : null;
  };
  const centers = nodes.map(node=>node.querySelector('circle'));
  function pointerIndex(event) {
    const index = readIndex(event.target);
    if (index===null || !plot.contains(event.target)) return index;
    // When hit targets overlap, choose the closest true coordinate to the pointer.
    const pointer = new DOMPoint(event.clientX,event.clientY).matrixTransform(svg.getScreenCTM().inverse());
    let nearest = index, min = Infinity;
    centers.forEach((circle,i)=>{
      const distance = (circle.cx.baseVal.value-pointer.x)**2 + (circle.cy.baseVal.value-pointer.y)**2;
      if (distance < min) { nearest = i; min = distance; }
    });
    return nearest;
  }
  function placeTip() {
    if (shown === null) return;
    const bounds = plot.getBoundingClientRect(), marker = nodes[shown].getBoundingClientRect();
    const x = marker.left+marker.width/2-bounds.left, y = marker.top+marker.height/2-bounds.top;
    const w = tip.offsetWidth, h = tip.offsetHeight;
    const beside = x+12+w <= bounds.width-4 ? x+12 : x-12-w;
    tip.style.left = Math.max(4,Math.min(beside,bounds.width-w-4))+'px';
    const top = y-h-8 >= 4 ? y-h-8 : y+10;
    tip.style.top = Math.max(4, Math.min(top,bounds.height-h-4))+'px';
  }
  positionReadout = placeTip;
  const ticks = [...svg.querySelectorAll('.axis-ticks text')];
  function badge(selector, value, x, y) {
    const g = guides.querySelector(selector), label = g.querySelector('text'), rect = g.querySelector('rect');
    label.textContent = value; label.setAttribute('x',x); label.setAttribute('y',y);
    const box = label.getBBox();
    // Keep long decimals fully inside the SVG at either edge.
    const shift = Math.max(0,5-box.x) + Math.min(0,plotWidth-5-box.x-box.width);
    label.setAttribute('x',x+shift);
    rect.setAttribute('x',box.x+shift-4); rect.setAttribute('y',box.y-2);
    rect.setAttribute('width',box.width+8); rect.setAttribute('height',box.height+4);
    return rect.getBBox();
  }
  function show() {
    const index = pinned ?? hover ?? focus;
    if (index === shown) return;
    if (shown !== null) nodes[shown].classList.remove('is-inspected');
    shown = index;
    guides.setAttribute('display', index === null ? 'none' : 'inline');
    tip.hidden = index === null;
    for (const tick of ticks) tick.removeAttribute('visibility');
    if (index === null) return;
    const group = groups[index], circle = centers[index];
    const x = Number(circle.getAttribute('cx')), y = Number(circle.getAttribute('cy'));
    const reading = axis => [...new Set(group.map(p=>coordinateText(p,axis)))].join(' / ');
    nodes[index].classList.add('is-inspected');
    guides.querySelector('path').setAttribute('d',`M${left} ${y}H${x}V${bottom}`);
    const badges = [badge('.x-reading',reading('x'),x,Number(svg.dataset.xTickY)-3), badge('.y-reading',reading('y'),left-8,y)];
    for (const tick of ticks) {
      const t = tick.getBBox();
      if (badges.some(b=>t.x < b.x+b.width+2 && t.x+t.width > b.x-2 && t.y < b.y+b.height+2 && t.y+t.height > b.y-2)) tick.setAttribute('visibility','hidden');
    }
    const name = group.length===1 ? group[0].label :
      window.LensPlot.groupLabels(group).join('、') + ' · ' + group.length + ' 条同坐标记录';
    tip.innerHTML = `<strong>${esc(name)}</strong><dl><dt>${esc(xLabel)}</dt><dd>${esc(reading('x'))}</dd><dt>${esc(yLabel)}</dt><dd>${esc(reading('y'))}</dd></dl>`;
    placeTip();
  }
  function pin(index) {
    for (const p of groups[pinned] || []) document.getElementById(rowAnchor(p.row))?.classList.remove('plot-selected');
    if (pinned !== null) nodes[pinned].setAttribute('aria-pressed','false');
    pinned = index;
    pinnedRows.clear();
    for (const p of groups[index] || []) pinnedRows.add(p.row.id);
    if (index === null) {
      hover = focus = null;
      $('point-detail').textContent = inspectHint;
    } else {
      nodes[index].setAttribute('aria-pressed','true');
      for (const p of groups[index]) document.getElementById(rowAnchor(p.row))?.classList.add('plot-selected');
      $('point-detail').innerHTML = groups[index].map(p=>{
        const coordinates = `${esc(p.label)} · (${esc(coordinateText(p,'x'))}, ${esc(coordinateText(p,'y'))})`;
        if (p.row.marker) return `${coordinates} · 自定义 <button type="button" data-edit-custom="${esc(p.row.id)}">编辑指标</button>`;
        return `${coordinates} <a href="#${esc(rowAnchor(p.row))}">查看数据表 ↓</a>${citeSources([...valueSources(p.row.values[state.x]),...valueSources(p.row.values[state.y])])}<span> · ${esc(p.row.variant)}</span>`;
      }).join('<br>');
    }
    show();
  }
  // Bind to the newly rendered elements so a filter change discards the old interaction state.
  for (const region of [plot, chart.querySelector('.chart-legend')]) {
    region.addEventListener('pointermove',event=>{if(event.pointerType!=='touch'){hover=pointerIndex(event); show();}});
    region.addEventListener('pointerout',event=>{hover=readIndex(event.relatedTarget); show();});
    region.addEventListener('focusin',event=>{focus=readIndex(event.target); show();});
    region.addEventListener('focusout',event=>{focus=readIndex(event.relatedTarget); show();});
  }
  plot.addEventListener('click',event=>{
    const index = pointerIndex(event);
    pin(index===pinned ? null : index);
  });
  plot.addEventListener('keydown',event=>{
    const index = readIndex(event.target);
    if (index!==null && ['Enter',' '].includes(event.key)) {
      event.preventDefault();
      pin(index===pinned ? null : index);
    }
  });
  const dismiss = event=>{if(event.key==='Escape' && !plot.classList.contains('is-brushing')) pin(null);};
  plot.addEventListener('keydown',dismiss);
  chart.querySelector('.chart-legend').addEventListener('keydown',dismiss);
}

function applyZoom(range) {
  zoom = range;
  drawChart();
  saveView();
}

function enableBoxZoom(svg) {
  const data = svg.dataset;
  const left = Number(data.axisLeft), right = Number(data.axisRight);
  const top = Number(data.axisTop), bottom = Number(data.axisBottom);
  const xmin = Number(data.xMin), xmax = Number(data.xMax), ymin = Number(data.yMin), ymax = Number(data.yMax);
  const plot = svg.parentElement;
  let start, pointerId, capture, rect, suppressClick = false;
  const local = e => new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
  const clamp = (v,min,max) => Math.max(min,Math.min(max,v));
  function selection(e) {
    const p = local(e), x = clamp(p.x,left,right), y = clamp(p.y,top,bottom);
    return {x1:Math.min(start.x,x), x2:Math.max(start.x,x), y1:Math.min(start.y,y), y2:Math.max(start.y,y)};
  }
  function end() {
    if (capture?.hasPointerCapture(pointerId)) capture.releasePointerCapture(pointerId);
    rect?.remove();
    rect = start = pointerId = capture = null;
    plot.classList.remove('is-brushing');
  }
  svg.addEventListener('pointerdown',e=>{
    if (e.button!==0 || !e.isPrimary || e.pointerType==='touch') return;
    const p = local(e);
    if (p.x<left || p.x>right || p.y<top || p.y>bottom) return;
    start = p;
    pointerId = e.pointerId;
    suppressClick = false;
    // Capture on the original target so an ordinary click still selects its point.
    capture = e.target;
    capture.setPointerCapture(pointerId);
    if (!e.target.closest('[data-point]')) plot.focus({preventScroll:true});
  });
  svg.addEventListener('pointermove',e=>{
    if (!start || e.pointerId!==pointerId) return;
    const {x1,x2,y1,y2} = selection(e);
    if (!rect) {
      if (x2-x1<4 || y2-y1<4) return;
      rect = document.createElementNS(svg.namespaceURI,'rect');
      rect.setAttribute('class','zoom-selection');
      svg.append(rect);
      plot.classList.add('is-brushing');
      capture = svg;
      capture.setPointerCapture(pointerId);
      suppressClick = true;
    }
    rect.setAttribute('x',x1); rect.setAttribute('width',x2-x1);
    rect.setAttribute('y',y1); rect.setAttribute('height',y2-y1);
  });
  svg.addEventListener('pointerup',e=>{
    if (!start || e.pointerId!==pointerId) return;
    const {x1,x2,y1,y2} = selection(e), finish = rect && x2-x1>=4 && y2-y1>=4;
    end();
    if (!finish) return;
    const toX = x=>clamp(xmin+(x-left)/(right-left)*(xmax-xmin),xmin,xmax);
    const toY = y=>clamp(ymin+(bottom-y)/(bottom-top)*(ymax-ymin),ymin,ymax);
    const range = [toX(x1),toX(x2),toY(y2),toY(y1)];
    if (range[0]<range[1] && range[2]<range[3]) applyZoom(range);
  });
  svg.addEventListener('pointercancel',e=>{if(e.pointerId===pointerId) end();});
  svg.addEventListener('lostpointercapture',e=>{
    if (e.pointerId===pointerId && !capture.hasPointerCapture(pointerId)) end();
  });
  plot.addEventListener('keydown',e=>{if(e.key==='Escape' && start){suppressClick=true;end();}});
  plot.addEventListener('click',e=>{
    if (suppressClick) {e.stopImmediatePropagation();suppressClick=false;}
  },true);
}

// Closed groups keep only their summaries. Deep links can open their owners synchronously.
const tableBodies = new Map(), rowOwners = new Map(), specimenOwners = new Map();
function fillTableGroup(id) {
  const renderBody = tableBodies.get(id);
  if (!renderBody) return;
  const element = document.getElementById(id);
  if (!element) return;
  tableBodies.delete(id);
  element.insertAdjacentHTML('beforeend',renderBody());
}
function openTableGroup(id) {
  const element = document.getElementById(id);
  if (element) { element.open = true; fillTableGroup(id); }
}
function tableOwner(id) {
  if (rowOwners.has(id)) return rowOwners.get(id);
  if (id.startsWith('cell-'+state.domain+'-')) {
    for (const metric of activeColumns) {
      const suffix = '-'+metric.id;
      if (id.endsWith(suffix)) {
        const owner = rowOwners.get('row-'+id.slice(5,-suffix.length));
        if (owner) return owner;
      }
    }
  }
}
function renderHybridOverview() {
  const panel = $('hybrid-overview');
  panel.hidden = !state.hybrid || !activeRows.length;
  if (panel.hidden) { panel.replaceChildren(); return; }
  const rows = groupRows(activeRows).map(group => {
    const study = domain().refractive_hybrids[group.key];
    const paper = atlas.sources.get(group.paper);
    const name = paper.bibliography ? paper.bibliography.authors.split(',')[0] + ' ' + paper.bibliography.year : paper.title;
    return `<tr><th scope="row"><a href="#paper-metalens-${esc(group.key)}">${esc(name)}</a></th>
      <td>${esc(study.optics)}</td><td>${esc(study.verification)}</td>
      <td><a href="${esc(paper.url)}" target="_blank" rel="noopener">${esc(study.location)} ↗</a></td></tr>`;
  }).join('');
  panel.innerHTML = `<h3>折超混合透镜文献对照</h3><div class="hybrid-scroll" role="region" aria-label="折超混合透镜文献对照" tabindex="0"><table>
    <thead><tr><th scope="col">文献</th><th scope="col">镜组结构</th><th scope="col">论文的验证范围</th><th scope="col">原文位置</th></tr></thead>
    <tbody>${rows}</tbody></table></div>`;
}

function table() {
  tableBodies.clear(); rowOwners.clear(); specimenOwners.clear();
  const columns = `<thead><tr><th scope="col">型号 / 样本与配置</th>${activeColumns.map(m=>`<th scope="col"><a href="#${esc(definitionAnchor(m))}" data-definition="${esc(m.id)}">${esc(m.label)}</a></th>`).join('')}</tr></thead>`;
  function dataRow(r) {
    const rowSources = r.sourceIds || [...new Set(Object.values(r.values).flatMap(valueSources))];

    return `<tr id="${esc(rowAnchor(r))}"${pinnedRows.has(r.id)?' class="plot-selected"':''}><th scope="row">${esc(r.model)}<small>${esc(r.variant)}</small><small>${esc(r.evidence || '厂商标称；非独立实测')} ${citeSources(rowSources)}</small>${r.missing ? `<small>记录缺口：${esc(r.missing)}</small>` : ''}</th>${activeColumns.map(m => {
      const v = r.values[m.id], ids = valueSources(v), anchor = cellAnchor(r,m), valid = v?.display !== undefined || (v?.value !== undefined && v?.value !== null);

      return `<td id="${esc(anchor)}"><span class="value${valid ? '' : ' missing'}">${esc(valueText(v))}</span>${citeSources(ids)}${v ? `<small>${esc(v.note || '')}</small><small>${esc(v.evidence || r.evidence || '厂商标称')} · ${esc(v.checked_on || atlas.sources.get(ids[0])?.checked_on || r.checked_on || '')}</small><small>${v.location ? '原文位置：' + esc(v.location) : ids.length ? '仅记录级来源；未核逐参数定位。' : '逐参数来源待补。'}</small>` : '<small>本库未取得该配置可核验的参数；不表示原来源完全未涉及。</small>'}</td>`;
    }).join('')}</tr>`;
  }
  function specimenTables(rows) {
    const groups = new Map();
    for (const r of rows) {
      const key = r.specimen_id || r.id;
      if (!groups.has(key)) groups.set(key,[]);
      groups.get(key).push(r);
    }
    if (![...groups.values()].some(group=>group.length>1)) return dataTable(rows);
    return [...groups.values()].map(group=>{
      const row = group[0], id = 'specimen-'+state.domain+'-'+row.study_id+'-'+(row.specimen_id || row.id);
      const parts = row.model.split(' · ').filter((part,i)=>group.every(r=>r.model.split(' · ')[i]===part));
      const name = parts.join(' · ') || row.model;
      tableBodies.set(id,()=>dataTable(group));
      return `<details class="specimen-table" id="${esc(id)}" ${open.has(id)?'open':''}><summary><span>${esc(name)}</span><small>${group.length} 条记录</small></summary></details>`;
    }).join('');
  }
  const dataTable = rows => `<div class="table-scroll" role="region" aria-label="样本指标" tabindex="0"><table>${columns}<tbody>${rows.map(dataRow).join('')}</tbody></table></div>`;
  let output='', other=[];
  const open = new Set([...$('table').querySelectorAll('details[open]')].map(el=>el.id));
  function flushOther() {
    if (other.length) output+=dataTable(other);
    other=[];
  }
  for (const group of groupRows(activeRows)) {
    const {paper,rows} = group;
    if (!paper && !rows[0].study_id) { other.push(...rows); continue; }
    flushOther();
    const id = `paper-${state.domain}-${group.key}`;
    const source = atlas.sources.get(paper);
    const heading = source?.bibliography ? citation(paper) + ' ' + paperCitation(source) : esc(source?.title || group.key);
    const samples = new Set(rows.map(r=>r.specimen_id || r.id));
    const count = (rows.some(r=>r.specimen_id) ? samples.size+' 个配置 · ' : '')+rows.length+' 条记录';
    const nested = samples.size < rows.length;
    for (const row of rows) {
      const specimen = nested ? 'specimen-'+state.domain+'-'+row.study_id+'-'+(row.specimen_id || row.id) : '';
      rowOwners.set(rowAnchor(row),{paper:id,specimen});
      if (specimen) specimenOwners.set(specimen,id);
    }
    tableBodies.set(id,()=>{
      const study = domain().id === 'metalens' && domain().applicationEvidence?.papers.find(p=>p.id===group.key);
      const needs = study ? '<div class="paper-needs">应用需求　'+study.needs.map(n=>{
        const query = new URLSearchParams({domain:'metalens',mode:'applications',application:n.application});
        if (state.hybrid) query.set('hybrid','1');
        return `<a href="?${esc(query.toString())}#application-papers">${esc(domain().applicationEvidence.categories[n.application].label)}（${esc(stages[n.stage])}）</a>`;
      }).join(' · ')+'</div>' : '';
      return needs+specimenTables(rows);
    });
    output+=`<details class="paper-table" id="${esc(id)}" ${open.has(id)?'open':''}><summary><span class="paper-citation">${heading}</span><small>${count}</small></summary></details>`;
  }
  flushOther();
  $('table').innerHTML = output || '<p class="empty-table">当前筛选范围没有记录。</p>';
  for (const id of open) fillTableGroup(id);
}
function paperCitation(source) {
  const b = source.bibliography;
  const endTitle = /[.?!]$/.test(b.title) ? '' : '.';
  const venue = `<i><abbr title="${esc(b.venue)}">${esc(b.short)}</abbr></i>`;
  const volume = b.volume ? ' <b>' + esc(b.volume) + '</b>' : '';
  const locator = b.locator ? (volume ? ', ' : ' ') + esc(b.locator) : '';
  const link = source.doi
    ? `<a href="https://doi.org/${esc(source.doi)}" target="_blank" rel="noopener noreferrer">DOI ${esc(source.doi)}</a>`
    : `<a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">原文 ↗</a>`;
  return `${esc(b.authors)} ${esc(b.title)}${endTitle} ${venue}${volume}${locator} (${b.year}). ${link}`;
}

const refsPerPage = 12;
let refPage = 0;
function referenceUses(id) {
  const rows = [];
  for (const row of activeRows) {
    const metrics = activeColumns.filter(m=>valueSources(row.values[m.id]).includes(id));
    const rowSources = row.sourceIds || Object.values(row.values).flatMap(valueSources);
    if (rowSources.includes(id) || metrics.length) rows.push({row,metrics});
  }
  return rows;
}
const referenceRequests = new Map();
function loadPublication(url) {
  if (!referenceRequests.has(url)) {
    const request = fetch(url).then(response=>{
      if (!response.ok) throw new Error('HTTP '+response.status);
      return response.json();
    }).catch(error=>{referenceRequests.delete(url); throw error;});
    referenceRequests.set(url,request);
  }
  return referenceRequests.get(url);
}
async function fillReference(details) {
  if (!details || details.dataset.filled) return;
  const main = details.dataset.main, group = referenceGroups.get(main);
  if (!group) return;
  details.dataset.filled = '1';
  let body = details.querySelector('.reference-body');
  if (!body) {
    details.insertAdjacentHTML('beforeend','<div class="reference-body"></div>');
    body = details.lastElementChild;
  }
  body.innerHTML = '<p role="status">正在加载来源详情…</p>';
  function material(s) {
    const id = s.id;
    const url = `<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.title)} ↗</a>`;
    const back = `<details class="source-uses" data-uses="${esc(id)}"><summary>查看表中引用</summary></details>`;
    return `<div class="reference-material"${id===main?'':` id="${esc(refAnchor(id))}"`}>${id===main&&!s.bibliography?'':`<div class="reference-title">${url}</div>`}${s.doi?`<p>DOI：${esc(s.doi)}</p>`:''}<p>${esc(sourceKind(s.kind))} · 核验 ${esc(s.checked_on)}${s.verification==='inherited_v2'?'（沿用原核验记录）':''}</p>${s.location?`<p>原文位置：${esc(s.location)}</p>`:''}<p>读取范围：${esc(s.evidence_scope || s.scope || '以记录所列范围为准')}</p>${back}</div>`;
  }
  try {
    const sources = await loadPublication(atlas.sources.get(main).detailsUrl);
    if (!details.isConnected) return;
    const byId = new Map(sources.map(s=>[s.id,s]));
    body.innerHTML = [...group.materials].map(id=>material(byId.get(id))).join('');
    const target = document.getElementById(decodeAnchor(location.hash));
    if (target && body.contains(target)) target.scrollIntoView({block:'start'});
  } catch {
    if (!details.isConnected) return;
    delete details.dataset.filled;
    body.innerHTML = '<p role="status">来源详情加载失败。 <button type="button" data-retry-reference>重试</button></p>';
  }
}
function referenceList() {
  const total = referenceGroups.size;
  const pages = Math.max(1,Math.ceil(total/refsPerPage));
  refPage = Math.min(refPage,pages-1);
  const start = refPage*refsPerPage;
  $('reference-pages').hidden = pages===1;
  $('reference-range').textContent = `第 ${start+1}–${Math.min(start+refsPerPage,total)} 条，共 ${total} 条`;
  $('previous-refs').disabled = refPage===0;
  $('next-refs').disabled = refPage===pages-1;
  $('sources').innerHTML = [...referenceGroups].slice(start,start+refsPerPage).map(([main,group])=>{
    const s = atlas.sources.get(main);
    const heading = s.bibliography ? paperCitation(s) : `<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.title)} ↗</a>${s.source_year?' ('+esc(s.source_year)+')':''}`;
    return `<li id="${esc(refAnchor(main))}" value="${group.number}"><div class="reference-title">${heading}</div><details class="source-materials" data-main="${esc(main)}"><summary>来源详情${group.materials.size>1?' · '+group.materials.size+' 份材料':''}</summary></details></li>`;
  }).join('');
}

function linkEvidence() {
  $('definitions').querySelectorAll('[data-source]').forEach(button => {const id=button.dataset.source, a=document.createElement('a');a.href='#'+refAnchor(id);a.textContent=button.textContent+(citations.has(id)?` [${citations.get(id)}]`:'');button.replaceWith(a);});
}
function renderDefinitions() {
  const d = domain(), tabs = [...document.querySelectorAll('[data-evidence-tab]')];
  tabs.forEach(button => {
    const name=button.dataset.evidenceTab; button.hidden=!d.app&&name!=='metrics'||name==='compare'&&!evidence.comparisonFor(d.id);
    button.setAttribute('aria-selected', String(name === state.evidenceTab)); button.setAttribute('tabindex', name===state.evidenceTab?'0':'-1'); button.id='evidence-tab-'+name;
  });
  $('definitions').setAttribute('aria-labelledby','evidence-tab-'+state.evidenceTab);
  const fieldDefinitions = d.metrics.map(m => `<article class="definition-item" id="${esc(definitionAnchor(m))}"><h3>${esc(m.label)}</h3><p>${esc(m.definition)}</p><p>比较前提：${esc(m.conditions)}</p><p>${(m.definition_refs || []).map(ref => `${citation(ref.source)} ${esc(ref.location)}`).join('；') || (d.app ? '参数保留原记录；下方提供应用指标词典。' : '完整定义出处仍待补证。')}</p></article>`).join('');
  const guidance = (d.task_guidance || []).map(g=>`<article class="definition-item"><h3>${esc(g.task)}</h3><p>${esc(g.text)} ${citation(g.source)}</p><p>原文位置：${esc(g.location)}</p></article>`).join('');
  if (state.evidenceTab === 'metrics') $('definitions').innerHTML = guidance + (d.app ? `<p class="small">原始参数保留各自口径；字段同名不代表同协议。${esc(d.app.metric_mapping_note)}</p>` : '<p class="small">厂商规格不等于独立实测；未建立通用重要性排名。</p>') + fieldDefinitions + (d.app ? evidence.panelMarkup(d.app,'metrics') : '');
  else if (state.evidenceTab === 'compare') $('definitions').innerHTML = evidence.comparisonPanel(evidence.comparisonFor(d.id), ...state.compare);
  else $('definitions').innerHTML = evidence.panelMarkup(d.app, state.evidenceTab);
  linkEvidence();
}
const stages = {demonstrated:'应用演示', component:'面向应用的元件验证', modeled:'应用设计／模拟', proposed:'作者展望', unspecified:'终端用途未明确'};
const showingApplications = () => state.domain === 'metalens' && state.mode === 'applications';
let applicationGroups = [];

function applicationChart() {
  const bars = applicationGroups.filter(g => g.id !== 'unspecified');
  const unknown = applicationGroups.find(g => g.id === 'unspecified');
  const choices = unknown ? [...bars,unknown] : bars;
  const oldScroll = $('chart').querySelector('.application-scroll')?.scrollLeft || 0;
  activePoints = [];
  const url = currentViewURL();
  const detail = id => {
    url.searchParams.set('application',id);
    return url.search+'#application-papers';
  };
  const max = bars[0]?.count || 1;
  const step = Math.max(1, Math.ceil(max / 5)), ceiling = Math.ceil(max / step) * step;
  applicationSize = [$('chart').clientWidth,$('chart').clientHeight].join('x');
  const viewport = $('chart').clientWidth - 2;
  const angled = bars.length > 12;
  const left = 43, right = angled ? 79 : 20;
  const width = Math.max(viewport,left + bars.length * (angled ? 29 : 64) + right);
  const height = Math.max(220,Math.min(630,$('chart').clientHeight-(viewport<520 ? 105 : 75)));
  const top = 42, bottom = height - (angled ? 113 : 86);
  const slot = (width-left-right) / Math.max(1,bars.length), barWidth = Math.min(48,slot*.65);
  const y = n => bottom - n / ceiling * (bottom-top);
  const ticks = [];
  for (let n=0;n<=ceiling;n+=step) {
    ticks.push(`<path d="M${left} ${y(n)}H${width-right}" stroke="#d5e1da"/><text x="${left-8}" y="${y(n)+4}" text-anchor="end">${n}</text>`);
  }
  const columns = bars.map((g,i) => {
    const x = left + slot*(i+.5);
    const label = angled ? esc(g.label) : (g.label.match(/.{1,4}/gu) || []).map((part,j) =>
      `<tspan x="${x}" dy="${j ? 16 : 0}">${esc(part)}</tspan>`).join('');
    const labelPosition = angled ? `transform="translate(${x-2},${bottom+12}) rotate(53)" text-anchor="start"` : `x="${x}" y="${bottom+18}"`;
    return `<a data-application="${esc(g.id)}" href="${esc(detail(g.id))}" aria-label="${esc(g.label)}，${g.count} 篇"><title>${esc(g.label)} · ${g.count} 篇</title>
      <rect x="${x-slot/2}" y="${top-18}" width="${slot}" height="${bottom-top+18}" fill="transparent"/>
      <rect x="${x-barWidth/2}" y="${y(g.count)}" width="${barWidth}" height="${bottom-y(g.count)}" rx="3" fill="${g.id===state.application?'#aa4d2c':'#33786c'}"/>
      <text x="${x}" y="${y(g.count)-7}" font-weight="bold">${g.count}</text><text ${labelPosition}>${label}</text></a>`;
  }).join('');
  const svg = `<div class="application-scroll" tabindex="0" role="region" aria-label="按文献数量降序排列的应用柱状图"><svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" style="width:${width}px;height:${height}px" font-family="sans-serif" font-size="12" fill="#203d36" aria-label="应用需求与文献数量"><text x="10" y="15">文献数量（篇）</text>${ticks.join('')}<g text-anchor="middle">${columns}</g><text x="${Math.min(viewport,width)/2}" y="${height-5}" text-anchor="middle">应用需求</text></svg></div>`;
  $('chart').innerHTML = (bars.length ? svg : '<div class="empty-plot"><strong>当前筛选下没有已归类的应用</strong></div>') +
    `<div class="application-picker"><label>查看应用 <select id="application-choice"><option value="">全部应用</option>${choices.map(g=>`<option value="${esc(g.id)}"${state.application===g.id?' selected':''}>${esc(g.label)}（${g.count} 篇）</option>`).join('')}</select></label>
      <a href="requirements.html">查看应用指标与性能数据 →</a>
      ${unknown ? `<a href="${esc(detail(unknown.id))}" data-application="unspecified">终端用途未明确（${unknown.count} 篇）</a>` : ''}</div>`;
  const scroll = $('chart').querySelector('.application-scroll');
  if (scroll) scroll.scrollLeft = oldScroll;
  $('status').textContent = bars.length ? `${bars.length} 类应用 · 文献数降序` : '';
}

function renderApplicationPapers() {
  const d = domain(), data = d.applicationEvidence, panel = $('application-papers');
  const selected = showingApplications() && state.application;
  panel.hidden = !data || (d.id === 'metalens' && !selected);
  if (panel.hidden) { panel.replaceChildren(); return; }
  const group = selected && applicationGroups.find(g => g.id === selected);
  const papers = selected ? data.papers.filter(p => group?.papers.has(p.id)) : data.papers;
  const title = selected ? data.categories[selected].label : d.name;
  const links = selected ? data.categories[selected].domains.map(id => {
    const peer = atlas.domains.find(d => d.id === id);
    return `<a href="?domain=${encodeURIComponent(id)}#application-papers">${esc(peer.name)}</a>`;
  }) : [];
  const records = papers.map((p,index) => {
    const needs = p.needs.filter(n => !selected || (n.application === selected && (!state.stage || state.stage === n.stage)));
    const configuration = (needs.length === 1 && needs[0].configuration) || p;
    const needsHtml = needs.map(n => `<li><strong>${esc(data.categories[n.application].label)}</strong> · ${esc(stages[n.stage])}<p>${esc(n.need)} <a href="${esc(n.url ?? p.url)}" target="_blank" rel="noopener">${esc(n.location)} ↗</a>${n.configuration && needs.length > 1 ? ` · <a href="?domain=metalens#row-metalens-${esc(n.configuration.record)}">${esc(n.configuration.model)}</a>` : ''}</p></li>`).join('');
    const readings = configuration.readings.map(m => `<div><dt>${esc(m.label)}</dt><dd><strong>${esc(m.text)}</strong><small>${esc(m.evidence)} · <a href="${esc(m.url)}" target="_blank" rel="noopener">${esc(m.location)} ↗</a></small></dd></div>`).join('');
    const categoryLinks = p.related.filter(row => selected ? data.categories[selected].domains.includes(row.domain) : row.domain === d.id)
      .map(row => `<a href="?domain=${esc(row.domain)}#row-${esc(row.domain)}-${esc(row.id)}">${esc(row.name)} · ${esc(row.model)}</a>`);
    return `<article class="application-paper"><h3><a href="?domain=metalens#paper-metalens-${esc(p.id)}">${esc(p.title)}</a></h3><small>${esc(p.label)}</small><ul>${needsHtml}</ul>
      <details ${index===0?'open':''}><summary>论文指标 · ${esc(configuration.model)}</summary><dl>${readings}</dl><a href="?domain=metalens#row-metalens-${esc(configuration.record)}">完整测量条件与逐项出处 →</a>${categoryLinks.length?'<p>同篇应用记录　'+categoryLinks.join(' · ')+'</p>':''}</details></article>`;
  }).join('');
  const chartLink = selected ? '<a href="#workspace">返回柱状图 ↑</a>' : '<a href="?domain=metalens&amp;mode=applications">查看全部应用分布 →</a>';
  const requirements = window.WORKSPACE_INDEX.requirementPages;
  const ids = new Set(selected ? [selected, ...data.categories[selected].domains] : [d.id]);
  const pilotLinks = [...ids].filter(id => requirements?.[id]).map(id =>
    `<a href="requirements-${encodeURIComponent(id)}.html">查看${esc(requirements[id])}的指标需求与性能数据 →</a>`);
  const related = links.length ? '<p>对应应用类别　'+links.join(' · ')+'</p>' :
    (selected && selected !== 'unspecified' ? '<p>已有应用类别中暂无直接对应项。</p>' : '');
  panel.innerHTML = `<div class="section-heading"><div><h2 id="application-title">${esc(title)} · 消色差文献</h2><p>${papers.length} 篇文献</p>${related}${pilotLinks.length ? '<p>'+pilotLinks.join(' · ')+'</p>' : ''}</div>${chartLink}</div>${records || '<p>当前筛选范围内没有相关文献。</p>'}`;
}

function render(updateControls = true) {
  $('requirements-link').href = atlas.domains.find(d => d.id===state.domain)?.requirements || 'requirements.html';
  const d=domain(), rows=filteredRows(d,state);
  const bars = showingApplications();
  applicationGroups = bars ? applicationCounts(d.applicationEvidence,rows,state.stage) : [];
  if (state.application && !applicationGroups.some(g=>g.id===state.application)) state.application = '';
  const displayed = bars ? new Set(applicationGroups.filter(g=>!state.application || g.id===state.application).flatMap(g=>[...g.papers])) : null;
  activeRows=sortRows(displayed ? rows.filter(r=>displayed.has(r.study_id)) : rows); sourceIndex(); activeColumns=d.metrics.filter(m=>state.columns===null||state.columns.includes(m.id));
  const axes = chartMetrics();
  const customRows = state.achromatic || state.hybrid ? [] : customData.samples.map(sample=>customRow(sample,axes));
  chartRows = [...activeRows, ...customRows];
  if ((state.x !== '$model' && !axes.some(m=>m.id===state.x)) || !axes.some(m=>m.id===state.y)) {
    Object.assign(state,availableAxes({metrics:axes},chartRows));
  }
  if(updateControls) controls();
  $('view-title').textContent=bars ? '消色差文献的应用需求' : d.name; $('scope').textContent=d.scope; $('scope').title=d.scope;
  const paperCount = groupRows(activeRows).filter(g=>g.paper || g.rows[0].study_id).length;
  $('view-count').textContent=(paperCount ? paperCount+' 篇文献 · ' : '')+activeRows.length+' 条记录';
  document.title=d.name+' · 透镜评价证据库';
  drawChart();
  $('plot-note').textContent=(state.visible?'可见光 380–780 nm。保留波段交叠及明确可见光用途的记录，波段未知时隐藏。 ':'')+'虚线标出当前点的横、纵坐标。'+(d.app?' 同名同单位仍需核对条件。':d.id==='metalens'?' 连续消色差按波段校正，离散消色差至少覆盖三个设计波长。同一器件的多个谱点共用样片。':' 厂商标称与独立实测分别理解。');
  if (bars) {
    $('scope').textContent = '每项应用按独立论文计数。同篇可面向多项应用，柱高之和可超过论文总数。';
    $('scope').title = $('scope').textContent;
    $('plot-note').textContent = '横向滚动查看全部应用，选择柱子查看论文和指标。波段与消色差类型按配置筛选，用途归属于论文。';
    const total = new Set(applicationGroups.flatMap(g=>[...g.papers])).size;
    $('view-count').textContent = total+' 篇文献';
  }
  if (state.hybrid && !bars) {
    $('view-title').textContent = '折超混合透镜';
    $('scope').textContent = '折射透镜与超表面共同聚焦或校正像差。按镜组配置筛选，每篇论文可含多个测量条件或模型。';
    $('scope').title = $('scope').textContent;
  }
  renderHybridOverview(); renderApplicationPapers(); table(); referenceList();
  if ($('evidence-notes').open) renderDefinitions();
  $('date').textContent=`本页样本维护日期 ${d.asOf}；逐条保留原核验日期与读取范围。样本不代表完整市场覆盖。`;
  saveView();
}
function download(name,type,text){const a=document.createElement('a'),url=URL.createObjectURL(new Blob([text],{type}));a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
function exportCSV(){
  const safe=v=>/^[=+\-@\t\r]/.test(String(v))?"'"+v:String(v??'');
  const quote=v=>'"'+safe(v).replace(/"/g,'""')+'"';
  const rows=[['型号 / 样本','配置','证据类型',...activeColumns.flatMap(m=>[m.label,m.label+'备注',m.label+'证据性质',m.label+'原文位置',m.label+'来源',m.label+'核验日期'])],...activeRows.map(r=>[r.model,r.variant,r.evidence||'厂商标称',...activeColumns.flatMap(m=>{const v=r.values[m.id],ids=valueSources(v);return [valueText(v),v?.note||r.missing||'',v?.evidence||r.evidence||'',v?.location||(ids.length?'仅记录级来源；未核逐参数定位':''),ids.map(id=>atlas.sources.get(id)?.url).join(' ; '),v?.checked_on||atlas.sources.get(ids[0])?.checked_on||r.checked_on||''];})])];
  download('lens-'+state.domain+'-table.csv','text/csv;charset=utf-8','\ufeff'+rows.map(row=>row.map(quote).join(',')).join('\r\n'));
}

$('table').addEventListener('toggle',event=>{
  if (event.target.open) fillTableGroup(event.target.id);
},true);
$('sources').addEventListener('toggle',event=>{
  const details = event.target;
  if (!details.open) return;
  if (details.matches('.source-materials')) fillReference(details);
  if (details.matches('.source-uses') && !details.dataset.filled) {
    details.dataset.filled = '1';
    const rows = referenceUses(details.dataset.uses);
    details.querySelector('summary').textContent = '表中引用 · '+rows.length+' 条记录';
    details.insertAdjacentHTML('beforeend',rows.length ? rows.map(({row,metrics})=>
      `<div class="backlinks"><a href="#${esc(rowAnchor(row))}">${esc(row.model)} ↑</a>${metrics.map(m=>`<a href="#${esc(cellAnchor(row,m))}">${esc(m.label)}</a>`).join('')}</div>`).join('') : '<a class="source-definition" href="#evidence-notes">指标定义 / 任务依据 ↑</a>');
  }
},true);
$('sources').addEventListener('click',event=>{
  if (event.target.closest('[data-retry-reference]')) fillReference(event.target.closest('.source-materials'));
});
$('evidence-notes').addEventListener('toggle',()=>{if ($('evidence-notes').open) renderDefinitions();});
for (const [button,step] of [['previous-refs',-1],['next-refs',1]]) {
  $(button).addEventListener('click',()=>{
    refPage += step; referenceList();
    $('references').scrollIntoView({block:'start'});
  });
}
const groups=new Map(); for(const d of atlas.domains){if(!groups.has(d.category))groups.set(d.category,[]);groups.get(d.category).push(d);}
$('domain').innerHTML=[...groups].map(([category,ds])=>`<optgroup label="${esc(category)}">${ds.map(d=>`<option value="${d.id}">${esc(d.name)}</option>`).join('')}</optgroup>`).join('');
$('domain').disabled = true;
await activateDomain(requestedDomain(initial));
restore(initial); render();
$('domain').disabled = false;
if(oldRoute[1]) { if(oldRoute[1]==='sources')location.hash='references';else if(oldRoute[1]!=='metrics'){$('evidence-notes').open=true;location.hash='evidence-notes';} }
$('custom-samples').addEventListener('click',()=>openCustom());
$('close-custom').addEventListener('click',()=>$('custom-dialog').close());
$('custom-sample').addEventListener('change',fillCustomForm);
$('custom-template').addEventListener('click',()=>{
  const template = customImportTemplate(domain(),draftMetrics.filter(m=>m.custom),domainDefinitions);
  download('lens-'+draftDomain+'-template.json','application/json;charset=utf-8',JSON.stringify(template,null,2)+'\n');
});
$('custom-import').addEventListener('click',()=>$('custom-import-file').click());
$('custom-import-file').addEventListener('change',importCustomFile);
$('custom-form').addEventListener('input',event=>{
  if (event.target.matches('#custom-import-file,#custom-sample')) return;
  $('custom-form').dataset.edited='true';
  customError();
});
$('add-custom-metric').addEventListener('click',()=>{
  const input = $('custom-metric-name'), name = input.value.trim(), unit = $('custom-metric-unit').value.trim();
  if (!name) { customError('请输入指标名称。'); input.focus(); return; }
  const label = unit ? `${name} (${unit})` : name;
  const existing = draftMetrics.find(m=>m.label===label);
  const metric = existing ?? {id:'custom-'+crypto.randomUUID(),label,numeric:true,custom:true};
  const fields = $('custom-values');
  if (!existing) {
    draftMetrics.unshift(metric);
    fields.insertAdjacentHTML('afterbegin',fieldMarkup(metric,''));
  }
  fields.querySelector(`[data-custom-value="${CSS.escape(metricKey(metric))}"]`).focus();
  input.value = $('custom-metric-unit').value = '';
  customError();
});
$('custom-form').addEventListener('submit',event=>{
  event.preventDefault();
  const values = Object.fromEntries([...$('custom-values').querySelectorAll('input')]
    .filter(input=>Number.isFinite(input.valueAsNumber)).map(input=>[input.dataset.customValue,input.valueAsNumber]));
  if (!Object.keys(values).length) { customError('请至少填写一个指标数值。'); return; }
  const id = $('custom-sample').value || 'custom-'+crypto.randomUUID();
  const name = $('custom-name').value.trim() || '自定义样本';
  saveCustomData(id,{id,name,values,marker:{shape:$('custom-shape').value,color:$('custom-color').value}});
});
$('remove-custom').addEventListener('click',()=>saveCustomData($('custom-sample').value));
window.addEventListener('storage',event=>{
  if (event.key !== storageKey(state.domain)) return;
  customData = loadCustomData(state.domain);
  render();
});
$('domain').addEventListener('change',async()=>{
  const id = $('domain').value;
  if (await activateDomain(id)) { defaults(id); render(); }
});
for(const key of ['module','x','y','sort','evidence']) $(key).addEventListener('change',()=>{
  zoom=null;
  state[key]=$(key).value;if(key==='module')state.models=null;
  if (['x','y'].includes(key) && !['x','y'].includes(state.sort)) { drawChart(); saveView(); }
  else render();
});
$('model-search').addEventListener('input',()=>{zoom=null;state.query=$('model-search').value;render();$('model-search').focus();});
for(const [id,key,value] of [['all-models','models',null],['no-models','models',[]],['all-columns','columns',null],['no-columns','columns',[]]]) $(id).addEventListener('click',()=>{if(key==='models')zoom=null;state[key]=value;render();});
$('visible-light').addEventListener('change',()=>{zoom=null;state.visible=$('visible-light').checked;render();});
$('mode').addEventListener('change',()=>{
  state.mode = $('mode').value; state.application = ''; state.stage = ''; zoom = null; render();
});
$('application-stage').addEventListener('change',()=>{
  state.stage = $('application-stage').value; state.application = ''; render();
});
$('chart').addEventListener('click',event=>{
  const bar = event.target.closest('[data-application]');
  if (!bar || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  chooseApplication(bar.dataset.application);
});
$('chart').addEventListener('change',event=>{
  if (event.target.id==='application-choice') chooseApplication(event.target.value);
});
function chooseApplication(id) {
  if (state.application !== id) history.pushState(null,'',location.href);
  state.application = id;
  render();
  if (!id) { $('application-choice').focus(); return; }
  const panel = $('application-papers');
  panel.focus({preventScroll:true}); panel.scrollIntoView({block:'start'});
}
$('refractive-hybrid').addEventListener('change',event=>{zoom=null;state.hybrid=event.target.checked;render();});
$('achromatic-type').addEventListener('change',event=>{zoom=null;state.achromatic=event.target.value;render();});
$('reset-zoom').addEventListener('click',()=>applyZoom(null));
$('reset-view').addEventListener('click',()=>{defaults(state.domain);state.visible=false;state.mode='scatter';state.sort='original';render();});
document.addEventListener('change',event=>{
  const target=event.target;
  if(target.matches('[data-row],[data-column]')){
    const model=target.hasAttribute('data-row'),key=model?'models':'columns',id=model?target.dataset.row:target.dataset.column;
    const all=model?domain().rows.map(r=>r.id):domain().metrics.map(m=>m.id);
    const set=new Set(state[key]===null?all:state[key]);if(target.checked)set.add(id);else set.delete(id);state[key]=[...set];
    if (model) zoom=null;
    render();document.querySelector(`[data-${model?'row':'column'}="${CSS.escape(id)}"]`)?.focus();
  }
  if(target.matches('[data-compare]')){
    const c=evidence.comparisonFor(state.domain),pair=evidence.comparisonPair(c,...state.compare).map(v=>v.record_id),index=Number(target.dataset.compare),old=pair[index];pair[index]=target.value;if(pair[0]===pair[1])pair[1-index]=old;state.compare=pair;renderDefinitions();saveView();$('compare-'+index)?.focus();
  }
});
document.addEventListener('click',event=>{
  const setting=event.target.closest('[data-setting]'),tab=event.target.closest('[data-evidence-tab]'),metric=event.target.closest('[data-metric]'),record=event.target.closest('[data-record]'),definition=event.target.closest('[data-definition]');
  if(event.target.closest('[data-recover-chart]')){zoom=null;Object.assign(state,availableAxes({metrics:chartMetrics()},chartRows));render();}
  const custom = event.target.closest('[data-edit-custom]');
  if(custom) openCustom(custom.dataset.editCustom);
  if(setting){activeSetting=setting.dataset.setting;for(const button of document.querySelectorAll('[data-setting]')){button.setAttribute('aria-selected',String(button===setting));button.tabIndex=button===setting?0:-1;}$('model-controls').hidden=activeSetting!=='models';$('column-controls').hidden=activeSetting!=='columns';}
  if(tab){state.evidenceTab=tab.dataset.evidenceTab;renderDefinitions();document.querySelector(`[data-evidence-tab="${state.evidenceTab}"]`).focus();}
  if(metric)evidence.openMetric(metric.dataset.metric);
  if(record){evidence.openRecord(record.dataset.record);}
  if(definition){$('evidence-notes').open=true;state.evidenceTab='metrics';renderDefinitions();}
});
document.addEventListener('keydown',event=>{
  const tab=event.target.closest('[role="tab"]');if(tab&&['ArrowLeft','ArrowRight','Home','End'].includes(event.key)){event.preventDefault();const buttons=[...tab.parentElement.querySelectorAll('[role="tab"]')].filter(b=>!b.hidden),index=buttons.indexOf(tab),next=event.key==='Home'?0:event.key==='End'?buttons.length-1:(index+(event.key==='ArrowRight'?1:buttons.length-1))%buttons.length;buttons[next].click();buttons[next].focus();}
});
$('closeDialog').addEventListener('click',()=>$('detail').close());$('methodButton').addEventListener('click',()=>evidence.method());
$('export-csv').addEventListener('click',exportCSV);
$('export-svg').addEventListener('click',()=>{
  const svg = $('chart').querySelector('svg');
  if (!svg) { $('status').textContent='当前无有效图表可导出'; return; }
  const copy = svg.cloneNode(true);
  copy.setAttribute('xmlns','http://www.w3.org/2000/svg');
  copy.querySelector('.axis-inspection')?.remove();
  copy.querySelector('.zoom-selection')?.remove();
  for (const tick of copy.querySelectorAll('.axis-ticks text')) tick.removeAttribute('visibility');
  for (const point of copy.querySelectorAll('[data-point]')) {
    const title = document.createElementNS(svg.namespaceURI,'title');
    title.textContent = point.getAttribute('aria-label');
    point.prepend(title);
  }
  const desc = document.createElementNS(svg.namespaceURI,'desc');
  desc.textContent = $('plot-note').textContent+'\n'+activePoints.map(pointDescription).join('\n');
  copy.prepend(desc);
  download('lens-'+state.domain+'-chart.svg','image/svg+xml',new XMLSerializer().serializeToString(copy));
});
$('share').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(location.href);$('status').textContent='已复制当前视图链接';}catch{$('status').textContent='当前选择已保存，可复制地址栏分享。';}});
// Following a citation only changes the fragment. Keep the pinned chart and table rows.
window.addEventListener('popstate',async()=>{
  const url = new URL(location.href);
  if (url.search !== viewQuery && await activateDomain(requestedDomain(url))) { restore(url); render(); revealAnchor(); }
});
function decodeAnchor(hash) {
  try { return decodeURIComponent(hash.slice(1)); } catch { return ''; }
}
function knownAnchor(id) {
  return document.getElementById(id) || tableOwner(id) || specimenOwners.has(id) || (id.startsWith('ref-') && citations.has(id.slice(4)));
}
function prepareReference(id) {
  const sourceId = id.slice(4), main = atlas.sources.get(sourceId)?.publication_source || sourceId;
  const group = referenceGroups.get(main);
  if (!group) return;
  const page = Math.floor((group.number-1)/refsPerPage);
  if (page !== refPage) { refPage = page; referenceList(); }
  const details = document.getElementById(refAnchor(main))?.querySelector('.source-materials');
  if (details) { details.open=true; fillReference(details); }
}
function revealAnchor() {
  const id = decodeAnchor(location.hash);
  if (id.startsWith('ref-')) prepareReference(id);
  const owner = tableOwner(id);
  if (owner) {
    openTableGroup(owner.paper);
    if (owner.specimen) openTableGroup(owner.specimen);
  } else if (specimenOwners.has(id)) {
    openTableGroup(specimenOwners.get(id)); openTableGroup(id);
  } else if (id.startsWith('paper-')) openTableGroup(id);
  if (id.startsWith('definition-')) {
    $('evidence-notes').open=true;
    state.evidenceTab='metrics'; renderDefinitions();
  }
  const target = document.getElementById(id);
  if (!target) return;
  if (target.matches('#sources li')) target.querySelector('.source-materials').open=true;
  for (let parent=target.closest('details'); parent; parent=parent.parentElement?.closest('details')) parent.open=true;
  requestAnimationFrame(()=>target.scrollIntoView({block:'start',inline:'nearest'}));
}
document.addEventListener('click',event=>{
  const link=event.target.closest('a[href^="#"]');
  const cell = link?.classList.contains('citation') && link.closest('td[id],tr[id]');
  if (cell) {
    prepareReference(decodeAnchor(link.hash));
    const sourceId = decodeAnchor(link.hash).slice(4);
    const material = document.getElementById(refAnchor(atlas.sources.get(sourceId)?.publication_source || sourceId));
    if (material) {
      document.querySelector('.source-return')?.remove();
      const back = document.createElement('a');
      back.className='source-return'; back.href='#'+cell.id; back.textContent='↑ 返回刚才查看的数据';
      const heading = material.querySelector('.reference-title');
      if (heading) heading.after(back); else material.prepend(back);
    }
  }
  if (link && link.hash===location.hash) revealAnchor();
});
window.addEventListener('hashchange',revealAnchor);if(location.hash)revealAnchor();

const selectionControls=$('selection-controls'), selectionHome=selectionControls.parentElement;
$('mobile-filter-toggle').addEventListener('click',()=>{$('mobile-filter-content').append(selectionControls);$('filter-dialog').showModal();});
$('close-filters').addEventListener('click',()=>$('filter-dialog').close());
$('filter-dialog').addEventListener('close',()=>{selectionHome.insertBefore(selectionControls,selectionHome.querySelector('.settings-actions'));});
window.matchMedia('(min-width:760px)').addEventListener('change',event=>{if(event.matches&&$('filter-dialog').open)$('filter-dialog').close();});

new ResizeObserver(()=>{
  const width = Math.min(900, Math.max(280, $('chart').clientWidth - 2));
  if (width !== plotWidth || (showingApplications() && applicationSize !== [$('chart').clientWidth,$('chart').clientHeight].join('x'))) {
    for (const row of $('table').querySelectorAll('.plot-selected')) row.classList.remove('plot-selected');
    drawChart();
  } else positionReadout?.();
}).observe($('chart'));

window.ATLAS_READY=true;
