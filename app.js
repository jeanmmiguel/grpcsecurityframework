/* gRPC Security Framework — lógica do app (PT/EN). Os dados ficam em data.js. */
(function () {
  'use strict';

  /* ------------------------------------------------------------ helpers */
  const BASE = window.GRPC_MAP;
  const STORE = (BASE.meta && BASE.meta.storageKey) || 'grpcmap.v1';
  const LANG_KEY = 'grpcmap.lang';
  const FONT = '13px system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif';
  const $ = (s, r) => (r || document).querySelector(s);
  const NS = 'http://www.w3.org/2000/svg';
  // Edição/exportação só quando aberto no seu computador (arquivo local ou localhost).
  // No site publicado (domínio na internet) esses botões ficam ocultos e edições locais são ignoradas.
  const EDITABLE = location.protocol === 'file:' || /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);

  function h(tag, props, ...kids) {
    const e = document.createElement(tag);
    if (props) for (const [k, v] of Object.entries(props)) {
      if (v === false || v == null) continue;
      if (k === 'class') e.className = v;
      else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else if (k === 'style' && typeof v === 'object') Object.assign(e.style, v);
      else if (k === 'value') e.value = v;
      else e.setAttribute(k, v === true ? '' : v);
    }
    for (const kid of kids.flat(Infinity)) {
      if (kid == null || kid === false) continue;
      e.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
    }
    return e;
  }
  function s(tag, attrs) {
    const e = document.createElementNS(NS, tag);
    if (attrs) for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
    return e;
  }
  const clone = o => JSON.parse(JSON.stringify(o));
  const safeUrl = u => /^https?:\/\//i.test(u || '');
  function hash(str) { let x = 5381; for (let i = 0; i < str.length; i++) x = ((x << 5) + x + str.charCodeAt(i)) | 0; return String(x); }

  /* --------------------------------------------------------------- i18n */
  const I18N = {
    pt: {
      search: 'Buscar ferramenta, CVE, técnica…   ( / )', tree: 'Árvore', table: 'Tabela', data: 'Dados', edit: '✎ Editar',
      dataTip: 'Exportar / importar dados', editTip: 'Ligar/desligar modo edição', expandAll: 'Expandir tudo', collapseAll: 'Recolher tudo',
      zoomIn: 'Aumentar', zoomOut: 'Diminuir', zoomReset: 'Tamanho normal', phase: 'Fase PTES', clear: 'limpar filtros',
      empty: 'Nenhum item corresponde aos filtros.', filterType: 'Filtrar: ', noName: 'sem nome', copy: ' (cópia)',
      thType: 'Tipo', thName: 'Nome', thPath: 'Caminho', thTags: 'Tags',
      showInTree: 'Mostrar na árvore', cveHead: 'CVE / CVSS', vector: 'Vetor', affects: 'Afeta', status: 'Status',
      phasesHead: 'Fases PTES', tagsHead: 'Tags', tagTip: 'Filtrar por esta tag', linksHead: 'Links', verify: '⚠ confirmar link',
      notesHead: 'Minhas notas', items: n => `Itens (${n})`, sevCrit: 'Crítica', sevHigh: 'Alta', sevMed: 'Média', sevLow: 'Baixa',
      contents: 'Conteúdo (clique para filtrar)', howTo: 'Como usar',
      howto: ['Clique num círculo/nome para expandir ou recolher; o painel mostra os detalhes.',
        'Use a busca (atalho /) e os chips de tipo para filtrar; a árvore abre sozinha até os resultados.',
        'A visão «Tabela» lista tudo em linhas — ordene por CVSS, tipo ou nome.'],
      updated: 'Atualizado em ',
      editItem: 'Editar item', editBadge: 'EDIÇÃO', fName: 'Nome', fType: 'Tipo', fTags: 'Tags (separadas por vírgula)', fDesc: 'Descrição',
      fPhases: 'Fases PTES', fLinks: 'Links', fLinksPh: 'Rótulo | https://url | verificar   (um por linha)', fCvss: 'CVSS (0–10)', fStatus: 'Status',
      fVector: 'Vetor CVSS', fAffects: 'Afeta', fNotes: 'Minhas notas', fNotesPh: 'Suas anotações de pesquisa (aparecem destacadas)',
      addChild: '+ Filho', dup: 'Duplicar', moveTo: 'mover para…', del: 'Excluir', autoSaved: 'As alterações são salvas automaticamente neste navegador. Use «Dados → Exportar» para gravar no data.js.',
      editingIn: 'Editando o texto em: Português', newItem: 'Novo item',
      delTitle: 'Excluir item', delBody: (nm, k) => `Excluir «${nm}»${k ? ` e seus ${k} sub-itens` : ''}? Você poderá restaurar o data.js original em «Dados», mas esta exclusão não tem desfazer.`,
      cancel: 'Cancelar', close: 'Fechar',
      dataTitle: 'Dados', expTitle: 'Exportar', expHint: 'Gera um novo data.js com tudo o que você editou. Substitua o arquivo data.js do projeto por ele e recarregue a página.',
      expBtn: 'Exportar data.js…', impTitle: 'Importar', impHint: 'Carregue um data.js/JSON exportado (por exemplo, de outro computador).',
      impPh: 'Cole aqui o conteúdo de um data.js exportado (ou só o JSON)…', impBtn: 'Importar (substitui tudo)',
      impErr: m => `Não foi possível importar: ${m} (use o formato exportado pelo app — JSON).`, impNoTree: 'JSON sem «tree».',
      rstTitle: 'Restaurar', rstHint: 'Descarta as edições locais deste navegador e volta ao conteúdo do data.js que está no projeto.', rstBtn: 'Restaurar data.js original',
      expModalTitle: 'Exportar data.js', expModalHint: 'Copie (ou baixe) e salve como data.js na pasta do projeto, substituindo o anterior.', download: 'Baixar data.js', copyBtn: 'Copiar',
      nItems: n => `${n} itens`, visible: n => ` · ${n} visíveis com filtros`, unexported: 'edições locais não exportadas', localExported: 'versão local (exportada)',
      bannerText: 'O arquivo data.js mudou desde as suas edições locais neste navegador. Qual versão usar?', useFile: 'Usar data.js (descartar edições locais)', keepLocal: 'Manter minhas edições locais',
      pickTitle: 'Escolha o idioma', pickSub: 'Choose your language'
    },
    en: {
      search: 'Search tool, CVE, technique…   ( / )', tree: 'Tree', table: 'Table', data: 'Data', edit: '✎ Edit',
      dataTip: 'Export / import data', editTip: 'Toggle edit mode', expandAll: 'Expand all', collapseAll: 'Collapse all',
      zoomIn: 'Zoom in', zoomOut: 'Zoom out', zoomReset: 'Reset zoom', phase: 'PTES phase', clear: 'clear filters',
      empty: 'No items match the filters.', filterType: 'Filter: ', noName: 'untitled', copy: ' (copy)',
      thType: 'Type', thName: 'Name', thPath: 'Path', thTags: 'Tags',
      showInTree: 'Show in tree', cveHead: 'CVE / CVSS', vector: 'Vector', affects: 'Affects', status: 'Status',
      phasesHead: 'PTES phases', tagsHead: 'Tags', tagTip: 'Filter by this tag', linksHead: 'Links', verify: '⚠ check link',
      notesHead: 'My notes', items: n => `Items (${n})`, sevCrit: 'Critical', sevHigh: 'High', sevMed: 'Medium', sevLow: 'Low',
      contents: 'Contents (click to filter)', howTo: 'How to use',
      howto: ['Click a circle/name to expand or collapse; the side panel shows details.',
        'Use search (shortcut /) and the type chips to filter; the tree opens itself down to the results.',
        'The “Table” view lists everything in rows — sort by CVSS, type or name.',],
      updated: 'Updated ',
      editItem: 'Edit item', editBadge: 'EDITING', fName: 'Name', fType: 'Type', fTags: 'Tags (comma-separated)', fDesc: 'Description',
      fPhases: 'PTES phases', fLinks: 'Links', fLinksPh: 'Label | https://url | verify   (one per line)', fCvss: 'CVSS (0–10)', fStatus: 'Status',
      fVector: 'CVSS vector', fAffects: 'Affects', fNotes: 'My notes', fNotesPh: 'Your research notes (shown highlighted)',
      addChild: '+ Child', dup: 'Duplicate', moveTo: 'move to…', del: 'Delete', autoSaved: 'Changes are saved automatically in this browser. Use “Data → Export” to write them to data.js.',
      editingIn: 'Editing the text in: English (empty = falls back to Portuguese)', newItem: 'New item',
      delTitle: 'Delete item', delBody: (nm, k) => `Delete “${nm}”${k ? ` and its ${k} sub-items` : ''}? You can restore the original data.js under “Data”, but this deletion cannot be undone.`,
      cancel: 'Cancel', close: 'Close',
      dataTitle: 'Data', expTitle: 'Export', expHint: 'Generates a new data.js with everything you edited. Replace the project’s data.js with it and reload the page.',
      expBtn: 'Export data.js…', impTitle: 'Import', impHint: 'Load an exported data.js/JSON (for example, from another computer).',
      impPh: 'Paste the content of an exported data.js (or just the JSON) here…', impBtn: 'Import (replaces everything)',
      impErr: m => `Could not import: ${m} (use the JSON format exported by the app).`, impNoTree: 'JSON has no “tree”.',
      rstTitle: 'Restore', rstHint: 'Discards this browser’s local edits and goes back to the data.js shipped with the project.', rstBtn: 'Restore original data.js',
      expModalTitle: 'Export data.js', expModalHint: 'Copy (or download) and save it as data.js in the project folder, replacing the old one.', download: 'Download data.js', copyBtn: 'Copy',
      nItems: n => `${n} items`, visible: n => ` · ${n} visible with filters`, unexported: 'local edits not exported', localExported: 'local version (exported)',
      bannerText: 'data.js changed since your local edits in this browser. Which version should be used?', useFile: 'Use data.js (discard local edits)', keepLocal: 'Keep my local edits',
      pickTitle: 'Choose your language', pickSub: 'Escolha o idioma'
    }
  };
  let LANG = 'pt';
  const T = (k, ...a) => { const v = I18N[LANG][k] !== undefined ? I18N[LANG][k] : I18N.pt[k]; return typeof v === 'function' ? v(...a) : v; };
  // texto de um nó no idioma ativo (cai para o português)
  const tr = (n, k) => (LANG === 'en' && n.en && n.en[k]) ? n.en[k] : n[k];
  const typeLabel = t => (LANG === 'en' && DATA.types[t].label_en) || DATA.types[t].label;
  const phaseLabel = k => (LANG === 'en' && DATA.phases_en && DATA.phases_en[k]) || DATA.phases[k] || k;
  const metaText = k => (LANG === 'en' && DATA.meta[k + '_en']) || DATA.meta[k] || '';
    // Créditos (autor e orientador) com links, configurados em meta.credits no data.js
  const credits = both => {
    const cs = DATA.meta.credits;
    if (!cs || !cs.length) return null;
    return h('div', { class: 'credits' }, cs.map(c => h('div', { class: 'credit' },
      h('b', null, c.name), ' ',
      h('span', { class: 'role' }, '· ' + (both ? [c.role, c.role_en].filter(Boolean).join(' / ') : ((LANG === 'en' && c.role_en) || c.role || ''))), ' ',
      (c.links || []).filter(l => safeUrl(l.url)).map(l => h('a', { href: l.url, target: '_blank', rel: 'noopener noreferrer' }, l.label)))));
  };
  const hasPh = () => !!(DATA && DATA.phases);
  const getTxt = (n, k) => LANG === 'en' ? ((n.en && n.en[k]) || '') : (n[k] || '');
  function setTxt(n, k, v) {
    if (LANG === 'en') {
      n.en = n.en || {};
      if (v) n.en[k] = v; else delete n.en[k];
      if (!Object.keys(n.en).length) delete n.en;
    } else n[k] = v;
  }

  const FIELD_ORDER = ['name', 'type', 'desc', 'tags', 'phases', 'links', 'cve', 'notes', 'en', 'children'];
  function clean(n) {
    const o = {};
    for (const k of FIELD_ORDER) {
      let v = n[k];
      if (v == null || v === '') continue;
      if (Array.isArray(v) && !v.length) continue;
      if (k === 'cve' || k === 'en') {
        v = Object.fromEntries(Object.entries(v).filter(([, x]) => x !== '' && x != null));
        if (!Object.keys(v).length) continue;
      }
      if (k === 'links') v = v.map(l => { const q = { label: l.label, url: l.url }; if (l.label_en) q.label_en = l.label_en; if (l.verify) q.verify = true; return q; });
      if (k === 'children') v = v.map(clean);
      o[k] = v;
    }
    return o;
  }

  /* -------------------------------------------------------------- state */
  let DATA, baseHash, uid = 0;
  const byId = new Map();
  const state = {
    sel: null, q: '', types: new Set(), phase: '', tag: '',
    view: 'tree', edit: false, zoom: 1, sort: { key: 'type', dir: 1 },
    usingLocal: false, unexported: false, conflict: null
  };

  function prep(n, parent) {
    if (!n._id) n._id = ++uid;
    n._parent = parent;
    byId.set(n._id, n);
    (n.children || []).forEach(c => prep(c, n));
  }
  function reindex() { byId.clear(); prep(DATA.tree, null); }
  const typeOf = n => n.type || (n.children && n.children.length ? 'cat' : 'concept');
  const hasKids = n => !!(n.children && n.children.length);
  const pathOf = n => { const a = []; for (let p = n; p; p = p._parent) a.unshift(p); return a; };

  function loadData() {
    DATA = clone(BASE);
    baseHash = hash(JSON.stringify(clean(DATA.tree)));
    let stored = null;
    if (EDITABLE) { try { stored = JSON.parse(localStorage.getItem(STORE)); } catch (e) { stored = null; } }
    if (stored && stored.tree) {
      if (stored.baseHash === baseHash) { DATA.tree = stored.tree; state.usingLocal = true; }
      else state.conflict = stored;
    }
    DATA.tree._open = true;
    reindex();
  }
  function save() {
    state.usingLocal = true; state.unexported = true;
    try {
      localStorage.setItem(STORE, JSON.stringify({ baseHash, savedAt: Date.now(), tree: clean(DATA.tree) }));
    } catch (e) { /* sem storage: edições valem só nesta sessão */ }
    renderFooter();
  }

  /* ------------------------------------------------------------ filters */
  const filterActive = () => !!(state.q.trim() || state.types.size || state.phase || state.tag);
  function hay(n) {
    const en = n.en || {};
    return [n.name, n.desc, n.notes, en.name, en.desc, en.notes, (n.tags || []).join(' '),
      (n.links || []).map(l => l.label + ' ' + l.url).join(' '),
      n.cve ? Object.values(n.cve).join(' ') : ''].join('\n').toLowerCase();
  }
  function matchSelf(n) {
    const q = state.q.trim().toLowerCase();
    if (q && !hay(n).includes(q)) return false;
    if (state.types.size && !state.types.has(typeOf(n))) return false;
    if (state.phase && !(n.phases || []).includes(state.phase)) return false;
    if (state.tag && !(n.tags || []).includes(state.tag)) return false;
    return true;
  }
  function mark(n) {
    n._m = matchSelf(n);
    let sub = false;
    for (const c of (n.children || [])) if (mark(c)) sub = true;
    n._s = sub;
    return n._m || sub;
  }
  function visibleKids(n) {
    const c = n.children || [];
    if (!filterActive()) return n._open ? c : [];
    return (n._s || n._open) ? c.filter(x => x._m || x._s) : [];
  }
  const isOpen = n => hasKids(n) && (filterActive() ? (n._s || n._open) : n._open);

  /* ------------------------------------------------------------- layout */
  const mctx = document.createElement('canvas').getContext('2d');
  mctx.font = FONT;
  const ROW = 27, GAP = 44, MAXW = 270, PADX = 24, PADY = 20;
  const shortName = n => { const nm = tr(n, 'name') || ''; return nm.length > 46 ? nm.slice(0, 45) + '…' : nm; };
  let lastRecs = new Map();

  function layout() {
    const recs = []; let leaf = 0;
    (function walk(n, depth) {
      const ks = visibleKids(n);
      const lab = shortName(n);
      const lw = Math.min(mctx.measureText(lab).width + (hasKids(n) ? 6 : 0), MAXW);
      const t = typeOf(n);
      const showCnt = hasKids(n) && !isOpen(n);
      const w = 14 + lw + (showCnt ? 30 : 6) + (t !== 'cat' ? 20 : 0);
      const rec = { n, depth, lw, w, showCnt, t, x: 0, y: 0 };
      recs.push(rec);
      if (!ks.length) { rec.y = leaf * ROW; leaf++; }
      else { const ys = ks.map(c => walk(c, depth + 1).y); rec.y = (ys[0] + ys[ys.length - 1]) / 2; }
      return rec;
    })(DATA.tree, 0);
    const maxD = Math.max(...recs.map(r => r.depth));
    const colW = [];
    for (let d = 0; d <= maxD; d++) colW[d] = Math.max(...recs.filter(r => r.depth === d).map(r => r.w));
    const colX = []; let acc = PADX;
    for (let d = 0; d <= maxD; d++) { colX[d] = acc; acc += colW[d] + GAP; }
    recs.forEach(r => { r.x = colX[r.depth]; r.y += PADY; });
    return { recs, W: acc - GAP + PADX + 10, H: Math.max(leaf, 1) * ROW + PADY * 2 };
  }

  /* --------------------------------------------------------------- tree */
  const svg = $('#svg'), gE = $('#edges'), gN = $('#nodes'), wrap = $('#treewrap');
  const nodeEls = new Map(), edgeEls = new Map();

  function fillNode(g, r) {
    const n = r.n, t = r.t, col = DATA.types[t].color, has = hasKids(n), open = isOpen(n);
    g.setAttribute('class', 'node ' + (t === 'cat' ? 'cat' : '') + (state.sel === n._id ? ' sel' : '') +
      (filterActive() && state.q.trim() && n._m ? ' hit' : ''));
    g.setAttribute('role', 'button'); g.setAttribute('tabindex', '0');
    g.setAttribute('aria-label', tr(n, 'name') + (has ? (open ? ' (−)' : ' (+)') : ''));
    const parts = [];
    parts.push(s('rect', { x: -10, y: -13, width: r.w + 14, height: 26, fill: 'transparent' }));
    const dot = s('circle', { class: 'dot', cx: 0, cy: 0, r: has ? 7 : 5, stroke: col, 'stroke-width': 2.5 });
    dot.setAttribute('fill', has && !open ? 'var(--bg)' : col);
    parts.push(dot);
    const lbl = s('text', { class: 'lbl', x: 14, y: 4 }); lbl.textContent = shortName(n); parts.push(lbl);
    const tt = s('title'); tt.textContent = tr(n, 'name'); parts.push(tt);
    let x = 14 + r.lw + 6;
    if (r.showCnt) { const c = s('text', { class: 'cnt', x, y: 4 }); c.textContent = '+' + n.children.length; parts.push(c); x += 24; }
    if (t !== 'cat') {
      parts.push(s('rect', { x, y: -7, width: 14, height: 14, rx: 4, fill: col }));
      const b = s('text', { class: 'bt', x: x + 7, y: 3 }); b.textContent = DATA.types[t].letter; parts.push(b);
    }
    g.replaceChildren(...parts);
  }

  function renderTree() {
    if (filterActive()) mark(DATA.tree);
    const { recs, W, H } = layout();
    lastRecs = new Map(recs.map(r => [r.n._id, r]));
    const seen = new Set();
    for (const r of recs) {
      const id = r.n._id; seen.add(id);
      let g = nodeEls.get(id);
      if (!g) {
        g = s('g'); g.style.opacity = 0; gN.append(g); nodeEls.set(id, g);
        g.addEventListener('click', () => onNode(id));
        g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onNode(id); } });
        requestAnimationFrame(() => { g.style.opacity = 1; });
      }
      g.style.transform = `translate(${r.x}px,${r.y}px)`;
      fillNode(g, r);
    }
    for (const [id, g] of nodeEls) if (!seen.has(id)) { g.remove(); nodeEls.delete(id); }

    const seenE = new Set();
    for (const r of recs) {
      const p = r.n._parent; if (!p) continue;
      const pr = lastRecs.get(p._id); if (!pr) continue;
      const id = r.n._id; seenE.add(id);
      let e = edgeEls.get(id);
      if (!e) { e = s('path', { class: 'edge' }); gE.append(e); edgeEls.set(id, e); }
      const x1 = pr.x + pr.w + 2, y1 = pr.y, x2 = r.x - 9, y2 = r.y, mx = (x1 + x2) / 2;
      e.setAttribute('d', `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`);
    }
    for (const [id, e] of edgeEls) if (!seenE.has(id)) { e.remove(); edgeEls.delete(id); }

    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.setAttribute('width', Math.round(W * state.zoom));
    svg.setAttribute('height', Math.round(H * state.zoom));
    $('#empty').hidden = !(filterActive() && state.view === 'tree' && recs.length <= 1 && !DATA.tree._m && !DATA.tree._s);
    renderFooter(recs.length);
  }

  function onNode(id) {
    const n = byId.get(id); if (!n) return;
    state.sel = id;
    if (hasKids(n)) n._open = !isOpen(n);
    renderTree(); renderDetail();
    scrollToNode(id);
  }
  function scrollToNode(id) {
    const r = lastRecs.get(id); if (!r) return;
    const z = state.zoom, pad = 40;
    const x = r.x * z, y = r.y * z, right = (r.x + r.w) * z;
    if (x < wrap.scrollLeft + pad) wrap.scrollLeft = Math.max(0, x - pad);
    else if (right > wrap.scrollLeft + wrap.clientWidth - pad) wrap.scrollLeft = Math.min(x - pad, right - wrap.clientWidth + pad);
    if (y < wrap.scrollTop + pad) wrap.scrollTop = Math.max(0, y - pad);
    else if (y > wrap.scrollTop + wrap.clientHeight - pad) wrap.scrollTop = y - wrap.clientHeight + pad * 2;
  }
  function reveal(n) {
    for (let p = n._parent; p; p = p._parent) p._open = true;
    state.sel = n._id; setView('tree');
    requestAnimationFrame(() => scrollToNode(n._id));
  }
  function setAll(open) {
    (function w(n) { if (hasKids(n)) n._open = open; (n.children || []).forEach(w); })(DATA.tree);
    DATA.tree._open = true;
    renderAll();
  }

  /* pan por arraste */
  let drag = null;
  wrap.addEventListener('pointerdown', e => {
    if (e.target.closest('.node') || e.button !== 0) return;
    drag = { x: e.clientX, y: e.clientY, sl: wrap.scrollLeft, st: wrap.scrollTop };
    wrap.classList.add('drag'); wrap.setPointerCapture(e.pointerId);
  });
  wrap.addEventListener('pointermove', e => {
    if (!drag) return;
    wrap.scrollLeft = drag.sl - (e.clientX - drag.x);
    wrap.scrollTop = drag.st - (e.clientY - drag.y);
  });
  const endDrag = () => { drag = null; wrap.classList.remove('drag'); };
  wrap.addEventListener('pointerup', endDrag); wrap.addEventListener('pointercancel', endDrag);

  function setZoom(z) { state.zoom = Math.min(1.8, Math.max(0.5, z)); renderTree(); }

  /* -------------------------------------------------------------- table */
  const sevColor = v => v >= 9 ? '#dc2626' : v >= 7 ? '#ea580c' : v >= 4 ? '#ca8a04' : '#16a34a';
  const sevLabel = v => T(v >= 9 ? 'sevCrit' : v >= 7 ? 'sevHigh' : v >= 4 ? 'sevMed' : 'sevLow');

  function allNodes() { const a = []; (function w(n) { a.push(n); (n.children || []).forEach(w); })(DATA.tree); return a; }

  function renderTable() {
    const box = $('#tablewrap');
    if (filterActive()) mark(DATA.tree);
    const rows = allNodes().filter(n => n !== DATA.tree && matchSelf(n) && (state.types.size || typeOf(n) !== 'cat'));
    const { key, dir } = state.sort;
    const val = n => key === 'cvss' ? (n.cve && n.cve.cvss != null && n.cve.cvss !== '' ? Number(n.cve.cvss) : -1)
      : key === 'type' ? typeLabel(typeOf(n)) : key === 'path' ? pathOf(n).map(x => tr(x, 'name')).join(' ') : (tr(n, 'name') || '').toLowerCase();
    rows.sort((a, b) => { const x = val(a), y = val(b); return (x < y ? -1 : x > y ? 1 : 0) * dir * (key === 'cvss' ? -1 : 1); });
    const th = (k, label) => h('th', { onclick: () => { state.sort = { key: k, dir: state.sort.key === k ? -state.sort.dir : 1 }; renderTable(); } },
      label + (state.sort.key === k ? (state.sort.dir > 0 ? ' ▲' : ' ▼') : ''));
    const t = h('table', { class: 't' },
      h('thead', null, h('tr', null, th('type', T('thType')), th('name', T('thName')), th('cvss', 'CVSS'), th('path', T('thPath')), h('th', null, T('thTags')))),
      h('tbody', null, rows.map(n => {
        const ty = typeOf(n), cv = n.cve && n.cve.cvss != null && n.cve.cvss !== '' ? Number(n.cve.cvss) : null;
        return h('tr', { class: state.sel === n._id ? 'sel' : '' },
          h('td', null, h('span', { class: 'bdg', style: { background: DATA.types[ty].color } }, typeLabel(ty))),
          h('td', { class: 'nm', onclick: () => { state.sel = n._id; renderTable(); renderDetail(); } }, tr(n, 'name')),
          h('td', null, cv != null ? h('span', { class: 'sev', style: { background: sevColor(cv) } }, cv.toFixed(1)) : ''),
          h('td', { class: 'path' }, pathOf(n).slice(1, -1).map(x => tr(x, 'name')).join(' › ')),
          h('td', null, (n.tags || []).join(', ')));
      })));
    box.replaceChildren(t);
    $('#empty').hidden = rows.length > 0 || state.view !== 'table';
    renderFooter(rows.length);
  }

  /* ------------------------------------------------------- detail panel */
  const CMD = /^(grpcurl|nmap|python3|\.\/evans|grpcui|buf curl|rpc |authorization:|x-api-key|x-user-id|message |protoc|ghz|\(?"grpc")/;
  function descNodes(text) {
    const out = []; let buf = [];
    const flush = () => { if (buf.length) { out.push(document.createTextNode(buf.join('\n'))); buf = []; } };
    for (const line of String(text).split('\n')) {
      if (CMD.test(line.trim())) { flush(); out.push(h('code', { class: 'cmd' }, line.trim())); }
      else buf.push(line);
    }
    flush();
    return out;
  }
  const letter = t => h('span', { class: 'L', style: { background: DATA.types[t].color } }, DATA.types[t].letter);

  function renderDetail() {
    const box = $('#detail');
    const n = byId.get(state.sel);
    if (!n) return renderOverview(box);
    if (state.edit) return renderForm(box, n);
    const t = typeOf(n);
    const out = [];
    out.push(h('div', { class: 'crumbs' }, pathOf(n).map((p, i, a) => [
      h('a', { onclick: () => { state.sel = p._id; renderDetail(); renderTree(); } }, tr(p, 'name')), i < a.length - 1 ? ' › ' : null])));
    out.push(h('div', { style: { marginTop: '8px' } }, h('span', { class: 'bdg', style: { background: DATA.types[t].color } }, typeLabel(t))));
    out.push(h('h2', null, tr(n, 'name')));
    if (state.view === 'table') out.push(h('div', { class: 'actions' }, h('button', { class: 'btn small', onclick: () => reveal(n) }, T('showInTree'))));
    if (tr(n, 'desc')) out.push(h('div', { class: 'desc' }, descNodes(tr(n, 'desc'))));
    if (n.cve && Object.keys(n.cve).some(k => n.cve[k] !== '' && n.cve[k] != null)) {
      const c = n.cve, has = c.cvss !== '' && c.cvss != null, v = Number(c.cvss);
      const st = (LANG === 'en' && c.status_en) || c.status, af = (LANG === 'en' && c.affected_en) || c.affected;
      const rows = [];
      if (has) rows.push(h('div', { class: 'score' }, h('span', { class: 'big', style: { background: sevColor(v) } }, v.toFixed(1)), h('b', null, sevLabel(v))));
      if (c.vector) rows.push(h('div', { class: 'k' }, T('vector')), h('div', { class: 'v', style: { fontFamily: 'var(--mono)', fontSize: '12px' } }, c.vector));
      if (af) rows.push(h('div', { class: 'k' }, T('affects')), h('div', { class: 'v' }, af));
      if (st) rows.push(h('div', { class: 'k' }, T('status')), h('div', { class: 'v' }, st));
      out.push(h('h3', null, T('cveHead')), h('div', { class: 'cvebox' }, rows));
    }
    if (hasPh() && n.phases && n.phases.length) out.push(h('h3', null, T('phasesHead')), h('div', { class: 'tags' }, n.phases.map(p => h('span', { class: 'tag ph' }, phaseLabel(p)))));
    if (n.tags && n.tags.length) out.push(h('h3', null, T('tagsHead')), h('div', { class: 'tags' }, n.tags.map(tg => h('span', { class: 'tag', title: T('tagTip'), onclick: () => { state.tag = tg; renderAll(); } }, tg))));
    if (n.links && n.links.length) out.push(h('h3', null, T('linksHead')), h('ul', { class: 'links' }, n.links.map(l => {
      const lab = (LANG === 'en' && l.label_en) || l.label || l.url;
      return h('li', null, safeUrl(l.url) ? h('a', { href: l.url, target: '_blank', rel: 'noopener noreferrer' }, lab) : lab,
        l.verify ? h('span', { class: 'warn' }, T('verify')) : null);
    })));
    if (tr(n, 'notes')) out.push(h('h3', null, T('notesHead')), h('div', { class: 'notes' }, tr(n, 'notes')));
    if (hasKids(n)) out.push(h('h3', null, T('items', n.children.length)), h('ul', { class: 'kids' }, n.children.map(c =>
      h('li', { onclick: () => { n._open = true; if (state.view === 'tree') { state.sel = c._id; renderTree(); renderDetail(); scrollToNode(c._id); } else { state.sel = c._id; renderTable(); renderDetail(); } } },
        letter(typeOf(c)), tr(c, 'name')))));
    box.replaceChildren(...out);
    box.scrollTop = 0;
  }

  function renderOverview(box) {
    const counts = {};
    allNodes().forEach(n => { const t = typeOf(n); counts[t] = (counts[t] || 0) + 1; });
    box.replaceChildren(
      h('h2', null, DATA.meta.title),
      metaText('about') ? h('div', { class: 'about' }, metaText('about')) : null,
      credits(),
      h('div', { class: 'desc' }, tr(DATA.tree, 'desc') || ''),
      h('h3', null, T('contents')),
      h('div', { class: 'stats' }, Object.entries(DATA.types).filter(([k]) => counts[k]).map(([k, v]) =>
        h('span', { class: 'chip' + (state.types.has(k) ? ' on' : ''), onclick: () => toggleType(k) },
          h('span', { class: 'L', style: { background: v.color } }, v.letter), typeLabel(k), h('span', { class: 'n' }, counts[k])))),
      h('h3', null, T('howTo')),
      h('ul', { class: 'howto' }, T('howto').slice(0, EDITABLE ? 5 : 3).map(x => h('li', null, x))),
      h('p', { class: 'crumbs' }, T('updated') + (DATA.meta.updated || '—')));
  }

  /* ---------------------------------------------------------- edit form */
  function parseLinks(txt, prev) {
    return txt.split('\n').map(l => l.trim()).filter(Boolean).map(l => {
      const p = l.split('|').map(x => x.trim());
      let o;
      if (p.length === 1) o = { label: safeUrl(p[0]) ? 'Link' : p[0], url: safeUrl(p[0]) ? p[0] : '' };
      else { o = { label: p[0], url: p[1] }; if (/verific|confirm|check|verify/i.test(p[2] || '')) o.verify = true; }
      const old = (prev || []).find(x => x.url === o.url && x.label_en);
      if (old) o.label_en = old.label_en;
      return o;
    });
  }
  const linksText = n => (n.links || []).map(l => `${l.label} | ${l.url}${l.verify ? ' | verificar' : ''}`).join('\n');

  function renderForm(box, n) {
    const isRoot = n === DATA.tree;
    const touch = () => { save(); renderTree(); if (state.view === 'table') renderTable(); };
    const bind = (el, fn, ev) => { el.addEventListener(ev || 'input', () => { fn(el); touch(); }); return el; };
    const f = {};
    f.name = bind(h('input', { type: 'text', value: getTxt(n, 'name'), placeholder: LANG === 'en' ? n.name : '' }), e => { setTxt(n, 'name', e.value || (LANG === 'en' ? '' : T('noName'))); });
    f.type = bind(h('select', null, Object.entries(DATA.types).map(([k, v]) => h('option', { value: k }, `${v.letter}  ${typeLabel(k)}`))), e => { n.type = e.value; }, 'change');
    f.type.value = typeOf(n);
    f.desc = bind(h('textarea', { rows: 5, placeholder: LANG === 'en' ? (n.desc || '') : '' }), e => { setTxt(n, 'desc', e.value); });
    f.desc.value = getTxt(n, 'desc');
    f.tags = bind(h('input', { type: 'text', value: (n.tags || []).join(', ') }), e => { n.tags = e.value.split(',').map(x => x.trim()).filter(Boolean); });
    let phaseBlock = null;
    if (hasPh()) {
      const phaseBoxes = Object.keys(DATA.phases).map(k => {
        const cb = h('input', { type: 'checkbox' }); cb.checked = (n.phases || []).includes(k);
        cb.addEventListener('change', () => {
          const set = new Set(n.phases || []); cb.checked ? set.add(k) : set.delete(k);
          n.phases = Object.keys(DATA.phases).filter(x => set.has(x)); touch();
        });
        return h('label', null, cb, phaseLabel(k));
      });
      phaseBlock = h('label', null, T('fPhases'), h('div', { class: 'checks' }, phaseBoxes));
    }
    f.links = bind(h('textarea', { class: 'mono', rows: 4, placeholder: T('fLinksPh') }), e => { n.links = parseLinks(e.value, n.links); });
    f.links.value = linksText(n);
    const c = n.cve || {};
    const cveIn = (key, ph, type) => bind(h('input', { type: type || 'text', placeholder: ph, value: c[key] != null ? c[key] : '' }), e => {
      n.cve = n.cve || {}; n.cve[key] = type === 'number' ? (e.value === '' ? '' : Number(e.value)) : e.value;
    });
    f.notes = bind(h('textarea', { rows: 3, placeholder: LANG === 'en' ? (n.notes || T('fNotesPh')) : T('fNotesPh') }), e => { setTxt(n, 'notes', e.value); });
    f.notes.value = getTxt(n, 'notes');

    const sibs = n._parent ? n._parent.children : [];
    const idx = sibs.indexOf(n);
    const bump = d => { const j = idx + d; if (j < 0 || j >= sibs.length) return; [sibs[idx], sibs[j]] = [sibs[j], sibs[idx]]; save(); renderAll(); };

    const desc = new Set(); (function w(x) { desc.add(x); (x.children || []).forEach(w); })(n);
    const moveSel = h('select', null, h('option', { value: '' }, T('moveTo')),
      allNodes().filter(x => !desc.has(x) && x !== n._parent).map(x => h('option', { value: x._id }, pathOf(x).map(p => tr(p, 'name')).join(' › ').slice(0, 90))));
    moveSel.addEventListener('change', () => {
      const dest = byId.get(Number(moveSel.value)); if (!dest) return;
      sibs.splice(idx, 1); (dest.children = dest.children || []).push(n); dest._open = true;
      reindex(); save(); renderAll(); scrollToNode(n._id);
    });

    box.replaceChildren(
      h('div', { class: 'crumbs' }, pathOf(n).map(p => tr(p, 'name')).join(' › ')),
      h('h2', null, T('editItem'), h('span', { class: 'editbadge' }, T('editBadge'))),
      h('p', { class: 'editlang' }, LANG === 'en' ? T('editingIn') : T('editingIn')),
      h('div', { class: 'form' },
        h('label', null, T('fName'), f.name),
        h('div', { class: 'row' }, h('label', null, T('fType'), f.type), h('label', null, T('fTags'), f.tags)),
        h('label', null, T('fDesc'), f.desc),
        phaseBlock,
        h('label', null, T('fLinks'), f.links),
        h('details', { open: !!(n.cve && Object.keys(n.cve).length) || typeOf(n) === 'cve' || typeOf(n) === 'finding' },
          h('summary', null, T('cveHead')),
          h('div', { class: 'form', style: { marginTop: '8px' } },
            h('div', { class: 'row' }, h('label', null, T('fCvss'), cveIn('cvss', '9.8', 'number')), h('label', null, T('fStatus'), cveIn('status', ''))),
            h('label', null, T('fVector'), cveIn('vector', 'CVSS:3.1/AV:N/…')),
            h('label', null, T('fAffects'), cveIn('affected', '')))),
        h('label', null, T('fNotes'), f.notes)),
      h('div', { class: 'actions' },
        h('button', { class: 'btn primary small', onclick: () => addChild(n) }, T('addChild')),
        h('button', { class: 'btn small', onclick: () => dup(n), disabled: isRoot }, T('dup')),
        h('button', { class: 'btn small', onclick: () => bump(-1), disabled: isRoot || idx <= 0 }, '↑'),
        h('button', { class: 'btn small', onclick: () => bump(1), disabled: isRoot || idx >= sibs.length - 1 }, '↓'),
        isRoot ? null : moveSel,
        isRoot ? null : h('button', { class: 'btn danger small', onclick: () => del(n) }, T('del'))),
      h('p', { class: 'crumbs' }, T('autoSaved')));
  }

  function addChild(p) {
    const kind = p.children && p.children.length ? typeOf(p.children[0]) : 'concept';
    const n = { name: I18N.pt.newItem, en: { name: I18N.en.newItem }, type: kind === 'cat' ? 'concept' : kind };
    (p.children = p.children || []).push(n); p._open = true;
    reindex(); save(); state.sel = n._id; renderAll(); scrollToNode(n._id);
    const inp = $('#detail input[type=text]'); if (inp) { inp.focus(); inp.select(); }
  }
  function dup(n) {
    const c = clean(n); c.name += I18N.pt.copy; if (c.en && c.en.name) c.en.name += I18N.en.copy;
    const sibs = n._parent.children; sibs.splice(sibs.indexOf(n) + 1, 0, c);
    reindex(); save(); state.sel = c._id; renderAll();
  }
  function del(n) {
    const total = (function cnt(x) { return 1 + (x.children || []).reduce((a, c) => a + cnt(c), 0); })(n);
    openModal({
      title: T('delTitle'),
      body: [h('p', null, T('delBody', tr(n, 'name'), total - 1))],
      actions: [{ label: T('cancel') }, { label: T('del'), cls: 'danger', fn: () => {
        const p = n._parent; p.children.splice(p.children.indexOf(n), 1);
        reindex(); save(); state.sel = p._id; renderAll();
      } }]
    });
  }

  /* -------------------------------------------------------------- modal */
  function openModal({ title, body, actions }) {
    const root = $('#modal-root');
    const close = () => { root.replaceChildren(); document.removeEventListener('keydown', onKey); };
    const onKey = e => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', onKey);
    const foot = (actions || [{ label: T('close') }]).map(a => h('button', {
      class: 'btn ' + (a.cls || (a === actions[actions.length - 1] ? 'primary' : '')),
      onclick: () => { if (a.fn && a.fn() === false) return; if (!a.keep) close(); }
    }, a.label));
    root.replaceChildren(h('div', { class: 'overlay', onclick: e => { if (e.target.classList.contains('overlay')) close(); } },
      h('div', { class: 'modal', role: 'dialog', 'aria-modal': 'true' },
        h('header', null, title, h('button', { class: 'btn small', onclick: close, 'aria-label': T('close') }, '✕')),
        h('div', { class: 'body' }, body), h('div', { class: 'foot' }, foot))));
    return close;
  }

  /* ------------------------------------------------- export / import UI */
  function exportText() {
    const out = { meta: Object.assign({}, DATA.meta, { updated: new Date().toISOString().slice(0, 10) }), types: DATA.types };
    if (DATA.phases) { out.phases = DATA.phases; if (DATA.phases_en) out.phases_en = DATA.phases_en; }
    out.tree = clean(DATA.tree);
    return '/* gRPC Security Framework — dados exportados pelo app (PT/EN). Edite à mão ou use o modo Editar. */\nwindow.GRPC_MAP = ' + JSON.stringify(out, null, 2) + ';\n';
  }
  function copyText(txt, ta) {
    const fallback = () => { ta.select(); try { document.execCommand('copy'); } catch (e) { /* ignore */ } };
    try { navigator.clipboard.writeText(txt).catch(fallback); } catch (e) { fallback(); }
  }
  function download(name, txt) {
    try {
      const a = h('a', { href: URL.createObjectURL(new Blob([txt], { type: 'text/javascript' })), download: name });
      document.body.append(a); a.click(); a.remove();
    } catch (e) { /* bloqueado em alguns visualizadores: use Copiar */ }
  }

  function openData() {
    const exp = h('button', { class: 'btn primary', onclick: () => { state.unexported = false; renderFooter(); showExport(); } }, T('expBtn'));
    const impIn = h('textarea', { placeholder: T('impPh'), style: { minHeight: '120px' } });
    const err = h('div', { class: 'err' });
    const file = h('input', { type: 'file', accept: '.js,.json,.txt' });
    file.addEventListener('change', () => { const f = file.files[0]; if (f) f.text().then(t => { impIn.value = t; }); });
    const imp = h('button', { class: 'btn', onclick: () => {
      try {
        const src = impIn.value.trim().replace(/^\/\*[\s\S]*?\*\/\s*/, '').replace(/^window\.GRPC_MAP\s*=\s*/, '').replace(/;\s*$/, '');
        const obj = JSON.parse(src);
        if (!obj.tree || !obj.tree.name) throw new Error(T('impNoTree'));
        DATA.tree = obj.tree; if (obj.types) DATA.types = obj.types; if (obj.meta) DATA.meta = obj.meta;
        if ('phases' in obj) { DATA.phases = obj.phases; DATA.phases_en = obj.phases_en; }
        DATA.tree._open = true; reindex(); state.sel = null; save(); renderAll(); closeFn();
      } catch (e) { err.textContent = T('impErr', e.message); }
    } }, T('impBtn'));
    const reset = h('button', { class: 'btn danger', onclick: () => { closeFn(); restoreBase(); } }, T('rstBtn'));
    const closeFn = openModal({
      title: T('dataTitle'), actions: [{ label: T('close') }],
      body: [
        h('div', { class: 'sect' }, h('b', null, T('expTitle')), h('p', { class: 'hint' }, T('expHint')), exp),
        h('div', { class: 'sect' }, h('b', null, T('impTitle')), h('p', { class: 'hint' }, T('impHint')), file, impIn, err, imp),
        h('div', { class: 'sect' }, h('b', null, T('rstTitle')), h('p', { class: 'hint' }, T('rstHint')), reset)
      ]
    });
  }
  function showExport() {
    const txt = exportText();
    const ta = h('textarea', { readonly: true }); ta.value = txt;
    openModal({
      title: T('expModalTitle'),
      body: [h('p', { class: 'hint' }, T('expModalHint')), ta],
      actions: [{ label: T('close') }, { label: T('download'), keep: true, fn: () => { download('data.js', txt); return false; } },
        { label: T('copyBtn'), keep: true, cls: 'primary', fn: () => { copyText(txt, ta); return false; } }]
    });
    ta.focus(); ta.select();
  }
  function restoreBase() {
    try { localStorage.removeItem(STORE); } catch (e) { /* ignore */ }
    state.usingLocal = false; state.unexported = false; state.sel = null; state.conflict = null;
    DATA = clone(BASE); DATA.tree._open = true; byId.clear(); reindex();
    renderAll();
  }

  /* ------------------------------------------------------ chrome / misc */
  function renderChips() {
    const counts = {}; allNodes().forEach(n => { const t = typeOf(n); counts[t] = (counts[t] || 0) + 1; });
    $('#typechips').replaceChildren(...Object.entries(DATA.types).filter(([k]) => counts[k] || state.types.has(k)).map(([k, v]) =>
      h('button', { class: 'chip' + (state.types.has(k) ? ' on' : ''), title: T('filterType') + typeLabel(k), onclick: () => toggleType(k) },
        h('span', { class: 'L', style: { background: v.color } }, v.letter), typeLabel(k), h('span', { class: 'n' }, counts[k]))));
    $('#phasewrap').hidden = !hasPh();
    if (hasPh()) {
      const sel = $('#phase');
      sel.replaceChildren(h('option', { value: '' }, LANG === 'en' ? 'all' : 'todas'), ...Object.keys(DATA.phases).map(k => h('option', { value: k }, phaseLabel(k))));
      sel.value = state.phase;
    }
  }
  function toggleType(k) { state.types.has(k) ? state.types.delete(k) : state.types.add(k); renderAll(); }
  function renderFilterPills() {
    const pills = [];
    if (state.tag) pills.push(h('span', { class: 'pill' }, '#' + state.tag));
    $('#activefilters').replaceChildren(...pills);
    $('#btn-clear').hidden = !filterActive();
  }
  function renderFooter(n) {
    const total = allNodes().length;
    if (typeof n === 'number') renderFooter.n = n;
    $('#status').textContent = T('nItems', total) + (filterActive() ? T('visible', renderFooter.n != null ? renderFooter.n : '') : '');
    $('#localstate').replaceChildren(
      state.usingLocal ? h('span', null, h('span', { class: 'dot' }, state.unexported ? '● ' : '○ '), state.unexported ? T('unexported') : T('localExported')) : '');
  }
  function renderBanner() {
    const b = $('#banner');
    if (!state.conflict) { b.hidden = true; return; }
    b.hidden = false;
    b.replaceChildren(h('span', null, T('bannerText')),
      h('button', { class: 'btn small primary', onclick: () => { state.conflict = null; restoreBase(); } }, T('useFile')),
      h('button', { class: 'btn small', onclick: () => {
        DATA.tree = state.conflict.tree; DATA.tree._open = true; state.usingLocal = true; state.conflict = null; byId.clear(); reindex(); save(); renderAll();
      } }, T('keepLocal')));
  }
  function setView(v) {
    state.view = v;
    $('#v-tree').classList.toggle('on', v === 'tree'); $('#v-table').classList.toggle('on', v === 'table');
    $('#treewrap').hidden = v !== 'tree'; $('#tablewrap').hidden = v !== 'table'; $('#zoom').hidden = v !== 'tree';
    $('#btn-expand').hidden = $('#btn-collapse').hidden = v !== 'tree';
    renderAll();
  }
  function applyStatic() {
    document.querySelectorAll('[data-i18n]').forEach(e => { e.textContent = T(e.dataset.i18n); });
    document.querySelectorAll('[data-i18n-ph]').forEach(e => { e.placeholder = T(e.dataset.i18nPh); });
    document.querySelectorAll('[data-i18n-title]').forEach(e => { e.title = T(e.dataset.i18nTitle); e.setAttribute('aria-label', T(e.dataset.i18nTitle)); });
    $('#subtitle').textContent = metaText('subtitle');
    $('#title').textContent = DATA.meta.title; document.title = DATA.meta.title;
    $('#l-pt').classList.toggle('on', LANG === 'pt'); $('#l-en').classList.toggle('on', LANG === 'en');
    document.documentElement.lang = LANG === 'en' ? 'en' : 'pt-BR';
  }
  function setLang(l, persist) {
    LANG = l === 'en' ? 'en' : 'pt';
    if (persist !== false) { try { localStorage.setItem(LANG_KEY, LANG); } catch (e) { /* ignore */ } try { location.hash = LANG; } catch (e) { /* ignore */ } }
    applyStatic(); renderAll();
  }
  function renderAll() {
    renderBanner(); renderChips(); renderFilterPills();
    if (state.view === 'tree') renderTree(); else renderTable();
    renderDetail(); renderFooter();
  }
  function showLangPicker() {
    const choose = l => { $('#modal-root').replaceChildren(); setLang(l); };
    $('#modal-root').replaceChildren(h('div', { class: 'langpick' },
      h('div', { class: 'card' },
        h('div', { class: 'logo', 'aria-hidden': 'true' }, '◈'),
        h('h2', null, DATA.meta.title),
        DATA.meta.about ? h('p', { class: 'about' }, DATA.meta.about) : null,
        DATA.meta.about_en ? h('p', { class: 'about' }, DATA.meta.about_en) : null,
        credits(true),
        h('p', null, 'Escolha o idioma · Choose your language'),
        h('div', { class: 'opts' },
          h('button', { onclick: () => choose('pt') }, 'Português', h('small', null, 'Conteúdo em português')),
          h('button', { onclick: () => choose('en') }, 'English', h('small', null, 'Content in English'))))));
  }

  /* ----------------------------------------------------------- bootstrap */
  loadData();
  let stored = null; try { stored = localStorage.getItem(LANG_KEY); } catch (e) { stored = null; }
  const fromHash = (location.hash || '').replace('#', '');
  const initial = (fromHash === 'en' || fromHash === 'pt') ? fromHash : (stored === 'en' || stored === 'pt') ? stored : null;
  LANG = initial || ((navigator.language || '').toLowerCase().startsWith('pt') ? 'pt' : 'en');

  let qt;
  $('#q').addEventListener('input', e => { clearTimeout(qt); qt = setTimeout(() => { state.q = e.target.value; renderAll(); }, 120); });
  $('#phase').addEventListener('change', e => { state.phase = e.target.value; renderAll(); });
  $('#btn-clear').addEventListener('click', () => { state.q = ''; state.types.clear(); state.phase = ''; state.tag = ''; $('#q').value = ''; renderAll(); });
  $('#v-tree').addEventListener('click', () => setView('tree'));
  $('#v-table').addEventListener('click', () => setView('table'));
  $('#btn-expand').addEventListener('click', () => setAll(true));
  $('#btn-collapse').addEventListener('click', () => { setAll(false); wrap.scrollTo(0, 0); });
  $('#btn-data').addEventListener('click', openData);
  $('#btn-edit').addEventListener('click', e => { state.edit = !state.edit; e.currentTarget.classList.toggle('on', state.edit); renderDetail(); });
  $('#z-in').addEventListener('click', () => setZoom(state.zoom + 0.15));
  $('#z-out').addEventListener('click', () => setZoom(state.zoom - 0.15));
  $('#z-reset').addEventListener('click', () => setZoom(1));
  $('#l-pt').addEventListener('click', () => setLang('pt'));
  $('#l-en').addEventListener('click', () => setLang('en'));
  window.addEventListener('hashchange', () => { const x = location.hash.replace('#', ''); if ((x === 'en' || x === 'pt') && x !== LANG) setLang(x, false); });
  document.addEventListener('keydown', e => {
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);
    if (e.key === '/' && !typing) { e.preventDefault(); $('#q').focus(); }
    else if (e.key === 'Escape' && document.activeElement === $('#q')) { $('#q').value = ''; state.q = ''; $('#q').blur(); renderAll(); }
  });

  if (!EDITABLE) { $('#btn-edit').hidden = true; $('#btn-data').hidden = true; $('#localstate').hidden = true; }
  applyStatic();
  setView('tree');
  if (!initial) showLangPicker();
})();
