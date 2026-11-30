// Resolve the paper and its representative measurement once, before domain values are interned.
export function applicationEvidence(definitions, atlas, devices) {
  const {categories, studies} = definitions;
  const metalens = atlas.domains.find(d => d.id === 'metalens');
  const domainIds = new Set(atlas.domains.filter(d => d !== metalens).map(d => d.id));
  const metrics = new Map(metalens.metrics.map(m => [m.id, m]));
  const records = new Map(metalens.rows.filter(r => !r.comparison_exclusion).map(r => [r.id, r]));
  const included = new Set([...records.values()].map(r => r.study_id));
  const sourceIds = new Map(devices.sources.map(s => [s.id, s.catalog_source || 'device-' + s.id]));
  const require = (ok, issue) => { if (!ok) throw new Error('achromatic applications: ' + issue); };
  for (const [id, category] of Object.entries(categories)) {
    require(category.label && category.domains.every(id => domainIds.has(id)), 'invalid category ' + id);
  }
  for (const id of included) require(studies[id], 'unreviewed study ' + id);
  const existingRows = new Map();
  for (const domain of atlas.domains.filter(d => d !== metalens)) {
    for (const row of domain.rows) {
      const doi = atlas.sources.get(row.paper)?.doi?.toLowerCase();
      if (!doi) continue;
      if (!existingRows.has(doi)) existingRows.set(doi,[]);
      existingRows.get(doi).push({domain:domain.id, name:domain.name, id:row.id, model:row.model});
    }
  }
  const papers = Object.entries(studies).map(([id, study]) => {
    const row = records.get(study.record);
    const paper = atlas.sources.get(sourceIds.get(study.source));
    require(row?.study_id === id && paper && row.paper === paper.id, 'publication or configuration ' + id);
    require(study.metrics.length && study.needs.length, 'missing evidence ' + id);
    const seen = new Set();
    const needs = study.needs.map(n => {
      require(Object.hasOwn(categories,n.application) && !seen.has(n.application) && n.location?.trim() && n.need?.trim(), 'invalid need ' + id);
      require(['demonstrated','component','modeled','proposed','unspecified'].includes(n.stage) &&
        ((n.application === 'unspecified') === (n.stage === 'unspecified')) &&
        (n.stage !== 'unspecified' || study.needs.length === 1), 'invalid stage ' + id);
      seen.add(n.application);
      if (n.source === undefined) return n;
      const material = atlas.sources.get(sourceIds.get(n.source));
      require(material && (material.publication_source || material.id) === paper.id, 'source for ' + id + '/' + n.application);
      return {...n, url:material.url};
    });
    const readings = study.metrics.map(key => {
      const field = row.values[key], source = atlas.sources.get(field?.source);
      require(metrics.has(key) && source && field.location && (field.display || field.value != null), id + '/' + key);
      const text = field.display ?? ((field.approximate ? '约 ' : '') + field.value);
      return {label:metrics.get(key).label, text, evidence:field.evidence, location:field.location, note:field.note, url:source.url};
    });
    return {id, title:paper.bibliography?.title || paper.title, label:paper.paperLabel, url:paper.url, record:row.id,
      model:row.model, readings, needs, related:existingRows.get(paper.doi?.toLowerCase()) || []};
  });
  const byDomain = new Map();
  for (const d of atlas.domains) {
    const groups = Object.fromEntries(Object.entries(categories).filter(([,c]) => d === metalens || c.domains.includes(d.id)));
    if (!Object.keys(groups).length) continue;
    byDomain.set(d.id,{categories:groups, papers:papers.flatMap(p => {
      const needs = p.needs.filter(n => Object.hasOwn(groups,n.application));
      return needs.length ? [{...p, needs}] : [];
    })});
  }
  return byDomain;
}
