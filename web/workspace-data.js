// Preserve reported values. Legacy text is never guessed into a shared metric.
export function scalar(text) {
  const match = String(text).trim().match(/^(f\/)?([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*(mm|μm|µm|nm|m|cm|%|°|Hz|ms|s|MP|lp\/mm)?$/);
  if (!match || (match[1] && match[3])) return null;
  const value = Number(match[2]);
  return Number.isFinite(value) ? {value, unit: match[1] ? 'F数' : (match[3] || '无量纲').replace('µ', 'μ')} : null;
}

// Untyped catalog fields share units with signed quantities such as axial displacement.
const legacyNonnegativeFields = new Set([
  '直径','机械直径','结构直径','先端外径','光学区直径','传感器出口光束直径','最大入射光束直径','热扩芯光纤模场直径','测试珠直径',
  '口径','器件口径','物镜口径','单元口径','清孔径','孔径尺度','MTF测试孔径','冷光阑清孔径','入瞳','像圈',
  '探测积分半径','改性区域半径','固化微透镜半径','基片厚度','像素尺寸','厂商适配像元','最小横向中心距','整体长度','TTL',
  'NA','物方NA','镜头NA','照明NA','超透镜NA','厂商标称NA','F数','原焦F数','焦距','真实焦距','有效焦距','原焦焦距','单元焦距','EFL',
  '工作距离','镜头工作距离','样机工作距离','相机镜头工作距离','两耦合器工作距离','焦距/工作距','最近对焦距离',
  '波长','设计波长','对准波长','照明中心波长','测量照明波长','光谱FWHM','FOV','HFOV','标配FOV','扫描FOV','FX视角'
]);
const legacyEfficiencies = new Set(['实测平均聚焦效率','180秒平均耦合效率','组合失配耦合效率（实验段报告）','透过效率（作者报告）']);

function legacyAxisBounds(parameter, unit) {
  if (unit === '%' && (parameter.metric_id === 'coupling' || legacyEfficiencies.has(parameter.name))) return {min:0, max:100};
  if (legacyNonnegativeFields.has(parameter.name) || parameter.metric_id === 'sheet_length' || unit === 'MP') return {min:0};
}

export function createWorkspace(catalog, devices) {
  const records = new Map(catalog.benchmarks.map(r => [r.id, r]));
  const definitions = new Map(catalog.metrics.map(m => [m.id, m]));
  const sources = new Map(catalog.sources.map(s => [s.id, s]));
  const deviceSourceIds = new Map(devices.sources.map(s => [s.id, s.catalog_source || 'device-' + s.id]));
  const deviceSourceId = id => deviceSourceIds.get(id) || 'device-' + id;
  if (new Set(deviceSourceIds.values()).size !== devices.sources.length) throw new Error('invalid catalog source alias');
  for (const source of devices.sources) {
    if (source.catalog_source) {
      const existing = sources.get(source.catalog_source);
      if (!existing || existing.publication_source !== (source.publication_source && deviceSourceId(source.publication_source)) || typeof source.doi !== 'string' || !source.doi || existing.doi?.toLowerCase() !== source.doi.toLowerCase()) throw new Error('invalid catalog source alias');
    }
    const id = deviceSourceId(source.id);
    sources.set(id, {...sources.get(id), ...source, id, publication_source: source.publication_source && deviceSourceId(source.publication_source), evidence_scope: source.scope});
  }
  // One bibliography entry can describe multiple source records for the same paper.
  const byVenueYear = new Map();
  for (const record of Object.values(catalog.bibliography || {})) {
    const key = record.short + ' ' + record.year;
    byVenueYear.set(key, (byVenueYear.get(key) || 0) + 1);
  }
  for (const [id, source] of sources) {
    if (source.publication_source) continue;
    const record = catalog.bibliography?.[source.doi?.toLowerCase() || source.url];
    if (!record) continue;
    const key = record.short + ' ' + record.year;
    const suffix = byVenueYear.get(key) > 1 && record.locator ? ', ' + record.locator.split('–')[0] : '';
    sources.set(id, {...source, bibliography:record, paperLabel:key + suffix});
  }
  const deviceDomains = Object.entries(devices.domains).map(([id, domain]) => ({
    ...domain, id, name: domain.name || (id === 'phone' ? '手机镜头 / 摄像头' : 'AR / VR 显示'), category: domain.category || '手机与近眼显示',
    task_guidance: (domain.task_guidance || []).map(g => ({...g, source: deviceSourceId(g.source)})),
    metrics: domain.metrics.map(m => ({...m, definition_refs: (m.definition_refs || []).map(r => ({...r, source: deviceSourceId(r.source)}))})),
    rows: domain.rows.map(r => ({
      ...r,
      evidence: r.evidence_type === 'study' ? '研究记录 / 作者报告' : '厂商标称',
      variant: [r.variant, r.measurement_scope].filter(Boolean).join('；'),
      values: Object.fromEntries(Object.entries(r.values).map(([key, value]) => [key, {
        ...value,
        ...(value.sourceIds ? {sourceIds: value.sourceIds.map(deviceSourceId)} : {}),
        ...(value.alternative_reports ? {alternative_reports: value.alternative_reports.map(report => ({...report, source: deviceSourceId(report.source)}))} : {}),
        evidence: value.frequency_status==='author_scale_unverified'?'作者原表刻度（未标定）':value.frequency_status==='author_stated_unit'?'作者报告实测（单位明示）':({measured:'研究实测',reported_configuration:'研究设备配置',modeled:'模型结果',model:'模型结果',derived_from_measurement:'由实测数据计算',reconstruction:'实验重建统计',unresolved:'原文待消歧',manufacturer_claim:'厂商标称'})[value.basis] || (r.evidence_type === 'study' ? '研究记录 / 作者报告' : '厂商标称'),
        source: deviceSourceId(value.source)
      }]))
    })),
    sourceIds: [], asOf: devices.as_of
  }));
  const legacyDomains = catalog.applications.map(app => {
    const metrics = [], byKey = new Map();
    const rows = app.record_ids.map(id => {
      const record = records.get(id), values = {};
      for (const [index, p] of record.parameters.entries()) {
        const number = scalar(p.value), unit = number?.unit || '原文';
        const key = JSON.stringify([p.name, unit]);
        if (!byKey.has(key)) {
          const field = {id: 'field-' + metrics.length, parameterKey:key, label: p.name + (number ? ` (${unit})` : ''), numeric: !!number,
            definition: '保留该样本的原始参数名称与口径。名称不同不自动合并；复合值、区间及误差不压成单值。',
            conditions: '须核对各记录的波段、样品、测量方法与参考面；同名同单位不代表同条件可比。', definition_refs: []};
          metrics.push(field); byKey.set(key, field);
        }
        const field = byKey.get(key), source = p.evidence?.source_id;
        if (number && !field.axis_bounds) field.axis_bounds = legacyAxisBounds(p, unit);
        values[field.id] = {value: number?.value ?? null, display: p.value, source: source || null,
          sourceIds: source ? [source] : record.source_ids, location: p.evidence?.location || '',
          note: record.conditions, evidence: record.evidence_type, checked_on: record.checked_on, parameterIndex: index};
      }
      return {id: record.id, visibleLight:record.visible_light_use===true || record.parameters.some(visibleLegacyParameter), model: record.name, variant: record.conditions, evidence: record.evidence_type,
        sourceIds: record.source_ids, missing: record.unreported_or_not_verified, checked_on: record.checked_on, values};
    });
    const sourceIds = new Set(app.ranking_gap_refs || []);
    for (const id of app.metric_ids) for (const ref of definitions.get(id).definition_refs) sourceIds.add(ref);
    for (const p of app.priorities) for (const ref of p.evidence_refs) sourceIds.add(ref);
    for (const row of rows) for (const ref of row.sourceIds) sourceIds.add(ref);
    for (const b of catalog.bests.filter(b => b.application_id === app.id)) for (const ref of b.evidence_refs) sourceIds.add(ref);
    return {id: app.id, name: app.name, category: app.category, scope: app.summary, app, rows, metrics, sourceIds: [...sourceIds], asOf: app.updated_on};
  });
  const domains = [...deviceDomains, ...legacyDomains];
  for (const domain of domains) {
    for (const row of domain.rows) {
      const ids = row.sourceIds || Object.values(row.values).flatMap(valueSources);
      const publications = new Set(ids.map(id=>sources.get(id)?.publication_source || id)
        .filter(id=>paperKinds.has(sources.get(id)?.kind)));
      if (publications.size !== 1 || !(domain.app || row.study_id)) continue;
      row.paper = [...publications][0];
      const source = sources.get(row.paper);
      if (!source.paperLabel) continue;
      row.paperLabel = source.paperLabel;
      const sample = sampleAfterAttribution(row.model, source.bibliography);
      if (sample !== null) {
        row.pointLabel = source.paperLabel;
        row.chartLabel = [source.paperLabel, sample].filter(Boolean).join(' · ');
      }
    }
  }
  return {domains, sources};
}

const paperKinds = new Set(['paper','peer_reviewed_paper','workshop_paper','conference_paper','author_manuscript','doctoral_thesis']);

// Commercial models cited in a research paper remain identifiable by their device name.
function sampleAfterAttribution(model, publication) {
  const surname = publication.authors.split(',')[0];
  const prefix = model.match(/^(.+?)(?:\s+|等)((?:19|20)\d\d)(?=[\s·：:]|$)/u);
  if (prefix && (prefix[1].split(/\s+/).includes(surname) || prefix[1] === publication.short || /^\p{Script=Han}+等\d{4}/u.test(model))) {
    return model.slice(prefix[0].length).replace(/^[\s·：:]+/u, '');
  }
  // Some legacy sample names start with the author alone (e.g. Bechter LBT).
  if (model.startsWith(surname + ' ')) return model.slice(surname.length).trimStart();
  return null;
}

export function groupRows(rows) {
  const groups = new Map();
  for (const row of rows) {
    const key = row.study_id || row.paper || row.id;
    if (!groups.has(key)) groups.set(key, {key, paper:row.paper, rows:[]});
    const group = groups.get(key);
    group.paper ??= row.paper;
    group.rows.push(row);
  }
  return [...groups.values()];
}

// This is the UI passband. A wavelength-resolved row takes precedence over the lens's full band.
const inVisible = nm => nm >= 380 && nm <= 780;
function visibleLegacyParameter(p) {
  // Parse only fields that describe absolute spectral positions. A PSF width, pillar height,
  // filter width or focal shift in nm does not place a sample in the visible spectrum.
  const field = /^(?:波长|波段|光谱|校色范围|系列轴向校色|评价波段|表征光谱|元件消色差表征范围|成像照明|三波长焦距（作者记法）|.*(?:中心波长|设计波长|实测波长|测量照明波长|对准波长|工作波段|优化波段|优化光谱范围|测量波段|荧光波长))$/;
  if (/^(照明|绿色荧光配置)$/.test(p.name) && /绿色LED|绿色荧光|绿光|红光|蓝光/.test(p.name+p.value)) return true;
  if (!field.test(p.name)) {
    // A wavelength qualifier on another metric, e.g. NA 0.471 @633 nm.
    return [...p.value.matchAll(/@\s*(\d+(?:\.\d+)?)\s*nm/g)].some(m=>inVisible(Number(m[1])));
  }
  const text = p.value.split('→')[0];
  const match = text.match(/(\d+(?:\.\d+)?(?:\s*[/–—~-]\s*\d+(?:\.\d+)?)*)\s*(nm|[µμ]m)/);
  if (match) {
    const values = match[1].split(/[/–—~-]/).map(v=>Number(v)*(match[2]==='nm'?1:1000));
    if (values.some(inVisible)) return true;
    if (values.length===2 && !match[1].includes('/')) return values[0]<=780 && values[1]>=380;
  }
  return false;
}

export function hasVisibleLight(domain, row) {
  const v = row.values;
  const wavelength = v.wavelength_nm?.value ?? v.efficiency_lambda_nm?.value;
  if (Number.isFinite(wavelength)) return inVisible(wavelength);
  const low = v.lambda_min_nm?.value, high = v.lambda_max_nm?.value;
  if (Number.isFinite(low) && Number.isFinite(high)) return low<=780 && high>=380;
  // These camera modules and near-eye display configurations explicitly serve colour imaging/viewing.
  if (domain.id==='phone') return ['main','ultrawide','tele','external_macro','native_research'].includes(row.module);
  if (domain.id==='xr') return true;
  return row.visible_light_use === true || row.visibleLight === true;
}

export function valueSources(value) { return value?.sourceIds || (value?.source ? [value.source] : []); }

export function filteredRows(domain, state) {
  const available = domain.rows.filter(r => !r.comparison_exclusion &&
    (!state.hybrid || domain.refractive_hybrids?.[r.study_id]?.specimens.includes(r.specimen_id)) &&
    (!state.achromatic || r.achromatic_type === state.achromatic) &&
    (!state.visible || hasVisibleLight(domain,r)) && (domain.id !== 'phone' || r.module === state.module) &&
    (!state.query || [r.model, r.paperLabel, r.variant, r.evidence].join(' ').toLowerCase().includes(state.query.toLowerCase())) &&
    (!state.evidence || (state.evidence === 'manufacturer' ? /厂商|商业|manufacturer/.test(r.evidence || r.variant) : !/厂商|商业|manufacturer/.test(r.evidence || r.variant))));
  return available.filter(r => state.models === null || state.models.includes(r.id));
}

export function axisPoints(rows, x, y) {
  return rows.flatMap((row, index) => {
    const xv = x === '$model' ? index + 1 : row.values[x]?.value, yv = row.values[y]?.value;
    return Number.isFinite(xv) && Number.isFinite(yv) ? [{row, label:row.chartLabel || row.model, x: xv, y: yv}] : [];
  });
}

export function metricAvailability(rows, metric) {
  return rows.filter(row => Number.isFinite(row.values[metric]?.value)).length;
}

export function customSampleAxes(row, x, y) {
  if (axisPoints([row],x,y).length) return {x,y};
  const populated = axis => Number.isFinite(row.values[axis]?.value);
  return {x:'$model', y:populated(y) ? y : populated(x) ? x : Object.keys(row.values).find(populated)};
}

export function availableAxes(domain, rows) {
  const metrics = domain.metrics.filter(m => m.numeric);
  const ranked = metrics.map(m => ({id:m.id, count:metricAvailability(rows,m.id)})).sort((a,b)=>b.count-a.count);
  const x = ranked.find(m=>m.count)?.id;
  if (!x) return {x:'$model', y:metrics[0]?.id || ''};
  const y = ranked.filter(m=>m.id!==x).map(m=>({...m, pairs:axisPoints(rows,x,m.id).length})).sort((a,b)=>b.pairs-a.pairs)[0];
  return y?.pairs ? {x, y:y.id} : {x:'$model', y:x};
}

export const metricKey = metric => metric.parameterKey ?? metric.id;

export function customImportTemplate(domain, customMetrics, definitions = []) {
  const names = domain.metrics.filter(m=>m.numeric).map(m=>m.label);
  if (!names.length) names.push(...definitions.map(m=>m.unit ? `${m.name} (${m.unit})` : m.name));
  names.push(...customMetrics.map(m=>m.label));
  if (!names.length) names.push('自定义指标名称 (单位)');
  return {
    domain:domain.id, domainName:domain.name,
    说明:'在 values 中按指标名称填数值，缺项可删除或保留 null。添加新指标时可将单位写在名称中。多个样本放在 samples 数组内。点形可选 diamond、circle、square、triangle。',
    samples:[{name:'样本 A', marker:{shape:'diamond',color:'#a34522'}, values:Object.fromEntries(names.map(name=>[name,null]))}]
  };
}

// Validate the entire file and prepare one local-storage update.
export function mergeCustomImport(file, domain, existing, draftMetrics = []) {
  const object = v => v !== null && typeof v==='object' && !Array.isArray(v);
  if (!object(file) || !Array.isArray(file.samples)) throw new Error('JSON 需要包含 samples 数组，请参考本领域的模板。');
  if (file.domain !== undefined && file.domain!==domain.id) throw new Error('文件的 domain 与当前应用领域不一致，请选择对应领域或下载当前模板。');
  const metrics = [...existing.metrics];
  const byName = new Map([...draftMetrics,...metrics,...domain.metrics.filter(m=>m.numeric)].map(m=>[m.label,m]));
  const signature = s => JSON.stringify([s.name,s.marker.shape,s.marker.color.toLowerCase(),Object.entries(s.values).sort(([a],[b])=>a<b?-1:a>b?1:0)]);
  const known = new Set(existing.samples.map(signature)), added = [];
  let duplicates = 0;
  for (const [index, entry] of file.samples.entries()) {
    const fail = message => { throw new Error(`第 ${index+1} 个样本：${message}`); };
    if (!object(entry) || !object(entry.values)) fail('values 应为以指标名称为键的对象。');
    if (entry.name != null && typeof entry.name!=='string') fail('name 应为样本名称。');
    if (entry.marker !== undefined && !object(entry.marker)) fail('marker 应包含点形或颜色。');
    const shape = entry.marker?.shape ?? 'diamond', color = entry.marker?.color ?? '#a34522';
    if (!['diamond','circle','square','triangle'].includes(shape)) fail('点形须为 diamond、circle、square 或 triangle。');
    if (typeof color!=='string' || !/^#[0-9a-f]{6}$/i.test(color)) fail('颜色须为六位十六进制颜色，例如 #a34522。');
    const values = {};
    for (const [rawLabel,value] of Object.entries(entry.values)) {
      if (value === null || value === '') continue;
      const label = rawLabel.trim();
      if (!label) fail('请填写指标名称。');
      if (!Number.isFinite(value)) fail(`“${label}”须填写 JSON 数字或 null。`);
      let metric = byName.get(label);
      if (!metric) {
        metric = {id:'custom-'+crypto.randomUUID(),label,numeric:true,custom:true};
        byName.set(label,metric);
      }
      if (metric.custom && !metrics.includes(metric)) metrics.push(metric);
      const key = metricKey(metric);
      if (Object.hasOwn(values,key)) fail(`“${label}”重复出现。`);
      values[key] = value;
    }
    if (!Object.keys(values).length) continue;
    const sample = {name:entry.name?.trim() || '自定义样本',marker:{shape,color:color.toLowerCase()},values};
    const key = signature(sample);
    if (known.has(key)) { duplicates++; continue; }
    known.add(key);
    added.push({...sample,id:'custom-'+crypto.randomUUID()});
  }
  if (!added.length && !duplicates) throw new Error('文件中还没有指标数值，请至少填写一个数字。');
  return {data:{metrics,samples:[...existing.samples,...added]},added,duplicates};
}

// Membership is paper-level. A paper can serve multiple needs, once per application.
export function applicationCounts(evidence, rows, stage = '') {
  const ids = new Set(rows.map(row => row.study_id));
  const groups = new Map();
  for (const paper of evidence.papers) {
    if (!ids.has(paper.id)) continue;
    for (const need of paper.needs) {
      if (stage && need.stage !== stage) continue;
      if (!groups.has(need.application)) groups.set(need.application, new Set());
      groups.get(need.application).add(paper.id);
    }
  }
  return [...groups].map(([id, papers]) => ({id, ...evidence.categories[id], papers, count:papers.size}))
    .sort((a,b) => b.count - a.count || a.label.localeCompare(b.label,'zh-CN') || a.id.localeCompare(b.id));
}
