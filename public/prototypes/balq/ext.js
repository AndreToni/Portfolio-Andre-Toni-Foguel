/* ─────────────────────────────────────────────────────────────
   Balq · telas adicionais do protótipo
   Moldes (lista, criação com múltiplos SKUs, gestão em tempo real),
   Ordens de produção (lista, criação com calculadora e observação,
   linha do tempo), paradas inteiras e quebradas, solicitação de
   ajuda, relatórios (OEE e qualidade, manutenção, planejamento,
   matéria-prima) e administrativo (customização de embalagem).
   Carregado antes do script principal: só declara funções e dados.
   ───────────────────────────────────────────────────────────── */

/* Estado próprio destas telas */
var X = {
  f: {},              // valores dos formulários (chave → valor)
  errors: {},
  ms: null,           // multi-select aberto
  modal: null,
  drawer: false,
  back: 'producao',
  moldId: 'MOLD123',
  opId: 351,
  opTab: 'todos',
  opOrder: 'recente',
  opsFilter: 'todas',
  newOp: null,
  moldExpanded: {},
  moldsChart: 'cap',
  moldsClose: 'cav',
  moldsHist: 'abertura',
  moldCavFilter: [],
  stopsFilter: 'todas',
  stopsOpen: { P2: true },
  edit: null,
  oee: { tab: 'oee', period: 'mes', by: 'maquinas' },
  acc: { 1: true },
  plan: { tab: 'transicoes', by: 'maquina' },
  mp: { step: 0, tab: 'maquina', open: { INJ35: true }, hover: null },
  pack: [
    { t: 'Campo de embalagem', name: 'Embalagem', fixed: true, show: true, req: true },
    { t: 'Campo de embalagem primária', name: 'Embalagem primária', show: true, req: false },
    { t: 'Campo de embalagem secundária', name: 'Embalagem secundária', show: true, req: false },
  ],
  calcDone: '', calcPending: '',
  live: { timer: null, tick: 0 },
  seq: 380,
}

/* ─── Dados fictícios ─── */
var SKU_SHORT = {
  A: 'Tampa 12SK Valvoline vermelha', B: 'Tampa 28mm PCO azul', C: 'Frasco 500ml PEAD branco',
  D: 'Galão 5L PP natural', E: 'Batoque 18mm preto', F: 'Tampa flip-top 24mm verde',
}
var rangeN = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i)
var MOLDS = [
  { id: 'MOLD123', name: 'Tampa 12SK', cav: 30, active: 27, subs: [{ cav: rangeN(1, 15), sku: 'A' }, { cav: rangeN(16, 30), sku: 'B' }], cycles: 1032123, since: 12232, revs: 14, hist: 5.3, opt: 4.5, maint: false },
  { id: 'MOLD118', name: 'Tampa 28mm PCO', cav: 16, active: 12, subs: [{ cav: rangeN(1, 16), sku: 'B' }], cycles: 684210, since: 8410, revs: 9, hist: 6.1, opt: 5.6, maint: false },
  { id: 'MOLD131', name: 'Batoque 18mm', cav: 8, active: 8, subs: [{ cav: rangeN(1, 8), sku: 'E' }], cycles: 221904, since: 3120, revs: 4, hist: 7.2, opt: 6.5, maint: false },
  { id: 'MOLD140', name: 'Frasco 500ml', cav: 4, active: 4, subs: [{ cav: rangeN(1, 4), sku: 'C' }], cycles: 412877, since: 9020, revs: 7, hist: 12.4, opt: 11, maint: false },
  { id: 'MOLD150', name: 'Tampa flip-top 24mm', cav: 24, active: 20, subs: [{ cav: rangeN(1, 12), sku: 'F' }, { cav: rangeN(13, 24), sku: 'A' }], cycles: 158333, since: 2480, revs: 3, hist: 6.8, opt: 6, maint: false },
  { id: 'MOLD160', name: 'Galão 5L', cav: 2, active: 2, subs: [{ cav: [1, 2], sku: 'D' }], cycles: 96402, since: 1510, revs: 2, hist: 31.5, opt: 28, maint: false },
]
var MACH_IDS = ['INJ35', 'INJ42', 'INJ51', 'INJ67']
var MACH_DISP = { INJ35: 0.72, INJ42: 0.5, INJ51: 0.61, INJ67: 0.55 }
var OBS = { 371: 'Esta máquina, por estar com problema em algumas cavidades, acabamos optando por criar essa OP apenas com 5 das 8 cavidades.' }
var EXTRA_EVENTS = {}
var DONE_OPS = [
  { no: 289, sku: 'A', mold: 'MOLD123', machine: 'INJ35', start: '20/12/2024 - 09:22', end: '24/12/2024 - 09:22', pieces: '1.000.000' },
  { no: 301, sku: 'C', mold: 'MOLD140', machine: 'INJ42', start: '02/01/2025 - 07:00', end: '05/01/2025 - 18:40', pieces: '240.000' },
]
var STOP_CATS = {
  'LM-Limpeza máquina': ['LM-Limpeza máquina', 'LM-Limpeza do molde'],
  'SE-Setup': ['SE-Troca de molde', 'SE-Ajuste de processo'],
  'MP-Matéria-prima': ['MP-Falta de matéria-prima', 'MP-Material úmido'],
  'MA-Manutenção': ['MA-Rosca avariada', 'MA-Aguardando aquecimento da máquina'],
  'EN-Engenharia': ['EN-Aguard. aprov. da engenharia'],
}
var STOPS = [
  { id: 'P1', m: 'INJ51', start: 13 * 60, total: 155, date: '14/11/2023', parts: [] },
  { id: 'P2', m: 'INJ35', start: 8 * 60 + 57, total: 155, date: '14/11/2023', parts: [
    { min: 75, cat: 'SE-Setup', mot: 'SE-Troca de molde', desc: '' },
    { min: 50, cat: 'LM-Limpeza máquina', mot: 'LM-Limpeza do molde', desc: '' }] },
  { id: 'P3', m: 'INJ67', start: 6 * 60 + 40, total: 64, date: '14/11/2023', parts: [{ min: 64, cat: 'MA-Manutenção', mot: 'MA-Rosca avariada', desc: '' }] },
  { id: 'P4', m: 'INJ42', start: 10 * 60 + 5, total: 23, date: '14/11/2023', parts: [] },
  { id: 'P5', m: 'INJ35', start: 0 * 60 + 17, total: 42, date: '14/11/2023', parts: [{ min: 42, cat: 'MP-Matéria-prima', mot: 'MP-Falta de matéria-prima', desc: '' }] },
]
var HIST = [
  '06/09/2024 19:51:34 - Jorge Amado', '06/09/2024 18:02:10 - Jorge Amado', '06/09/2024 15:47:22 - Bruno Dourado',
  '05/09/2024 22:13:05 - Alencar Aliviano', '05/09/2024 09:30:41 - Jorge Amado',
]
var HELPS = {
  INJ67: [
    { id: 1, user: 'Jorge Amado', date: '21/01/2025', motivo: 'Peça danificada', obs: 'Rebarba nas peças da cavidade 3 desde o início do turno.', status: 'aberta' },
    { id: 2, user: 'Bruno Dourado', date: '21/01/2025', motivo: 'Ajuste de processo', obs: 'Ciclo oscilando entre 31 e 36 segundos.', status: 'aberta' },
  ],
  INJ35: [{ id: 3, user: 'Jorge Amado', date: '20/01/2025', motivo: 'Falta de matéria-prima', obs: 'Silo da resina PP abaixo de 10%.', status: 'finalizada' }],
}
var HELP_REASONS = ['Peça danificada', 'Ajuste de processo', 'Falta de matéria-prima', 'Troca de molde', 'Segurança']

/* ─── Utilitários ─── */
var esc = (v) => String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
var F = (k, d = '') => (X.f[k] === undefined ? d : X.f[k])
var arr = (k) => (Array.isArray(X.f[k]) ? X.f[k] : [])
var nf = (n) => Math.round(n).toLocaleString('pt-BR')
var hm = (min) => { const h = Math.floor(min / 60), m = Math.round(min % 60); return h ? `${h}h${m ? String(m).padStart(2, '0') : ''}` : `${m}min` }
var clock = (min) => { const t = ((Math.round(min) % 1440) + 1440) % 1440; return `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}` }
var I = (id, cls) => icon(id, cls || 'i i--sm')
var sep = () => `<span class="sep">${I('chev-r', 'i i--xs')}</span>`
var crumbs = (items) => `<nav class="Crumbs" aria-label="Caminho"><a data-xgo="producao" aria-label="Início">${I('home')}</a>${items.map(([l, v]) =>
  sep() + (v ? `<a data-xgo="${v}">${l}</a>` : `<span class="cur">${l}</span>`)).join('')}</nav>`
var head = (title, sub, actions = '') => `<div class="PageHead ${actions ? 'PageHead--row' : ''}"><div><h1 class="PageTitle">${title}</h1><p class="PageSub">${sub}</p></div>${actions ? `<div class="PageHead__Actions">${actions}</div>` : ''}</div>`
var moldById = (id) => MOLDS.find((m) => m.id === id)
var skuLabel = (k) => `SKU ${k} · ${SKU_SHORT[k]}`
var cavText = (list) => {
  const s = [...list].sort((a, b) => a - b), out = []
  for (let i = 0; i < s.length; i++) { let j = i; while (j + 1 < s.length && s[j + 1] === s[j] + 1) j++; out.push(j > i ? `${s[i]}–${s[j]}` : `${s[i]}`); i = j }
  return out.join(', ')
}
var toggle = (key, title, sub, on) => `<button type="button" class="Toggle ${on ? 'is-on' : ''}" data-xtoggle="${key}" role="switch" aria-checked="${!!on}"><span class="Toggle__Track"></span><span><b>${title}</b>${sub ? `<small>${sub}</small>` : ''}</span></button>`
var segBtns = (key, opts, cur) => `<div class="SegBtns" role="tablist">${opts.map(([v, l]) => `<button class="${cur === v ? 'is-on' : ''}" data-xset="${key}" data-v="${v}" role="tab" aria-selected="${cur === v}">${l}</button>`).join('')}</div>`
var tabs = (key, opts, cur, cls = '') => `<div class="Tabs ${cls}" role="tablist">${opts.map(([v, l]) => `<button class="Tab ${cur === v ? 'is-active' : ''}" data-xset="${key}" data-v="${v}" role="tab" aria-selected="${cur === v}">${l}</button>`).join('')}</div>`
var pager = () => `<div class="Pager"><div class="Pager__In"><button>${I('arrow-l')} Anterior</button><button class="is-on">1</button><button>2</button><button>3</button><button>…</button><button>8</button><button>9</button><button>10</button><button>Próximo ${I('arrow-r')}</button></div></div>`
var fld = (key, label, input, { opt, err, help, cls = '' } = {}) => `<div class="Fld ${cls} ${X.errors[key] ? 'is-error' : ''}"><div class="Fld__Label"><span>${label}</span>${opt ? '<small>Opcional</small>' : ''}</div>${input}${X.errors[key] ? `<p class="Fld__Err">${X.errors[key]}</p>` : help ? `<p class="Fld__Help">${help}</p>` : ''}</div>`
var txt = (key, ph, type = 'text', extra = '') => `<input type="${type}" data-xf="${key}" placeholder="${ph}" value="${esc(F(key))}" ${extra} />`
var area = (key, ph) => `<textarea data-xf="${key}" placeholder="${ph}">${esc(F(key))}</textarea>`

/* Multi-select (produtos, moldes, máquinas, cavidades) */
function ms(key, options, ph, { single = false, grid = false, chips = true } = {}) {
  const val = key.includes('.sub.') ? subRef(key) : arr(key), open = X.ms === key
  const labels = val.map((v) => (options.find((o) => String(o.v) === String(v)) || { l: v }).l)
  const shown = grid ? (val.length ? `<span>${cavText(val)}</span>` : '') : labels.map((l) => chips && !single ? `<span class="Ms__Chip">${esc(l)}</span>` : `<span>${esc(l)}</span>`).join('')
  return `<div class="Ms">
    <button type="button" class="Ms__Btn ${open ? 'is-open' : ''}" data-xms="${key}" aria-expanded="${open}"><span class="Ms__Val">${shown || `<span class="Ms__Ph">${ph}</span>`}</span>${I(open ? 'chev-u' : 'chev-d', 'i')}</button>
    ${open ? `<div class="Ms__Menu ${grid ? 'Ms__Menu--grid' : ''}" role="listbox">${options.map((o) => {
      const on = val.map(String).includes(String(o.v))
      return grid
        ? `<button type="button" class="Ms__Cell ${on ? 'is-on' : ''}" data-xopt="${key}" data-v="${o.v}" ${o.disabled ? 'disabled title="Cavidade já usada em outra subdivisão"' : ''}>${o.l}</button>`
        : `<button type="button" class="Ms__Opt ${on ? 'is-on' : ''}" data-xopt="${key}" data-v="${o.v}" data-single="${single ? 1 : ''}" ${o.disabled ? 'disabled' : ''}>${single ? `<span class="Radio"></span>` : check}${esc(o.l)}${o.hint ? `<small>${o.hint}</small>` : ''}</button>`
    }).join('')}</div>` : ''}
  </div>`
}
var skuOptions = () => Object.keys(SKU_SHORT).map((k) => ({ v: k, l: skuLabel(k) }))

/* ─── Navegação ─── */
var NAV = [
  ['producao', 'grid', 'Produção'], ['ops', 'doc', 'Ordens de produção'], ['paradas', 'timer', 'Paradas de máquinas'],
  ['moldes', 'mold', 'Gestão do molde'], ['ajudaNav', 'hand', 'Solicitações de ajuda'], ['relatorios', 'pie', 'Relatórios'], ['admin', 'gear', 'Administrativo'],
]
var SECTION = { maquina: 'producao', opNew: 'ops', opDetail: 'ops', paradaEdit: 'paradas', molde: 'moldes', moldeNew: 'moldes', embalagem: 'admin', oee: 'relatorios', manutencao: 'relatorios', planejamento: 'relatorios', materia: 'relatorios' }
function navSection() { return STATE.view === 'maquina' && STATE.tab === 'ajuda' ? 'ajudaNav' : (SECTION[STATE.view] || STATE.view) }
function renderSide() {
  const cur = navSection()
  $('#side').innerHTML = `<button class="Side__Btn Side__Search" data-tip="Buscar" aria-label="Buscar" data-toast="A busca fica fora deste protótipo">${I('search', 'i')}</button>
    <button class="Side__Btn" data-tip="Início" aria-label="Início" data-xgo="producao">${I('home', 'i')}</button>
    ${NAV.map(([v, ic, l]) => `<button class="Side__Btn ${cur === v ? 'is-active' : ''}" data-tip="${l}" aria-label="${l}" data-xgo="${v}">${I(ic, 'i')}</button>`).join('')}
    <span class="Side__Spacer"></span>
    <button class="Side__Btn" data-tip="Ajuda" aria-label="Ajuda" data-toast="A central de ajuda fica fora deste protótipo">${I('help', 'i')}</button>
    <span class="Avatar" aria-label="Rodrigo Galvez">RG</span>`
}
function renderDrawer() {
  const cur = navSection()
  $('#drawer-root').innerHTML = X.drawer ? `<div class="Drawer" data-xdrawer-bg><nav class="Drawer__Panel" aria-label="Menu">
    <p class="Drawer__Title">Balq</p>
    ${NAV.map(([v, ic, l]) => `<button class="Drawer__Item ${cur === v ? 'is-active' : ''}" data-xgo="${v}">${I(ic, 'i')}${l}</button>`).join('')}
  </nav></div>` : ''
}
function xgo(view, id) {
  X.ms = null; X.errors = {}; X.drawer = false
  if (view === 'ajudaNav') { STATE.machineId = 'INJ67'; STATE.tab = 'ajuda'; STATE.view = 'maquina'; return finishNav() }
  if (view === 'maquina') { STATE.machineId = id || STATE.machineId; STATE.tab = 'ops'; STATE.seg = 'active' }
  if (view === 'molde' && id) X.moldId = id
  if (view === 'opDetail' && id) { X.opId = +id; X.opTab = 'todos' }
  if (view === 'moldeNew') startMoldForm(id)
  if (view === 'opNew') startOpForm()
  if (view === 'paradaEdit') startStopEdit(id)
  if (view === 'oee' && id) X.oee.tab = id
  STATE.view = view
  finishNav()
}
function finishNav() { STATE.dropdown = null; render(); window.scrollTo(0, 0); $('#view').focus({ preventScroll: true }) }

/* ─── Ordens de produção ─── */
function allOps() {
  const out = []
  STATE.machines.forEach((m) => {
    ;[['active', 'Ativa', 'ok'], ['paused', 'Pausada', 'warn'], ['planned', 'Planejada', 'gray']].forEach(([k, l, c]) =>
      m[k].forEach((o) => out.push({ ...o, machine: m.id, st: l, stc: c })))
  })
  DONE_OPS.forEach((o) => out.push({ ...o, sku: SKUS[o.sku], cav: moldById(o.mold).active + '/' + moldById(o.mold).cav, st: 'Finalizada', stc: 'blue', calc: 100, conf: 100 }))
  return out.sort((a, b) => a.no - b.no)
}
function renderOps() {
  const map = { todas: null, Ativa: 'Ativa', Pausada: 'Pausada', Planejada: 'Planejada', Finalizada: 'Finalizada' }
  const list = allOps().filter((o) => !map[X.opsFilter] || o.st === map[X.opsFilter])
  return `${crumbs([['Ordens de produção']])}
  ${head('Ordens de produção', 'Visualize, crie e acompanhe as ordens de produção', `<button class="Btn Btn--primary" data-xgo="opNew">${I('plus', 'i')}Criar ordem de produção</button>`)}
  <div class="Bar2">${segBtns('opsFilter', [['todas', 'Todas'], ['Ativa', 'Ativas'], ['Pausada', 'Pausadas'], ['Planejada', 'Planejadas'], ['Finalizada', 'Finalizadas']], X.opsFilter)}</div>
  <div class="Card"><div class="Card__Head">Ordens de produção <span class="Count">${list.length}</span></div><div class="Scroll"><table class="Tbl">
    <thead><tr><th>OP</th><th>Produto</th><th>Máquina</th><th>Molde</th><th>Status</th><th>Início</th><th></th></tr></thead>
    <tbody>${list.map((o) => `<tr ${X.newOp === o.no ? 'style="background:var(--brand-soft)"' : ''}>
      <td class="strong">OP${o.no}${OBS[o.no] ? ` <span title="Tem observação">${I('chat', 'i i--xs')}</span>` : ''}</td>
      <td style="max-width:280px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(o.sku)}</td>
      <td>${o.machine}</td><td><a class="Link" data-xgo="molde" data-xid="${o.mold}">${o.mold}</a></td>
      <td><span class="St St--${o.stc}">${o.st}</span></td><td>${o.start || '—'}</td>
      <td><button class="Btn Btn--xs" data-xgo="opDetail" data-xid="${o.no}">Ver detalhes</button></td></tr>`).join('')}</tbody></table></div></div>`
}

function startOpForm() {
  Object.keys(X.f).filter((k) => k.startsWith('o.')).forEach((k) => delete X.f[k])
  X.f['o.subs'] = [{ cav: [], sku: [] }, { cav: [], sku: [] }]
  X.calcDone = ''; X.calcPending = ''
}
function opCavTotal() {
  const mold = moldById(arr('o.moldes')[0])
  if (!mold) return 0
  if (F('o.multi', false)) return X.f['o.subs'].reduce((s, x) => s + x.cav.length, 0)
  return mold.active
}
function calcHTML() {
  const mold = moldById(arr('o.moldes')[0]), mach = arr('o.maquinas')[0], pieces = parseInt(String(F('o.pecas')).replace(/\D/g, ''), 10) || 0, ini = F('o.ini')
  const checks = [[!!mold, 'Selecione o molde'], [!!mach, 'Selecione a máquina'], [pieces > 0, 'Informe o número de peças'], [!!ini, 'Informe a data de início para prever o término']]
  const ready = checks.slice(0, 3).every((c) => c[0])
  const title = '<h3 class="Box__Title">Calculadora de previsão</h3>'
  if (!ready) return `${title}<div class="Calc__List">${checks.map(([ok, l]) => `<div class="Calc__Item ${ok ? 'is-ok' : ''}">${I(ok ? 'check-circle' : 'alert', 'i')}${l}</div>`).join('')}</div>`
  const cav = opCavTotal() || mold.active
  const key = [mold.id, mach, pieces, cav].join('|')
  if (X.calcDone !== key) {
    if (X.calcPending !== key) { X.calcPending = key; setTimeout(() => { if (X.calcPending === key) { X.calcDone = key; updateCalc() } }, 700) }
    return `${title}<div class="Loading"><div class="Spinner"></div>Calculando com o histórico da ${mach} e do ${mold.id}…</div>`
  }
  const disp = MACH_DISP[mach]
  const optH = (pieces / cav) * mold.opt / 3600
  const estH = (pieces / cav) * mold.hist / 3600 / disp
  let end = '<span class="Calc__Muted">Insira a previsão de início</span>'
  if (ini) { const d = new Date(ini); if (!isNaN(d)) { d.setMinutes(d.getMinutes() + estH * 60); end = `<b>${d.toLocaleDateString('pt-BR')}, ${d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</b>` } }
  return `${title}
    <div class="Calc__Row"><span>Tempo de produção ótima</span><b>${Math.max(1, Math.round(optH))}h</b></div>
    <div class="Calc__Sub">
      <div class="Calc__Row"><span>Capacidade do molde${F('o.multi', false) ? ' (cavidades nesta OP)' : ''}</span><b>${cav}/${mold.cav}</b></div>
      <div class="Calc__Row"><span>Ciclo histórico</span><span><b>${mold.hist.toFixed(1)} s</b> <span class="Chip">Ótimo ${mold.opt.toFixed(1)} s</span></span></div>
      <div class="Calc__Row"><span>Disponibilidade histórica da ${mach}</span><b>${Math.round(disp * 100)}%</b></div>
    </div>
    <div class="Divider"></div>
    <div class="Calc__Row" style="margin-top:16px"><span>Tempo de produção estimado</span><b>${Math.max(1, Math.round(estH))}h</b></div>
    <div class="Calc__Row" style="margin:8px 0 16px"><span>Previsão de término estimado</span>${end}</div>
    <div class="Info">${I('info')}<span>Para realizar o cálculo consideramos os dias da semana e o padrão de comportamento da máquina ao longo dos dias.</span></div>`
}
function updateCalc() { const el = $('#calc'); if (el) el.innerHTML = calcHTML() }
function subsHTML(prefix, cavCount) {
  const subs = X.f[prefix + '.subs']
  const used = (i) => subs.flatMap((s, j) => (j === i ? [] : s.cav))
  const total = subs.reduce((s, x) => s + x.cav.length, 0)
  return `<div class="Subs">
    ${subs.map((s, i) => `<div class="Sub">
      ${fld(`${prefix}.sub${i}`, 'Cavidades', ms(`${prefix}.sub.${i}.cav`, rangeN(1, Math.max(cavCount, 1)).map((n) => ({ v: n, l: n, disabled: used(i).includes(n) })), cavCount ? 'Selecionar cavidades' : 'Informe o total de cavidades', { grid: true }))}
      ${fld(`${prefix}.subp${i}`, 'Produtos', ms(`${prefix}.sub.${i}.sku`, skuOptions(), 'Selecione os produtos', { single: true }))}
      <button type="button" class="IconBtn" data-xsubdel="${prefix}" data-i="${i}" aria-label="Remover subdivisão" ${subs.length < 2 ? 'disabled' : ''}>${I('trash', 'i')}</button>
    </div>`).join('')}
    <div class="CavSummary ${cavCount && total < cavCount ? '' : ''}">${I('info')}<span>Cavidades atribuídas: <b>${total}</b> de <b>${cavCount || '—'}</b>${cavCount && total < cavCount ? ` · ${cavCount - total} sem produto (ficam inativas nesta configuração)` : ''}</span></div>
    <button type="button" class="AddLink" data-xsubadd="${prefix}">${I('plus', 'i')}Adicionar subdivisão de cavidades</button>
  </div>`
}
function renderOpNew() {
  const mold = moldById(arr('o.moldes')[0])
  const multi = F('o.multi', false)
  return `${crumbs([['Ordens de produção', 'ops'], ['Criar ordem de produção']])}
  ${head('Criar ordem de produção', 'Preencha os dados abaixo para criar uma nova ordem de produção')}
  <div class="CreateGrid">
    <section class="Panel"><h2 class="Panel__Title">Ordem de produção</h2><div class="Form">
      ${fld('o.nome', 'Nome da ordem de produção', txt('o.nome', 'Inserir o nome da ordem de produção'))}
      ${fld('o.moldes', 'Moldes', ms('o.moldes', MOLDS.map((m) => ({ v: m.id, l: `${m.id} · ${m.name}`, hint: `${m.active}/${m.cav} cav.`, disabled: m.maint })), 'Selecione o molde', { single: true }))}
      ${fld('o.maquinas', 'Máquinas', ms('o.maquinas', MACH_IDS.map((id) => ({ v: id, l: id })), 'Selecione a máquina', { single: true }))}
      ${fld('o.produtos', 'Produtos', ms('o.produtos', skuOptions(), 'Selecione os produtos'), { help: multi ? 'Os produtos vêm das subdivisões de cavidades abaixo.' : '' })}
      ${mold ? toggle('o.multi', 'Rodar múltiplos SKUs simultaneamente', 'Habilite a execução simultânea de vários SKUs, permitindo que o sistema produza múltiplos produtos em paralelo.', multi) : ''}
      ${mold && multi ? subsHTML('o', mold.cav) : ''}
      ${fld('o.obs', 'Observação', area('o.obs', 'Inserir observação ou alerta'), { opt: true, help: 'Aparece para o operador no checklist de início da OP.' })}
      <div class="Divider"></div>
      ${fld('o.pecas', 'Número de peças', txt('o.pecas', 'Inserir o número de peças', 'text', 'inputmode="numeric"'))}
      ${fld('o.ini', 'Data de início', txt('o.ini', '', 'datetime-local'))}
      ${fld('o.fim', 'Data de fim', txt('o.fim', '', 'datetime-local'), { opt: true })}
      <div class="FormFoot"><button class="Btn" data-xgo="ops">Cancelar</button><button class="Btn Btn--primary" data-xsave="op">Adicionar</button></div>
    </div></section>
    <section class="Panel"><h2 class="Panel__Title">Estimativas gerais</h2><div class="Box" id="calc">${calcHTML()}</div></section>
  </div>`
}
function saveOp() {
  const e = {}
  if (!String(F('o.nome')).trim()) e['o.nome'] = 'Informe o nome da OP.'
  if (!arr('o.moldes').length) e['o.moldes'] = 'Selecione o molde.'
  if (!arr('o.maquinas').length) e['o.maquinas'] = 'Selecione a máquina.'
  if (!(parseInt(String(F('o.pecas')).replace(/\D/g, ''), 10) > 0)) e['o.pecas'] = 'Informe o número de peças.'
  if (!F('o.ini')) e['o.ini'] = 'Informe a data de início.'
  if (F('o.multi', false)) X.f['o.subs'].forEach((s, i) => { if (!s.cav.length) e[`o.sub${i}`] = 'Escolha as cavidades.'; if (!s.sku.length) e[`o.subp${i}`] = 'Escolha o produto.' })
  X.errors = e
  if (Object.keys(e).length) { render(); toast('Revise os campos destacados'); return }
  const mold = moldById(arr('o.moldes')[0]), m = STATE.machines.find((x) => x.id === arr('o.maquinas')[0])
  const no = ++X.seq
  const skus = F('o.multi', false) ? X.f['o.subs'].map((s) => s.sku[0]) : (arr('o.produtos').length ? arr('o.produtos') : [mold.subs[0].sku])
  const d = new Date(F('o.ini'))
  const fmtD = (x) => `${x.toLocaleDateString('pt-BR')} - ${x.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }).replace(':', 'h')}`
  const pieces = parseInt(String(F('o.pecas')).replace(/\D/g, ''), 10)
  const end = new Date(d); end.setMinutes(end.getMinutes() + (pieces / (opCavTotal() || mold.active)) * mold.hist / 60 / MACH_DISP[m.id])
  m.planned.push({ no, sku: SKUS[skus[0]] + (skus.length > 1 ? ` + ${skus.length - 1} SKU` : ''), mold: mold.id, cav: `${opCavTotal() || mold.active}/${mold.cav}`, calc: 0, conf: 0, total: pieces, cycle: mold.hist.toFixed(2), end: fmtD(end), start: fmtD(d), pieces: nf(pieces), oee: 0, disp: 0, perf: 0, qual: 0, name: F('o.nome') })
  if (String(F('o.obs')).trim()) OBS[no] = F('o.obs').trim()
  EXTRA_EVENTS[no] = [{ cat: 'todos', icon: 'plus', ev: 'Criação de OP', f: [['Nome', 'Rodrigo Galvez'], ['Máquina', m.id], ['Molde', mold.id], ['Produtos', skus.map((k) => 'SKU ' + k).join(', ')]], note: OBS[no] }]
  X.newOp = no; X.opsFilter = 'todas'
  toast(`OP${no} criada e planejada na ${m.id}${skus.length > 1 ? ` com ${skus.length} SKUs em paralelo` : ''}`)
  xgo('ops')
}

/* Linha do tempo da OP */
var OP_TABS = [['todos', 'Linha do tempo'], ['qualidade', 'Gestão de qualidade'], ['molde', 'Gestão do molde'], ['embalagem', 'Embalagem'], ['pecas', 'Peças confirmadas'], ['parada', 'Parada de máquina'], ['refugo', 'Refugo'], ['mp', 'Matéria-prima'], ['checklist', 'Checklist de início'], ['obs', 'Observações']]
function opEvents(o) {
  const t = (h) => `23/05/2025 - ${h}`
  const ev = [
    { h: '06:02', cat: 'checklist', icon: 'play', ev: 'Início de OP', f: [['Nome', 'Jorge Amado']] },
    { h: '06:05', cat: 'checklist', icon: 'clip', ev: 'Checklist de início', f: [['Nome', 'Jorge Amado'], ['Máquina correta', 'Sim'], ['Matéria-prima', 'Sim'], ['Cavidades ativas', o.cav]] },
    { h: '07:40', cat: 'todos', icon: 'pen', ev: 'Edição de OP', f: [['Nome', 'Rodrigo Galvez'], ['Campo', 'Data de fim']] },
    { h: '09:12', cat: 'embalagem', icon: 'box', ev: 'Criação de embalagem', f: [['Nome', 'Jorge Amado'], ['Etiqueta', 'Etiqueta 1'], ['Embalagem primária', 'Caixa 120 un.'], ['Embalagem secundária', 'Palete 40 cx.']] },
    { h: '10:30', cat: 'pecas', icon: 'gear', ev: 'Criação de produção', f: [['Nome', 'Jorge Amado'], ['Produção confirmada', '400.000'], ['Peso médio', '150kg']] },
    { h: '11:02', cat: 'refugo', icon: 'trash', ev: 'Criação de refugo', f: [['Nome', 'Jorge Amado'], ['Peças refugadas', '1.200'], ['Peso do refugo', '4kg'], ['Motivo', 'Erro na digitação']] },
    { h: '11:48', cat: 'mp', icon: 'flask', ev: 'Criação de matéria-prima', f: [['Nome', 'Jorge Amado'], ['Código do lote', 'DFGR67'], ['Matéria-prima', 'Resina PP Virgem'], ['Quantidade', '400kg'], ['Índice de fluidez', 'Fluido']], note: 'Lote recebido do fornecedor B; secagem de 2h antes do uso.' },
    { h: '13:20', cat: 'parada', icon: 'pause', ev: 'Pausa de OP', f: [['Nome', 'Jorge Amado'], ['Motivo', 'SE-Troca de molde']] },
    { h: '13:55', cat: 'qualidade', icon: 'sparkle', ev: 'Criação de qualidade', f: [['Nome', 'Jorge Amado'], ['Controle de qualidade', 'Conforme'], ['Defeito de qualidade', 'Defeito no molde']], note: 'Rebarba leve na cavidade 3, dentro da tolerância.' },
    { h: '14:10', cat: 'molde', icon: 'mold', ev: 'Fechamento de cavidade', f: [['Nome', 'Jorge Amado'], ['Molde', o.mold], ['Cavidades alteradas', '3'], ['Origem', 'Na OP'], ['Motivo', 'Rebarba']] },
  ]
  if (OBS[o.no]) ev.unshift({ h: '05:40', cat: 'obs', icon: 'chat', ev: 'Observação da OP', f: [['Nome', 'Rodrigo Galvez'], ['Origem', 'Criação da OP']], note: OBS[o.no] })
  return [...ev.map((e) => ({ ...e, d: t(e.h) })), ...(EXTRA_EVENTS[o.no] || []).map((e) => ({ ...e, d: e.d || 'Agora', isNew: true }))]
}
function renderOpDetail() {
  const o = allOps().find((x) => x.no === X.opId) || allOps()[0]
  const tab = X.opTab
  let list = opEvents(o).filter((e) => tab === 'todos' || e.cat === tab || (tab === 'checklist' && e.ev === 'Início de OP'))
  if (X.opOrder === 'antigo') list = list.slice(); else list = list.slice().reverse()
  const body = tab === 'parada'
    ? stopsTable(STOPS.filter((s) => s.m === o.machine), { compact: true })
    : list.length ? `<div class="Events">${list.map((e) => `<div class="Ev ${e.isNew ? 'is-new' : ''}"><span class="Ev__Icon">${I(e.icon)}</span><div class="Ev__Grid">
        <div><small>Data</small><span>${e.d}</span></div><div><small>Evento</small><span><span class="Tag">${e.ev}</span></span></div>
        ${e.f.map(([k, v]) => `<div><small>${k}</small><span>${esc(v)}</span></div>`).join('')}
        ${e.note ? `<div class="Ev__Note">Observação: ${esc(e.note)}</div>` : ''}</div></div>`).join('')}</div>`
      : `<p class="Empty">Nenhum evento de ${OP_TABS.find((x) => x[0] === tab)[1].toLowerCase()} nesta OP.</p>`
  const sc = [['mold', 'Gestão do molde', 'molde'], ['box', 'Embalagem', 'embalagem'], ['trash', 'Refugo', 'refugo'], ['gear', 'Produção confirmada', 'pecas'], ['drop', 'Matéria-prima', 'mp'], ['chat', 'Observação', 'obs']]
  return `${crumbs([['Ordens de produção', 'ops'], ['Ordens de produção - Detalhes']])}
  <div class="PageHead"><h1 class="PageTitle">Detalhe produção - OP${o.no}</h1><p class="PageSub">${esc(o.sku)}</p></div>
  <div class="OpHead">
    <section class="OpData"><div class="OpData__Top"><h2>Dados da OP</h2><span class="St St--${o.stc}">${o.st}</span></div>
      <div class="OpData__Grid">
        <div><small>Máquina</small><span><a class="Link" data-xgo="maquina" data-xid="${o.machine}">${o.machine}</a></span></div>
        <div><small>Início planejado</small><span>${o.start || '20/12/2024 - 09:22'}</span></div>
        <div><small>Início realizado</small><span>${o.st === 'Planejada' ? '-' : '20/12/2024 - 09:23'}</span></div>
        <div><small>Total de peças</small><span>${o.pieces || nf(o.total || 100000)}</span></div>
        <div><small>Produto</small><span>${esc(o.sku).slice(0, 26)}</span></div>
        <div><small>Fim planejado</small><span>${o.end}</span></div>
        <div><small>Fim realizado</small><span>${o.st === 'Finalizada' ? o.end : '-'}</span></div>
        <div><small>Peças confirmadas</small><span>${nf((o.total || 100000) * (o.conf || 0) / 100)}</span></div>
        <div><small>Molde</small><span><a class="Link" data-xgo="molde" data-xid="${o.mold}">${o.mold}</a> (${o.cav})</span></div>
      </div></section>
    ${sc.map(([ic, l, t]) => `<button class="Shortcut" ${t === 'molde' ? `data-xgo="molde" data-xid="${o.mold}"` : `data-xset="opTab" data-v="${t}"`}>${I(ic)}${l}</button>`).join('')}
  </div>
  ${tabs('opTab', OP_TABS, tab, 'Tabs--sm Tabs--wrap')}
  ${tab !== 'parada' ? `<div class="Bar2"><div style="display:flex;align-items:center;gap:12px">Ordenar por: ${segBtns('opOrder', [['antigo', 'Mais antigo'], ['recente', 'Mais recente']], X.opOrder)}</div></div>` : ''}
  ${body}`
}

/* Checklist de início (Iniciar OP) com a observação da OP */
function openIniciar() {
  if (!STATE.planSel.length) return
  X.modal = { kind: 'iniciar', ans: { maq: 'sim', molde: 'sim', mp: 'sim', setup: 'sim', cav: 'sim' } }
  X.f['ini.cav'] = []; X.f['ini.desc'] = ''
  renderXModal()
}
function startPlanned() {
  const m = machine(), sel = STATE.planSel
  const inact = arr('ini.cav')
  m.active.push(...m.planned.filter((o) => sel.includes(o.no)).map((o) => {
    const mold = moldById(o.mold)
    const cav = inact.length && mold ? `${mold.cav - inact.length}/${mold.cav}` : o.cav
    return { ...o, cav, calc: 1, conf: 0 }
  }))
  m.planned = m.planned.filter((o) => !sel.includes(o.no))
  sel.forEach((no) => { (EXTRA_EVENTS[no] = EXTRA_EVENTS[no] || []).push({ cat: 'checklist', icon: 'clip', ev: 'Checklist de início', d: 'Agora', f: [['Nome', 'Rodrigo Galvez'], ['Todas as cavidades ativas', inact.length ? 'Não' : 'Sim'], ...(inact.length ? [['Cavidades inativas', cavText(inact)]] : [])], note: F('ini.desc') || undefined }) })
  STATE.planSel = []; STATE.seg = 'active'
  toast(`${sel.map((n) => 'OP' + n).join(', ')} ${sel.length > 1 ? 'iniciadas' : 'iniciada'} em paralelo na ${m.id}`)
}

/* ─── Paradas inteiras e quebradas ─── */
function stopStatus(s) { const used = s.parts.reduce((a, p) => a + p.min, 0); return s.parts.length && used >= s.total ? 'ok' : 'nao' }
function stopsTable(list, { compact = false } = {}) {
  const f = X.stopsFilter
  const rows = list.filter((s) => f === 'todas' || (f === 'ok') === (stopStatus(s) === 'ok'))
  const st = (ok) => `<span class="St ${ok ? 'St--ok' : 'St--err'}">${ok ? 'Apontada' : 'Não apontada'}</span>`
  const when = (s, a, b) => `Início: ${s.date}, ${clock(s.start + a)}<br>Fim: ${s.date}, ${clock(s.start + b)}`
  return `<div class="Bar2">${segBtns('stopsFilter', [['todas', 'Todas'], ['ok', 'Apontadas'], ['nao', 'Não apontadas']], f)}<button class="Btn Btn--sm" data-toast="Filtros por período e categoria ficam fora deste protótipo">${I('filter')} Filtros</button></div>
  <div class="Card"><div class="Card__Head">Paradas de máquinas <span class="Count">${rows.length}</span></div><div class="Scroll"><table class="Tbl">
    <thead><tr><th style="width:40px"></th><th>Máquina</th><th>Motivo</th><th>Duração</th><th>Data</th><th>Status</th><th>Ações</th></tr></thead>
    <tbody>${rows.length ? rows.map((s) => {
      const ok = stopStatus(s) === 'ok', broken = s.parts.length > 1 || (s.parts.length === 1 && s.parts[0].min < s.total)
      const open = X.stopsOpen[s.id] && broken
      let acc = 0
      const subs = open ? [...s.parts, ...(s.parts.reduce((a, p) => a + p.min, 0) < s.total ? [{ min: s.total - s.parts.reduce((a, p) => a + p.min, 0), none: true }] : [])] : []
      return `<tr><td>${broken ? `<button class="Expand" data-xstopopen="${s.id}" aria-label="${open ? 'Recolher' : 'Ver'} subparadas">${I(open ? 'chev-u' : 'chev-d')}</button>` : ''}</td>
        <td class="strong">${s.m}</td><td>${broken ? `<span class="St St--gray">Quebrada em ${s.parts.length + (ok ? 0 : 1)}</span>` : s.parts[0] ? s.parts[0].mot : '—'}</td>
        <td class="strong">${hm(s.total)}</td><td style="white-space:nowrap">${when(s, 0, s.total)}</td><td>${st(ok)}</td>
        <td><div style="display:flex;gap:8px"><button class="Btn Btn--xs" data-xgo="paradaEdit" data-xid="${s.id}">${I('pen')}${ok ? 'Editar' : 'Apontar'}</button>${compact ? '' : `<button class="Btn Btn--xs" data-xstopdel="${s.id}">${I('trash')}Excluir</button>`}</div></td></tr>
        ${open ? `<tr class="is-subhead"><td></td><td>Máquina</td><td>Subparada</td><td>Duração</td><td>Data</td><td>Status</td><td>Motivo</td></tr>
        ${subs.map((p, i) => { const a = acc; acc += p.min; return `<tr class="is-sub"><td></td><td>${s.m}</td><td>${p.none ? 'Não apontado' : 'Parada ' + (i + 1)}</td><td>${hm(p.min)}</td><td style="white-space:nowrap">${when(s, a, acc)}</td><td>${st(!p.none)}</td><td>${p.none ? '—' : p.mot}</td></tr>` }).join('')}` : ''}`
    }).join('') : '<tr><td colspan="7" style="text-align:center;padding:32px">Nenhuma parada neste filtro.</td></tr>'}</tbody></table></div></div>`
}
function renderParadas(m) { return stopsTable(STOPS.filter((s) => s.m === m.id)) }
function renderParadasPage() {
  return `${crumbs([['Paradas de máquinas']])}${head('Paradas de máquinas', 'Aponte os motivos das paradas. Uma parada pode ser dividida em várias, cada uma com seu motivo.')}${stopsTable(STOPS)}`
}
function startStopEdit(id) {
  const s = STOPS.find((x) => x.id === id)
  X.back = STATE.view === 'maquina' ? 'maquina' : STATE.view === 'opDetail' ? 'opDetail' : 'paradas'
  const parts = s.parts.length ? s.parts.map((p) => ({ ...p })) : [{ min: s.total, cat: '', mot: '', desc: '' }]
  X.edit = { id, parts }
}
function renderParadaEdit() {
  const s = STOPS.find((x) => x.id === X.edit.id), parts = X.edit.parts
  const used = parts.reduce((a, p) => a + p.min, 0), rest = Math.max(0, s.total - used)
  const bar = `<div class="SplitBar">${parts.map((p, i) => `<span class="c${i % 4}" style="flex:${p.min}">Parada ${i + 1}</span>`).join('')}${rest ? `<span class="cx" style="flex:${rest}">Indefinido</span>` : ''}</div>
    <div class="SplitLabels"><span>${clock(s.start)}</span><span>${clock(s.start + s.total)}</span></div>
    <div class="SplitLegend">${parts.map((p, i) => `<span><i class="c${i % 4}" style="background:${['var(--success)', 'var(--blue)', '#7a5af8', '#ee46bc'][i % 4]}"></i>Parada ${i + 1} · ${hm(p.min)}</span>`).join('')}${rest ? `<span><i style="background:var(--gray-head)"></i>Não apontada · ${hm(rest)}</span>` : ''}</div>`
  let acc = 0
  return `${crumbs([['Paradas de máquinas', 'paradas'], ['Adicionar motivo de parada']])}
  ${head('Adicionar motivo de parada', 'Especifique o motivo pelo qual a produção foi interrompida.', `<button class="Btn" data-xgo="${X.back}">Cancelar</button><button class="Btn Btn--primary" data-xsave="stop">Salvar</button>`)}
  <div class="StopForm"><div class="StopForm__Main">
    <div class="StopSec"><div class="StopSec__Label"><b>Tempo total apontado</b><small>${hm(s.total)} de parada na ${s.m}, em ${s.date}</small></div><div>${bar}</div></div>
    <div class="StopSec"><div class="StopSec__Label"><b>Máquina</b></div><div class="Fld"><div class="Fld__Label">Máquina</div><input value="${s.m}" disabled /></div></div>
    ${parts.map((p, i) => { const a = acc; acc += p.min; return `<div class="StopSec"><div class="StopSec__Label"><b>Parada ${i + 1}</b><small>Especifique horário e o motivo pelo qual a produção foi interrompida.</small>
      ${parts.length > 1 ? `<button class="Btn Btn--xs" style="margin-top:12px" data-xpartdel="${i}">${I('trash')}Remover</button>` : ''}</div>
      <div class="Form" style="margin:0">
        <div class="Grid2">
          ${fld('pi' + i, 'Início', `<input type="time" value="${clock(s.start + a)}" disabled />`)}
          ${fld('pf' + i, 'Fim', `<input type="time" data-xpartend="${i}" value="${clock(s.start + acc)}" />`)}
        </div>
        ${fld('pc' + i, 'Categoria', `<select data-xpart="${i}" data-k="cat"><option value="">Selecione a categoria</option>${Object.keys(STOP_CATS).map((c) => `<option ${p.cat === c ? 'selected' : ''}>${c}</option>`).join('')}</select>`)}
        ${fld('pm' + i, 'Motivo', `<select data-xpart="${i}" data-k="mot" ${p.cat ? '' : 'disabled'}><option value="">${p.cat ? 'Selecione o motivo' : 'Escolha a categoria primeiro'}</option>${(STOP_CATS[p.cat] || []).map((c) => `<option ${p.mot === c ? 'selected' : ''}>${c}</option>`).join('')}</select>`)}
        ${fld('pd' + i, 'Descrição', `<textarea data-xpart="${i}" data-k="desc" placeholder="Adicione uma descrição">${esc(p.desc)}</textarea>`, { opt: true })}
      </div></div>` }).join('')}
    <div class="StopSec"><div></div><div>
      <button class="Btn" data-xsplit ${rest < 2 && parts[parts.length - 1].min < 2 ? 'disabled' : ''}>${I('plus', 'i')}Dividir parada</button>
      <p class="Fld__Help">Quebre a parada em partes quando ela tiver mais de um motivo (ex.: troca de molde seguida de limpeza).</p></div></div>
  </div>
  <aside class="History"><h2>Histórico de atividades</h2>${HIST.map((h, i) => `<button data-xhist="${i}">${h}</button>`).join('')}</aside></div>`
}
function saveStop() {
  const s = STOPS.find((x) => x.id === X.edit.id), e = {}
  X.edit.parts.forEach((p, i) => { if (!p.cat) e['pc' + i] = 'Selecione a categoria.'; else if (!p.mot) e['pm' + i] = 'Selecione o motivo.' })
  X.errors = e
  if (Object.keys(e).length) { render(); return toast('Informe categoria e motivo de cada parada') }
  s.parts = X.edit.parts.map((p) => ({ ...p }))
  HIST.unshift(`${new Date().toLocaleDateString('pt-BR')} ${new Date().toLocaleTimeString('pt-BR')} - Rodrigo Galvez`)
  const n = s.parts.length
  toast(n > 1 ? `Parada da ${s.m} dividida em ${n} motivos` : `Motivo da parada da ${s.m} salvo`)
  X.stopsOpen[s.id] = true
  xgo(X.back === 'opDetail' ? 'opDetail' : X.back)
}

/* ─── Solicitação de ajuda (aba da máquina) ─── */
function renderAjuda(m) {
  const list = HELPS[m.id] || (HELPS[m.id] = [])
  return `<p class="Hint">Nesta sessão é possível solicitar pedido de ajuda e acompanhar solicitações já existentes.</p>
  <button class="Btn Btn--primary Btn--block" data-xmodal="ajudaNew">Solicitar ajuda</button>
  ${list.length ? `<div class="HelpCards">${list.map((h) => `<div class="HelpCard">
    <span class="St ${h.status === 'aberta' ? 'St--warn' : 'St--ok'}">${h.status === 'aberta' ? 'Em aberto' : 'Finalizada'}</span>
    <div><div class="Field__Label">Usuário</div><div class="Field__Value">${h.user}</div></div>
    <div><div class="Field__Label">Data</div><div class="Field__Value">${h.date}</div></div>
    <div><div class="Field__Label">Motivo</div><div class="Field__Value">${h.motivo}</div></div>
    ${h.obs ? `<div class="HelpCard__Note">Observação:<br>${esc(h.obs)}</div>` : ''}
    ${h.status === 'aberta' ? `<button class="HelpCard__Edit" data-xmodal="ajudaEdit" data-xid="${h.id}">Editar ajuda</button>
    <button class="Btn Btn--primary Btn--sm" data-xmodal="ajudaFinish" data-xid="${h.id}">Finalizar</button>
    <button class="Btn Btn--sm" data-xmodal="ajudaCancel" data-xid="${h.id}">Cancelar</button>` : `${h.sol ? `<div class="HelpCard__Note" style="background:var(--success-bg)">Solução:<br>${esc(h.sol)}</div>` : ''}`}
  </div>`).join('')}</div>` : '<p class="Empty">Nenhuma solicitação de ajuda nesta máquina.</p>'}`
}

/* ─── Moldes ─── */
function renderMoldes() {
  return `${crumbs([['Administrativo', 'admin'], ['Moldes']])}
  ${head('Moldes', 'Visualize, edite, crie e exclua os moldes do sistema', `<button class="Btn" data-toast="Importação por CSV fica fora deste protótipo">${I('upload', 'i')}Upload CSV</button><button class="Btn Btn--primary" data-xgo="moldeNew">Criar molde</button>`)}
  <div class="Rows">${MOLDS.map((m) => {
    const open = X.moldExpanded[m.id], multi = m.subs.length > 1
    return `<div class="Row"><div class="Row__Main">
      <div class="Row__Name"><a data-xgo="molde" data-xid="${m.id}">${m.id}</a><small>${m.name}</small></div>
      <div class="Kv"><small>Cavidades</small><b>${m.active}/${m.cav}</b> ${multi ? '<span class="St St--brand" style="margin-left:8px">Múltiplos SKUs</span>' : ''}</div>
      <div class="Row__Act"><span class="St ${m.maint ? 'St--warn' : 'St--ok'}">${m.maint ? 'Em manutenção' : 'Ativo'}</span>
        <button class="Btn Btn--xs Btn--outline-brand" data-xgo="moldeNew" data-xid="${m.id}">Editar</button>
        <button class="IconBtn" style="width:36px;height:36px" data-xmoldopen="${m.id}" aria-label="${open ? 'Recolher' : 'Ver'} SKUs do molde">${I(open ? 'chev-u' : 'chev-d')}</button></div></div>
      ${open ? `<div class="Row__More"><div class="SubTable"><div class="SubTable__Row"><span>Cavidades</span><span>Produto (SKU)</span><span>Ciclo ótimo</span></div>
        ${m.subs.map((s) => `<div class="SubTable__Row"><span>${cavText(s.cav)}</span><span>${skuLabel(s.sku)}</span><span>${m.opt.toFixed(1)} s</span></div>`).join('')}</div></div>` : ''}
    </div>`
  }).join('')}</div>`
}
function startMoldForm(id) {
  Object.keys(X.f).filter((k) => k.startsWith('m.')).forEach((k) => delete X.f[k])
  const m = id && moldById(id)
  X.f['m.edit'] = id || ''
  if (m) {
    Object.assign(X.f, { 'm.nome': m.name, 'm.codigo': m.id, 'm.cav': String(m.cav), 'm.multi': m.subs.length > 1, 'm.produtos': [...new Set(m.subs.map((s) => s.sku))], 'm.fora': '100', 'm.alerta': '15000' })
    X.f['m.subs'] = m.subs.map((s) => ({ cav: [...s.cav], sku: [s.sku] }))
  } else X.f['m.subs'] = [{ cav: [], sku: [] }]
}
function renderMoldeNew() {
  const edit = F('m.edit'), cav = parseInt(F('m.cav'), 10) || 0, multi = F('m.multi', false)
  return `${crumbs([['Administrativo', 'admin'], ['Moldes', 'moldes'], [edit ? 'Editar molde' : 'Criar molde']])}
  ${head(edit ? `Editar molde ${edit}` : 'Criar molde', 'Preencha os dados abaixo para ' + (edit ? 'atualizar o molde' : 'criar um novo molde'))}
  <div class="FormWrap"><div class="Form">
    <div class="Grid2">
      ${fld('m.nome', 'Nome do molde', txt('m.nome', 'Inserir o nome do molde'))}
      ${fld('m.codigo', 'Código do molde', txt('m.codigo', 'Inserir o código do molde'))}
      ${fld('m.cav', 'Total de cavidades', txt('m.cav', 'Inserir o total de cavidades', 'number', 'min="1" max="96" data-xrr'))}
    </div>
    ${toggle('m.multi', 'Rodar múltiplos SKUs simultaneamente', 'Habilite a execução simultânea de vários SKUs, permitindo que o sistema produza múltiplos produtos em paralelo.', multi)}
    ${multi ? subsHTML('m', cav) : `<div class="Grid2">${fld('m.produtos', 'Produtos', ms('m.produtos', skuOptions(), 'Selecione os produtos'))}</div>`}
    <div class="Divider"></div>
    <div class="Grid2">
      ${fld('m.fora', 'Ciclos fora da Balq', txt('m.fora', 'Inserir os ciclos realizados fora da Balq', 'text', 'inputmode="numeric"'))}
      ${fld('m.alerta', 'Ciclos para alerta de revisão', txt('m.alerta', 'Inserir os ciclos para alerta de revisão', 'text', 'inputmode="numeric"'))}
      ${fld('m.obs', 'Observação', area('m.obs', 'Adicione uma observação sobre o molde'), { opt: true, cls: 'Span2' })}
    </div>
    <div class="FormFoot"><button class="Btn" data-xgo="moldes">Cancelar</button><button class="Btn Btn--primary" data-xsave="mold">${edit ? 'Salvar' : 'Adicionar'}</button></div>
  </div></div>`
}
function saveMold() {
  const e = {}, cav = parseInt(F('m.cav'), 10) || 0, multi = F('m.multi', false)
  if (!String(F('m.nome')).trim()) e['m.nome'] = 'Informe o nome do molde.'
  if (!String(F('m.codigo')).trim()) e['m.codigo'] = 'Informe o código.'
  if (!cav) e['m.cav'] = 'Informe o total de cavidades.'
  if (multi) X.f['m.subs'].forEach((s, i) => { if (!s.cav.length) e[`m.sub${i}`] = 'Escolha as cavidades.'; if (!s.sku.length) e[`m.subp${i}`] = 'Escolha o produto.' })
  else if (!arr('m.produtos').length) e['m.produtos'] = 'Selecione ao menos um produto.'
  X.errors = e
  if (Object.keys(e).length) { render(); return toast('Revise os campos destacados') }
  const subs = multi ? X.f['m.subs'].map((s) => ({ cav: s.cav.filter((n) => n <= cav), sku: s.sku[0] })) : [{ cav: rangeN(1, cav), sku: arr('m.produtos')[0] }]
  const edit = F('m.edit')
  if (edit) {
    const m = moldById(edit); Object.assign(m, { name: F('m.nome'), cav, active: Math.min(m.active, cav), subs })
    toast(`${m.id} atualizado${subs.length > 1 ? ` · ${subs.length} SKUs em paralelo` : ''}`)
  } else {
    const id = String(F('m.codigo')).trim().toUpperCase().replace(/\s+/g, '')
    MOLDS.unshift({ id, name: F('m.nome'), cav, active: cav, subs, cycles: parseInt(String(F('m.fora')).replace(/\D/g, ''), 10) || 0, since: 0, revs: 0, hist: 6, opt: 5.4, maint: false })
    X.moldExpanded[id] = true
    toast(`Molde ${id} criado${subs.length > 1 ? ` com ${subs.length} SKUs em paralelo` : ''}`)
  }
  xgo('moldes')
}

/* Gestão do molde · monitoramento em tempo real */
var CAV_STATUS = [['Termopar aberto', [1, 2, 8, 15]], ['Inserto quebrado', [3, 5]], ['Não extrai', [11]], ['Resistência aberta', [19, 22]], ['Lacre frágil', [7]], ['Dimensional', [26, 27]], ['Queima', [4]], ['Não injeta', [30]]]
function renderMolde() {
  const m = moldById(X.moldId) || MOLDS[0]
  const inact = m.cav - m.active
  const groups = CAV_STATUS.map(([l, c]) => [l, c.filter((n) => n <= m.cav)]).filter(([, c]) => c.length).slice(0, Math.max(2, Math.min(8, inact + 2)))
  const capData = X.moldsChart === 'cap' ? [[ '23/7', 95 ], [ '24/7', 64 ], [ '25/7', 98 ], [ '26/7', 76 ], [ '27/7', Math.round(m.active / m.cav * 100) ]] : [[ 'Rev. ' + (m.revs - 4), 18000 ], [ 'Rev. ' + (m.revs - 3), 21000 ], [ 'Rev. ' + (m.revs - 2), 15500 ], [ 'Rev. ' + (m.revs - 1), 19800 ], [ 'Atual', m.since ]]
  const max = Math.max(...capData.map((d) => d[1])) * 1.1
  const pts = capData.map(([, v], i) => [20 + i * (560 / (capData.length - 1)), 170 - (v / max) * 150])
  const line = pts.map((p) => p.join(',')).join(' ')
  const closes = { cav: [['32', 456], ['12', 351], ['3', 271], ['1', 191], ['42', 91]], rev: [['Rev. 14', 302], ['Rev. 13', 288], ['Rev. 12', 190], ['Rev. 11', 120]], mot: [['Rebarba', 402], ['Termopar aberto', 310], ['Inserto quebrado', 205], ['Queima', 88]] }[X.moldsClose]
  const cavF = arr('molde.cavf')
  const closesShown = X.moldsClose === 'cav' && cavF.length ? closes.filter(([l]) => cavF.map(String).includes(l)) : closes
  const cmax = Math.max(...closes.map((c) => c[1]))
  const hist = {
    abertura: { h: ['Data', 'Usuário', 'Origem', 'OP', 'Alteração', 'Cavidades alteradas', 'Motivo', 'Observações', 'Cavidades inativas'], r: [
      ['17/04/2024 - 04:07', 'Alec', 'Checklist de início', '-', '<span class="St St--ok">Abertura</span>', '9, 8', 'Manut. preventiva', 'Limpeza', '10'],
      ['17/04/2024 - 04:07', 'Bruno', 'Checklist de início', '6651651', '<span class="St St--err">Fechamento</span>', '10', 'Deformações', '-', '10, 9, 8'],
      ['16/04/2024 - 22:41', 'Dourado', 'Apontamento', '5134651', '<span class="St St--err">Fechamento</span>', '9', 'Parede fina', '-', '8'],
      ['16/04/2024 - 13:02', 'Balula', 'Apontamento', '61412651', '<span class="St St--ok">Abertura</span>', '7, 6', 'Manut. corretiva', 'Retífica', '8, 7, 6']] },
    revisao: { h: ['Data', 'Usuário', 'Revisão', 'Ciclos na revisão', 'Tipo', 'Observações'], r: [
      ['02/04/2024', 'Alencar', 'Rev. ' + m.revs, nf(m.since), 'Preventiva', 'Troca de termopar da cav. 15'], ['11/02/2024', 'Alencar', 'Rev. ' + (m.revs - 1), '19.800', 'Corretiva', 'Polimento das cavidades 1 a 4']] },
    ciclos: { h: ['OP', 'Máquina', 'Ciclos', 'Cavidades ativas', 'Período'], r: [
      ['OP351', 'INJ35', '4.120', `${m.active}/${m.cav}`, '28/08 00:17 – agora'], ['OP289', 'INJ35', '38.400', `${m.cav}/${m.cav}`, '20/12 – 24/12/2024']] },
  }[X.moldsHist]
  return `${crumbs([['Gestão do molde', 'moldes'], [m.id]])}
  ${head(`Gestão do molde - ${m.id}`, 'Visualize, edite e crie revisões de molde', `<button class="Btn ${m.maint ? '' : 'Btn--primary'}" data-xmodal="${m.maint ? 'moldBack' : 'moldMaint'}">${m.maint ? 'Retornar da manutenção' : 'Enviar para manutenção'}</button>`)}
  <div class="Stats">
    <div class="Stat"><b>Ciclos totais</b><small>Ciclos fora da Balq: 100</small><strong id="live-cycles">${nf(m.cycles)}</strong></div>
    <div class="Stat"><b>Ciclos desde a última revisão</b><small>Ciclos restantes: <span id="live-rest">${nf(Math.max(0, 15000 - m.since))}</span></small><strong id="live-since">${nf(m.since)}</strong></div>
    <div class="Stat"><b>Número de revisões</b><small>&nbsp;</small><strong>${m.revs}</strong></div>
    <div class="Stat"><b>Capacidade atual</b><small>${m.active} de ${m.cav} cavidades</small><strong>${Math.round(m.active / m.cav * 100)}%</strong></div>
  </div>
  <section class="Section"><div class="Section__Head"><div><h2>Status de cavidade</h2><p>Cavidades pausadas durante o processo, agrupadas por motivo. Passe o mouse em uma cavidade para ver o detalhe.</p></div>
    ${m.subs.length > 1 ? `<p style="font-size:12px;color:var(--text-600)">${m.subs.map((s) => `Cav. ${cavText(s.cav)} → SKU ${s.sku}`).join(' · ')}</p>` : ''}</div>
    <div class="Section__Body"><div class="CavGroups">${groups.map(([l, c]) => `<div class="CavGroup"><b>${l}</b><small>Cavidades</small><div class="CavChips">${c.map((n) =>
      `<span class="CavChip" tabindex="0">${n}<span class="CavChip__Tip"><b>Cavidade ${n}</b><br>Nome: ${['FarolDireito', 'FarolEsquerdo', 'Lanterna'][n % 3]}<br>Data/Hora: 27/08/2024, 19:22<br>Motivo: ${l}<br>SKU: ${(m.subs.find((s) => s.cav.includes(n)) || m.subs[0]).sku}</span></span>`).join('')}</div></div>`).join('')}</div></div></section>
  <div class="Bar2 Bar2--end"><button class="Btn Btn--sm" data-toast="Filtros por período e OP ficam fora deste protótipo">${I('filter')} Filtros <span class="FilterCount">3</span></button></div>
  <section class="Section"><div class="Section__Head"><div><h2>${X.moldsChart === 'cap' ? 'Histórico de capacidade' : 'Ciclos por revisão'}</h2><p>${X.moldsChart === 'cap' ? 'Percentual de cavidades ativas por dia' : 'Ciclos realizados entre revisões'}</p></div>
    ${segBtns('moldsChart', [['cap', 'Histórico de capacidade'], ['rev', 'Ciclos por revisão']], X.moldsChart)}</div>
    <div class="Section__Body"><svg class="Chart" viewBox="0 0 600 200" preserveAspectRatio="none" role="img" aria-label="Gráfico">
      <defs><linearGradient id="g1" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#f97316" stop-opacity=".25"/><stop offset="1" stop-color="#f97316" stop-opacity="0"/></linearGradient></defs>
      ${[20, 57, 95, 132, 170].map((y) => `<line x1="20" x2="580" y1="${y}" y2="${y}" stroke="#f2f4f7"/>`).join('')}
      <polygon points="20,170 ${line} 580,170" fill="url(#g1)"/><polyline points="${line}" fill="none" stroke="#f97316" stroke-width="2"/>
      ${pts.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="3.5" fill="#fff" stroke="#f97316" stroke-width="2"><title>${capData[i][0]}: ${X.moldsChart === 'cap' ? capData[i][1] + '%' : nf(capData[i][1]) + ' ciclos'}</title></circle><text x="${x}" y="194" font-size="11" fill="#667085" text-anchor="middle">${capData[i][0]}</text>`).join('')}
    </svg></div></section>
  <section class="Section"><div class="Section__Head"><div><h2>Fechamentos totais</h2><p>Quantidade de vezes que uma cavidade foi fechada</p></div>
    ${segBtns('moldsClose', [['rev', 'Por revisão'], ['cav', 'Fechamento de cavidades'], ['mot', 'Motivos de fechamento']], X.moldsClose)}</div>
    <div class="Section__Body">${X.moldsClose === 'cav' ? `<div style="max-width:300px;margin-bottom:16px">${fld('molde.cavf', 'Cavidades', ms('molde.cavf', closes.map(([l]) => ({ v: l, l: 'Cavidade ' + l })), 'Selecione a(s) cavidade(s)'))}</div>` : ''}
    <div class="HBars__Head"><span>Cavidades</span><span>Contagem</span></div><div class="HBars">${closesShown.map(([l, v]) => `<div class="HBar"><div class="HBar__Track"><div class="HBar__Fill" style="width:${v / cmax * 100}%">${l}</div></div><small>${v}</small></div>`).join('')}</div></div></section>
  <div class="HistHead"><h2>Histórico do molde</h2><button class="Btn Btn--sm" data-toast="Filtros por período, usuário e origem ficam fora deste protótipo">${I('filter')} Filtros <span class="FilterCount">3</span></button></div>
  ${tabs('moldsHist', [['abertura', 'Aberturas e fechamentos'], ['revisao', 'Histórico de revisão'], ['ciclos', 'Contagem de ciclos por OP']], X.moldsHist, 'Tabs--sm')}
  <div class="Card"><div class="Scroll"><table class="Tbl Tbl--roomy"><thead><tr>${hist.h.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${hist.r.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>
  ${pager()}`
}
function startLive() {
  stopLive()
  const m = moldById(X.moldId); if (!m || m.maint) return
  const t0 = Date.now()
  X.live.timer = setInterval(() => {
    m.cycles += 1; m.since += 1
    const set = (id, v) => { const el = document.getElementById(id); if (el) { el.textContent = v; el.classList.remove('Flash'); void el.offsetWidth; el.classList.add('Flash') } }
    set('live-cycles', nf(m.cycles)); set('live-since', nf(m.since))
    const r = document.getElementById('live-rest'); if (r) r.textContent = nf(Math.max(0, 15000 - m.since))
  }, Math.max(1500, m.hist * 400))
}
function stopLive() { if (X.live.timer) clearInterval(X.live.timer); X.live.timer = null }

/* ─── Relatórios ─── */
function navCards(items) {
  return `<div class="NavCards">${items.map(([ic, t, d, go, isNew]) => `<button class="NavCard" ${go ? `data-xgo="${go}"` : `data-toast="${t} fica fora deste protótipo"`}><span class="NavCard__Icon">${I(ic)}</span><span class="NavCard__Title">${t}${isNew ? '<span class="NavCard__New">Novo</span>' : ''}</span><span class="NavCard__Text">${d}</span></button>`).join('')}</div>`
}
function renderRelatorios() {
  return `${crumbs([['Relatórios']])}${head('Relatórios', 'Relatórios gerenciais para acompanhamento de desempenho de máquinas e produtividade')}
  ${navCards([['chart', 'OEE', 'Visualize, filtre e exporte o relatório de OEE, com qualidade, disponibilidade e performance.', 'oee'],
    ['siren', 'Painel de alarmes', 'Visualize e filtre os alarmes.'], ['user', 'Apontamentos', 'Visualize e filtre os apontamentos dos operadores.'],
    ['wrench', 'Manutenção', 'Visualize e filtre os dados de manutenção das máquinas.', 'manutencao', true],
    ['doc', 'Planejamento', 'Visualize e filtre os dados de planejamento de OPs.', 'planejamento', true],
    ['flask', 'Matéria-prima', 'Visualize o consumo e o peso transformado por tipo de matéria-prima.', 'materia', true]])}`
}
var PERIOD = { ontem: 0.93, semana: 1, mes: 1.04, ano: 0.97 }
function pct(v) { return `${Math.min(99.9, v).toFixed(1).replace('.', ',')}%` }
function renderOee() {
  const o = X.oee, k = PERIOD[o.period]
  const Q = 92 * Math.min(1.05, k), D = 78 * k, P = 71 * (2 - k)
  const oee = Q * D * P / 10000
  const hero = { oee: ['oee', 'Painel de Desempenho geral de máquinas (OEE)', 'Analise o histórico e dados gerais de desempenho de máquinas'], disp: ['disp', 'Disponibilidade', 'Tempo em que as máquinas estiveram produzindo em relação ao tempo planejado'], perf: ['perf', 'Performance', 'Velocidade real de produção em relação à velocidade ótima, com quebra por SKU e molde'], qual: ['qual', 'Qualidade', 'Dados gerais de desempenho de métricas de qualidade da produção'] }[o.tab]
  const met = (ic, color, label, v, fill = true) => `<div class="Metric ${fill ? 'Metric--fill' : ''}"><span class="Metric__Icon" style="background:${color}">${I(ic)}</span><div><small>${label} ${I('info', 'i i--xs')}</small><b>${v}</b></div></div>`
  let kpis = ''
  if (o.tab === 'oee') kpis = `<div class="Formula">
      <div class="Stack">${met('percent', 'var(--orange-head)', 'OEE padrão', pct(oee), false)}${met('percent', 'var(--orange-head)', 'OEE calculado', pct(oee * 0.98), false)}</div><span class="Formula__Op">=</span>
      <div class="Stack">${met('clip', 'var(--purple)', 'Qualidade padrão', pct(Q))}${met('clip', 'var(--purple)', 'Qualidade calculada', pct(Q * 0.98))}</div><span class="Formula__Op">×</span>
      ${met('calendar', 'var(--blue-head)', 'Disponibilidade', pct(D))}<span class="Formula__Op">×</span>${met('zap', 'var(--amber-head)', 'Performance', pct(P))}</div>`
  else if (o.tab === 'qual') kpis = `<div class="KpiCards">
      <div class="KpiCard"><div class="KpiCard__Top"><span class="Metric__Icon" style="background:var(--purple)">${I('clip')}</span><small>Qualidade padrão</small><b>${pct(Q)}</b></div>
        ${met('check', 'var(--success)', 'Produção confirmada', nf(1000000 * k))}
        <div class="Metric"><span class="Metric__Icon" style="background:#c01048">${I('box')}</span><div><small>Refugo apontado (peso)</small><b>${nf(150 * k)} kg</b></div><button class="More2" data-xset="oeeBy" data-v="produtos">Ver mais ${I('arrow-r')}</button></div>
        <div class="Metric"><span class="Metric__Icon" style="background:var(--amber-head)">${I('trash')}</span><div><small>Refugo apontado (peças)</small><b>${nf(20000 * k)} un.</b></div><button class="More2" data-xset="oeeBy" data-v="ops">Ver mais ${I('arrow-r')}</button></div></div>
      <div class="KpiCard"><div class="KpiCard__Top"><span class="Metric__Icon" style="background:var(--purple)">${I('clip')}</span><small>Qualidade calculada</small><b>${pct(Q * 0.98)}</b></div>
        ${met('check', 'var(--success)', 'Produção confirmada', nf(1000000 * k))}${met('chart', 'var(--blue)', 'Produção calculada', nf(1015000 * k))}${met('trash', '#93370d', 'Refugo calculado', nf(15000 * k))}</div></div>`
  else if (o.tab === 'disp') kpis = `<div class="KpiCards">
      <div class="KpiCard"><div class="KpiCard__Top"><span class="Metric__Icon" style="background:var(--blue-head)">${I('calendar')}</span><small>Disponibilidade</small><b>${pct(D)}</b></div>${met('play', 'var(--success)', 'Tempo produzindo', `${Math.round(562 * k)}h`)}${met('pause', 'var(--warning)', 'Paradas planejadas', `${Math.round(74 / k)}h`)}${met('alert', 'var(--error)', 'Paradas não planejadas', `${Math.round(84 / k)}h`)}</div>
      <div class="KpiCard"><div class="KpiCard__Top"><span class="Metric__Icon" style="background:var(--blue-head)">${I('timer')}</span><small>Principais motivos de parada</small><b>Troca de molde</b></div>${met('mold', 'var(--text-500)', 'SE-Troca de molde', '38h')}${met('drop', 'var(--text-500)', 'MP-Falta de matéria-prima', '22h')}${met('wrench', 'var(--text-500)', 'MA-Rosca avariada', '14h')}</div></div>`
  else kpis = `<div class="KpiCards">
      <div class="KpiCard"><div class="KpiCard__Top"><span class="Metric__Icon" style="background:var(--amber-head)">${I('zap')}</span><small>Performance</small><b>${pct(P)}</b></div>${met('check', 'var(--success)', 'Produção real', nf(1000000 * k))}${met('sparkle', 'var(--blue)', 'Produção ótima', nf(1408000 * k))}</div>
      <div class="KpiCard"><div class="KpiCard__Top"><span class="Metric__Icon" style="background:var(--amber-head)">${I('mold')}</span><small>Perdas</small><b>${nf(408000 * k)} peças</b></div>${met('mold', 'var(--text-500)', 'Perdas por cavidade fechada', nf(270000 * k))}${met('refresh', 'var(--text-500)', 'Perdas por efeito do ciclo', nf(138000 * k))}</div></div>`
  const byLabel = { maquinas: 'Máquinas', moldes: 'Moldes', produtos: 'Produtos', ops: 'Ordens de produção' }[o.by]
  const rows = {
    maquinas: MACH_IDS.map((id, i) => [id, null, i]),
    moldes: MOLDS.slice(0, 5).map((m, i) => [m.id, 'molde', i]),
    produtos: Object.keys(SKU_SHORT).slice(0, 5).map((s, i) => [`SKU ${s}`, null, i]),
    ops: allOps().filter((x) => x.st !== 'Planejada').slice(0, 6).map((x, i) => [`OP${x.no}`, 'op', i]),
  }[o.by]
  return `<div class="Hero Hero--${hero[0]}">${crumbs([['Relatórios', 'relatorios'], ['OEE']])}<div class="Hero__Row"><div><h1 class="PageTitle">${hero[1]}</h1><p class="PageSub">${hero[2]}</p></div><button class="Btn Btn--sm" data-toast="Metas ficam fora deste protótipo">Definir metas</button></div></div>
  <div class="Bar2">${segBtns('oeePeriod', [['ontem', 'Ontem'], ['semana', 'Semana'], ['mes', 'Mês'], ['ano', 'Ano']], o.period)}<button class="Btn Btn--sm" data-toast="Filtros por turno, máquina e SKU ficam fora deste protótipo">${I('filter')} Filtros <span class="FilterCount">3</span></button></div>
  ${tabs('oeeTab', [['oee', 'OEE'], ['disp', 'Disponibilidade'], ['perf', 'Performance'], ['qual', 'Qualidade']], o.tab, 'Tabs--sm')}
  ${kpis}
  ${tabs('oeeBy', [['maquinas', 'Máquinas'], ['moldes', 'Moldes'], ['produtos', 'Produtos'], ['ops', 'Ordens de produção']], o.by, 'Tabs--sm')}
  <div class="Card"><div class="Card__Head">${byLabel} <span class="Count">${rows.length}</span></div><div class="Scroll"><table class="Tbl">
    <thead><tr><th>Nome</th><th>Produção real</th><th>Produção ótima</th><th>Quantidade de ciclos</th><th>Perdas por cavidade</th><th>Perdas por efeito do ciclo</th><th>Perdas totais</th><th>${{ oee: 'OEE', disp: 'Disponibilidade', perf: 'Performance', qual: 'Qualidade' }[o.tab]}</th></tr></thead>
    <tbody>${rows.map(([n, link, i]) => { const real = Math.round((37329 - i * 2140) * k), opt = Math.round(real * 1.19), cyc = Math.round(real / 3.6), pc = Math.round((opt - real) * 0.62), pe = opt - real - pc, v = [90, 84.5, 77.2, 69.8, 88.1, 73.4][i % 6]
      return `<tr><td class="strong">${link === 'molde' ? `<a class="Link" data-xgo="molde" data-xid="${n}">${n}</a>` : link === 'op' ? `<a class="Link" data-xgo="opDetail" data-xid="${n.slice(2)}">${n}</a>` : n}</td><td>${nf(real)}</td><td>${nf(opt)}</td><td>${nf(cyc)}</td><td>${nf(pc)}</td><td>${nf(pe)}</td><td>${nf(pc + pe)}</td>
        <td><div class="Mini"><div class="Bar"><i style="width:${v}%"></i></div><span><b>${v.toFixed(1)}%</b><em style="font-style:normal">${Math.round(v / 100 * 30)}/30</em></span></div></td></tr>` }).join('')}</tbody></table></div></div>
  ${pager()}`
}
function renderManutencao() {
  const data = [['INJ35', '48h 14min', '5,2h', '512.033', '1h 24min (80 paradas)', '5.000'], ['INJ42', '31h 02min', '7,8h', '298.410', '3h 10min (112 paradas)', '2.700'], ['INJ51', '22h 40min', '9,1h', '702.115', '5h 02min (140 paradas)', '1.900'], ['INJ67', '40h 55min', '6,0h', '188.902', '2h 01min (91 paradas)', '4.100']]
  return `${crumbs([['Relatórios', 'relatorios'], ['Manutenção']])}
  ${head('Manutenção', 'Visualize e filtre os dados de manutenção das máquinas.', `<button class="Btn Btn--sm" data-toast="Relatório exportado (simulação)">${I('download')}Exportar relatório</button>`)}
  <h2 style="font-size:24px;font-weight:600;color:var(--text-900);margin-bottom:12px">Máquinas</h2>
  <div class="Rows">${data.map(([id, mtbf, mttr, cyc, stop, avg], i) => {
    const open = X.acc[i], m = STATE.machines.find((x) => x.id === id)
    return `<div class="Acc"><div class="Acc__Head">
      <button class="Expand" data-xacc="${i}" aria-expanded="${!!open}" aria-label="${open ? 'Recolher' : 'Expandir'} ${id}">${I(open ? 'chev-u' : 'chev-d', 'i')}</button>
      <div class="Acc__Name"><small>Máquina</small><span><a class="Link" data-xgo="maquina" data-xid="${id}">${id}</a></span></div>
      <div class="KvBox"><div><small>MTBF</small><span>${mtbf}</span></div>${open ? `<div><small>Tempo total rodando</small><span>${mtbf}</span></div>` : ''}</div>
      <div class="KvBox"><div><small>MTTR</small><span>${mttr}</span></div>${open ? `<div><small>Tempo total parado</small><span>${stop}</span></div>` : ''}</div>
      <div class="KvBox"><div><small>Ciclos antes da Balq</small><span>${cyc}</span></div>${open ? `<div><small>Média de ciclos entre paradas</small><span>${avg}</span></div>` : ''}</div>
    </div>${open ? `<div class="Acc__Body"><h3>Status de máquina</h3>${timeline(m.tl)}<div class="Summary__Dates"><span>28/08/2024, 00:17</span><span>28/08/2024, 12:17</span></div>
      <div class="StopRows">${[['SE-Troca de molde', '38min (12 paradas)', '52h 10min', '4,1h', '6.200'], ['LM-Limpeza máquina', '22min (30 paradas)', '41h 02min', '2,4h', '3.900'], ['MA-Rosca avariada', '1h 04min (2 paradas)', '96h 00min', '8,0h', '12.000']].map((r) =>
        `<div class="StopRow">${[['Tipo de parada', r[0]], ['Tempo total parado', r[1]], ['MTBF', r[2]], ['MTTR', r[3]], ['Média de ciclos entre paradas', r[4]]].map(([k, v]) => `<div class="Acc__Name"><small>${k}</small><span>${v}</span></div>`).join('')}</div>`).join('')}</div></div>` : ''}</div>`
  }).join('')}</div>`
}
function renderPlanejamento() {
  const p = X.plan
  const from = arr('plan.from')[0], to = arr('plan.to')[0]
  const trans = [['3029131 > 408911', 'A', 'B', '9h', '3h', '2h', '5.000'], ['3029140 > 408920', 'B', 'C', '6h', '2h', '1h', '3.200'], ['3029152 > 408933', 'A', 'C', '11h', '4h', '3h', '6.100'], ['3029160 > 408941', 'C', 'A', '7h', '2h', '2h', '4.000'], ['3029171 > 408950', 'B', 'A', '5h', '1h', '1h', '2.600']]
  const rows = trans.filter((r) => (!from || r[1] === from) && (!to || r[2] === to))
  const skuOpt = Object.keys(SKU_SHORT).slice(0, 3).map((k) => ({ v: k, l: `SKU ${k}` }))
  let panel = ''
  if (p.tab === 'transicoes') panel = `<div class="Grid2">${fld('plan.from', 'Transição de', ms('plan.from', skuOpt, 'Selecione o SKU', { single: true }))}${fld('plan.to', 'Transição para', ms('plan.to', skuOpt, 'Selecione o SKU', { single: true }))}</div>
    <div class="Kpis3">${[['doc', '#c01048', 'Quantidade de OPs', rows.length * 10 + 1], ['timer', 'var(--blue)', 'Duração das transições', `${rows.length * 19}h (média ${rows.length ? 8 : 0}h)`], ['refresh', '#d444f1', 'Ciclos nas transições', `${nf(rows.length * 40000)} (média 2.500)`]].map(([ic, c, l, v]) => `<div class="Kpi"><span class="Kpi__Icon" style="background:${c}">${I(ic)}</span><small>${l}</small><b>${v}</b></div>`).join('')}</div>
    ${tabs('planBy', [['maquina', 'Máquina'], ['sku', 'SKU']], p.by, 'Tabs--sm')}
    <div class="Card"><div class="Card__Head">Ordem de produção</div><div class="Scroll"><table class="Tbl"><thead><tr><th>${p.by === 'sku' ? 'SKU' : 'Ordem de produção'}</th><th>Transição de</th><th>Transição para</th><th>Duração da transição</th><th>Paradas planejadas</th><th>Paradas não planejadas</th><th>Quantidade de ciclos</th></tr></thead>
      <tbody>${rows.length ? rows.map((r) => `<tr><td class="strong">${p.by === 'sku' ? `SKU ${r[1]} → SKU ${r[2]}` : r[0]}</td><td>SKU ${r[1]}</td><td>SKU ${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td><td>${r[5]}</td><td>${r[6]}</td></tr>`).join('') : '<tr><td colspan="7" style="text-align:center;padding:32px">Nenhuma transição entre esses SKUs no período.</td></tr>'}</tbody></table></div></div>`
  else if (p.tab === 'quantidade') panel = `<div class="Kpis3" style="margin-top:0">${[['doc', '#c01048', 'OPs finalizadas', '51'], ['box', 'var(--blue)', 'Peças planejadas × produzidas', '4,2 mi × 3,9 mi'], ['check', 'var(--success)', 'Aderência ao planejado', '92,8%']].map(([ic, c, l, v]) => `<div class="Kpi"><span class="Kpi__Icon" style="background:${c}">${I(ic)}</span><small>${l}</small><b>${v}</b></div>`).join('')}</div>
    <div class="Card"><div class="Card__Head">Ordem de produção</div><div class="Scroll"><table class="Tbl"><thead><tr><th>OP</th><th>SKU</th><th>Máquina</th><th>Planejado</th><th>Produzido</th><th>Diferença</th></tr></thead><tbody>
      ${[['OP289', 'A', 'INJ35', 1000000, 962000], ['OP301', 'C', 'INJ42', 240000, 244300], ['OP276', 'B', 'INJ51', 500000, 431000], ['OP265', 'F', 'INJ67', 320000, 318500]].map(([o, s, m, a, b]) => `<tr><td class="strong">${o}</td><td>SKU ${s}</td><td>${m}</td><td>${nf(a)}</td><td>${nf(b)}</td><td style="color:${b >= a ? 'var(--success-text)' : 'var(--error-text)'}">${b >= a ? '+' : '−'}${nf(Math.abs(b - a))}</td></tr>`).join('')}</tbody></table></div></div>`
  else panel = `<div class="Kpis3" style="margin-top:0">${[['timer', 'var(--blue)', 'Tempo planejado × real', '1.240h × 1.318h'], ['alert', 'var(--warning)', 'Atraso médio por OP', '1h 32min'], ['cal-check', 'var(--success)', 'OPs no prazo', '39 de 51']].map(([ic, c, l, v]) => `<div class="Kpi"><span class="Kpi__Icon" style="background:${c}">${I(ic)}</span><small>${l}</small><b>${v}</b></div>`).join('')}</div>
    <div class="Card"><div class="Card__Head">Ordem de produção</div><div class="Scroll"><table class="Tbl"><thead><tr><th>OP</th><th>Máquina</th><th>Término planejado</th><th>Término real</th><th>Desvio</th></tr></thead><tbody>
      ${[['OP289', 'INJ35', '24/12 09:22', '24/12 11:40', '+2h18'], ['OP301', 'INJ42', '05/01 18:40', '05/01 17:05', '−1h35'], ['OP276', 'INJ51', '28/11 06:00', '29/11 02:10', '+20h10']].map((r) => `<tr><td class="strong">${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td style="color:${r[4][0] === '+' ? 'var(--error-text)' : 'var(--success-text)'}">${r[4]}</td></tr>`).join('')}</tbody></table></div></div>`
  return `${crumbs([['Relatórios', 'relatorios'], ['Planejamento']])}
  ${head('Planejamento', 'Visualize e filtre os dados de planejamento de OPs.', `<button class="Btn Btn--sm" data-toast="Relatório exportado (simulação)">${I('download')}Exportar relatório</button>`)}
  <div class="Info" style="margin-bottom:24px">${I('info')}<span>A página de relatórios de planejamento apresenta exclusivamente os dados das Ordens de Produção finalizadas: quantidade, tempo e transições realizadas.</span></div>
  <div class="Bar2" style="justify-content:flex-end"><button class="Btn Btn--sm" data-toast="Filtros por período e máquina ficam fora deste protótipo">${I('filter')} Filtros</button></div>
  <div class="BigTabs" role="tablist">${[['quantidade', 'Quantidade'], ['tempo', 'Tempo'], ['transicoes', 'Transições']].map(([v, l]) => `<button class="${p.tab === v ? 'is-on' : ''}" data-xset="planTab" data-v="${v}" role="tab" aria-selected="${p.tab === v}">${l}</button>`).join('')}</div>
  <div class="BigPanel">${panel}</div>`
}
var MP = [['Resina PP Virgem', 30, '#2970ff'], ['Resina PS Virgem', 22, '#c11574'], ['Resina PP Offspec', 12, '#66c61c'], ['Resina PEAD', 11, '#15b79e'], ['Masterbatch', 13, '#f63d68'], ['Aditivo', 7, '#ef6820'], ['Resina PP Copolímero', 5, '#fdb022']]
function renderMateria() {
  const total = MP.reduce((a, b) => a + b[1], 0), mp = X.mp
  let a0 = -Math.PI / 2
  const slices = MP.map(([l, v, c], i) => {
    const a1 = a0 + v / total * Math.PI * 2, big = a1 - a0 > Math.PI ? 1 : 0
    const p = `M100 100 L${100 + 95 * Math.cos(a0)} ${100 + 95 * Math.sin(a0)} A95 95 0 ${big} 1 ${100 + 95 * Math.cos(a1)} ${100 + 95 * Math.sin(a1)} Z`
    a0 = a1
    return `<path d="${p}" fill="${c}" class="${mp.hover !== null && mp.hover !== i ? 'is-dim' : ''}" data-xmp="${i}"><title>${l}: ${v * 10} kg (${Math.round(v / total * 100)}%)</title></path>`
  }).join('')
  const steps = [['1º Montamos a formulação por Ordem de Produção', 'A partir dos apontamentos de matéria-prima nas Ordens de Produção, calculamos a composição de cada OP e montamos as formulações.'],
    ['2º Calculamos o peso transformado por Ordem de Produção', 'Multiplicamos a produção calculada pelo peso médio da peça e distribuímos pelo percentual de cada matéria-prima da formulação.'],
    ['3º Calculamos o consumo por matéria-prima', 'Somamos o peso transformado de todas as OPs finalizadas no período, por tipo de matéria-prima.']]
  const groups = { maquina: MACH_IDS.map((id, i) => [id, [100, 1200, 700, 450][i]]), op: allOps().filter((o) => o.st !== 'Planejada').slice(0, 4).map((o, i) => ['OP' + o.no, [320, 180, 610, 90][i]]), molde: MOLDS.slice(0, 4).map((m, i) => [m.id, [880, 410, 260, 300][i]]), sku: Object.keys(SKU_SHORT).slice(0, 4).map((k, i) => ['SKU ' + k, [520, 300, 610, 190][i]]) }[mp.tab]
  const tabLabel = { maquina: 'Máquina', op: 'OP', molde: 'Molde', sku: 'SKU' }[mp.tab]
  return `${crumbs([['Relatórios', 'relatorios'], ['Matéria-prima']])}
  ${head('Matéria-prima', 'Visualize as informações gerais das matérias-primas usadas.')}
  <div class="Bar2" style="justify-content:flex-end"><button class="Btn Btn--sm" data-toast="Filtros por período, máquina e SKU ficam fora deste protótipo">${I('filter')} Filtros <span class="FilterCount">3</span></button></div>
  <div class="Info" style="margin-bottom:24px">${I('info')}<span>O filtro de data fim e data início considera as OPs finalizadas no intervalo de tempo informado.</span></div>
  <section class="MpTop"><div class="MpTop__Head"><h2>Peso transformado por tipo de matéria-prima</h2><p>Confira o cálculo de peso transformado a partir da produção calculada e das formulações das OPs.</p></div>
    <div class="Pie"><svg viewBox="0 0 200 200" role="img" aria-label="Gráfico de pizza">${slices}</svg>
      <div class="Legend">${MP.map(([l, v, c], i) => `<button data-xmp="${i}" style="${mp.hover !== null && mp.hover !== i ? 'opacity:.4' : ''}"><i style="background:${c}"></i>${l} - ${v * 10} kg (${Math.round(v / total * 100)}%)</button>`).join('')}</div></div>
    <div class="Steps3">${steps.map(([t, d], i) => `<div><button data-xmpstep="${i}" aria-expanded="${mp.step === i}">${t}${I(mp.step === i ? 'chev-u' : 'chev-d', 'i')}</button>${mp.step === i ? `<p>${d}</p>` : ''}</div>`).join('')}</div></section>
  ${tabs('mpTab', [['maquina', 'Máquina'], ['op', 'OP'], ['molde', 'Molde'], ['sku', 'SKU']], mp.tab, 'Tabs--sm')}
  <h2 style="font-size:16px;font-weight:600;color:var(--text-900)">Peso transformado por ${tabLabel.toLowerCase()}</h2><p style="font-size:13px;color:var(--text-600);margin:4px 0 16px">Confira o consumo de cada tipo de matéria-prima de acordo com ${tabLabel === 'OP' ? 'as OPs' : `os ${tabLabel.toLowerCase()}s`}.</p>
  <div class="Card"><div class="Card__Head">${tabLabel} <span class="Count">${groups.length}</span></div><div class="Scroll"><table class="Tbl"><thead><tr><th style="width:40px"></th><th>${tabLabel}</th><th>Peso transformado</th><th></th></tr></thead><tbody>
    ${groups.map(([n, kg]) => { const open = mp.open[n]; return `<tr><td><button class="Expand" data-xmpopen="${n}" aria-label="${open ? 'Recolher' : 'Expandir'}">${I(open ? 'chev-u' : 'chev-d')}</button></td><td class="strong">${n}</td><td>${nf(kg)} kg</td><td></td></tr>
      ${open ? `<tr class="is-subhead"><td></td><td>Tipo de matéria-prima</td><td>Peso transformado</td><td>% do peso transformado</td></tr>${[['Resina PP', 0.7], ['Masterbatch', 0.2], ['Aditivo', 0.1]].map(([t, f]) => `<tr class="is-sub"><td></td><td>${t}</td><td>${nf(kg * f)} kg</td><td>${Math.round(f * 100)}%</td></tr>`).join('')}` : ''}` }).join('')}
  </tbody></table></div></div>`
}

/* ─── Administrativo ─── */
function renderAdmin() {
  return `${crumbs([['Administrativo']])}${head('Administrativo', "Gerencie o cadastro de usuários, SKU's, moldes, máquinas, motivos de parada e demais cadastros do sistema.")}
  ${navCards([['user', 'Usuários', 'Visualize, crie, edite, desative e redefina senha de usuários.'], ['grid', 'Produtos', 'Visualize, crie, edite e desative os produtos.'],
    ['mold', 'Moldes', 'Visualize, crie, edite e desative os moldes, com as cavidades de cada SKU.', 'moldes'], ['grid', 'Máquinas', 'Visualize, crie, edite e desative as máquinas.'],
    ['timer', 'Categorias e motivo de parada', 'Visualize, crie, edite e exclua as categorias e motivos de parada.'], ['tag', 'Categorias de máquina', 'Visualize, crie, edite e exclua as categorias de máquina.'],
    ['trash', 'Motivo refugo', 'Visualize, crie, edite e exclua os motivos de refugo.'], ['sparkle', 'Tipos de defeito de qualidade', 'Visualize, crie, edite e exclua os tipos de defeito de qualidade.'],
    ['wrench', 'Motivos de revisão de molde', 'Visualize, crie, edite e exclua os motivos de revisão de molde.'], ['hand', 'Motivos de ajuda', 'Visualize, crie, edite e exclua os motivos de solicitação de ajuda.'],
    ['box', 'Customização de embalagem', 'Visualize e personalize os campos de embalagem.', 'embalagem', true], ['users', 'Permissionamento', 'Controle as permissões de acesso a cada módulo do sistema.']])}`
}
function renderEmbalagem() {
  return `${crumbs([['Administrativo', 'admin'], ['Customização de embalagem']])}${head('Customização de embalagem', 'Visualize e personalize os campos de embalagem.')}
  <div class="FormWrap">${X.pack.map((p, i) => `<section class="PackCard"><h2>${p.t}</h2>
    <div class="Fld"><div class="Fld__Label">Nomenclatura do campo</div><input data-xpack="${i}" value="${esc(p.name)}" /></div>
    ${p.fixed ? '<p class="PackPreview">Campo obrigatório em todo apontamento de embalagem.</p>' : `${toggle('pack.show.' + i, 'Exibir campo.', '', p.show)}${p.show ? toggle('pack.req.' + i, 'Tornar obrigatório.', '', p.req) : ''}`}
  </section>`).join('')}
  <div class="Box" style="margin-bottom:24px"><h3 class="Box__Title" style="font-size:16px">Prévia no apontamento do operador</h3><div class="Form" style="margin:0">
    ${X.pack.filter((p) => p.show).map((p) => `<div class="Fld"><div class="Fld__Label"><span>${esc(p.name)}</span>${p.req ? '' : '<small>Opcional</small>'}</div><input placeholder="Inserir ${esc(p.name.toLowerCase())}" disabled /></div>`).join('')}</div></div>
  <div class="FormFoot"><button class="Btn" data-xgo="admin">Cancelar</button><button class="Btn Btn--primary" data-xsave="pack">Salvar</button></div></div>`
}

/* ─── Modais destas telas ─── */
function renderXModal() {
  const root = $('#modal-root'), md = X.modal
  if (!md) { root.innerHTML = ''; return }
  const box = (title, text, body, foot, cls = '') => `<div class="Overlay" data-xclose-bg><div class="Modal ${cls}" role="dialog" aria-modal="true" aria-labelledby="xmt">
    <div class="Modal__Head"><h2 class="Modal__Title" id="xmt">${title}</h2><button class="Modal__Close" data-xclose aria-label="Fechar">${I('x', 'i')}</button></div>
    ${text ? `<p class="Modal__Text">${text}</p>` : ''}${body}<div class="Modal__Foot">${foot}</div></div></div>`
  const cancel = (l = 'Cancelar') => `<button class="Btn Btn--ghost-brand" data-xclose>${l}</button>`
  let html = ''
  if (md.kind === 'iniciar') {
    const m = machine(), ops = m.planned.filter((o) => STATE.planSel.includes(o.no)), mold = moldById(ops[0]?.mold)
    const notes = ops.filter((o) => OBS[o.no])
    const q = (k, l) => `<p class="Q">${l}</p><div class="RadioRow">${['sim', 'nao'].map((v) => `<button type="button" class="${md.ans[k] === v ? 'is-on' : ''}" data-xans="${k}" data-v="${v}"><span class="Radio"></span>${v === 'sim' ? 'Sim' : 'Não'}</button>`).join('')}</div>`
    html = box('Iniciar OP', 'Informe abaixo as especificações para iniciar uma ou múltiplas Ordens de Produção (OP).',
      `${notes.map((o) => `<div class="Info" style="margin-bottom:16px">${I('info')}<span><b>OP${o.no}:</b> ${esc(OBS[o.no])}</span></div>`).join('')}
      ${q('maq', 'Máquina está correta?')}${q('molde', 'Molde está correto?')}${q('mp', 'Matéria-prima está correta?')}${q('setup', 'Setup está correto?')}${q('cav', 'Todas as cavidades ativas?')}
      ${md.ans.cav === 'nao' && mold ? fld('ini.cav', `Selecionar as cavidades inativas do molde ${mold.id}`, ms('ini.cav', rangeN(1, mold.cav).map((n) => ({ v: n, l: n })), 'Selecione as cavidades', { grid: true })) : ''}
      ${fld('ini.desc', 'Descrição do motivo', `<textarea data-xf="ini.desc" placeholder="Adicione uma descrição">${esc(F('ini.desc'))}</textarea>`, { opt: true })}`,
      `${cancel()}<button class="Btn Btn--primary" data-xok="iniciar">${ops.length > 1 ? `Iniciar ${ops.length} OPs` : 'Iniciar OP'}</button>`, 'Modal--scroll')
  } else if (md.kind === 'ajudaNew' || md.kind === 'ajudaEdit') {
    html = box(md.kind === 'ajudaNew' ? 'Solicitar ajuda' : 'Editar ajuda', 'Informe abaixo as especificações para realizar uma solicitação de ajuda.',
      `<div class="Fld ${X.errors['h.mot'] ? 'is-error' : ''}"><div class="Fld__Label">Motivo</div><select data-xf="h.mot"><option value="">Selecione o motivo</option>${HELP_REASONS.map((r) => `<option ${F('h.mot') === r ? 'selected' : ''}>${r}</option>`).join('')}</select>${X.errors['h.mot'] ? `<p class="Fld__Err">${X.errors['h.mot']}</p>` : ''}</div>
      <div class="Fld"><div class="Fld__Label"><span>Observação</span><small>Opcional</small></div><textarea data-xf="h.obs" placeholder="Adicione a observação">${esc(F('h.obs'))}</textarea></div>`,
      `${cancel()}<button class="Btn Btn--primary" data-xok="ajuda">Concluir</button>`)
  } else if (md.kind === 'ajudaFinish' || md.kind === 'ajudaCancel') {
    const fin = md.kind === 'ajudaFinish'
    html = box(fin ? 'Finalizar ajuda' : 'Cancelar ajuda', fin ? 'Descreva como a solicitação foi resolvida.' : 'Informe o motivo do cancelamento da solicitação.',
      `<div class="Fld"><div class="Fld__Label"><span>${fin ? 'Solução' : 'Motivo'}</span><small>Opcional</small></div><textarea data-xf="h.sol" placeholder="Adicione uma descrição">${esc(F('h.sol'))}</textarea></div>`,
      `${cancel('Voltar')}<button class="Btn ${fin ? 'Btn--primary' : 'Btn--danger'}" data-xok="${md.kind}">${fin ? 'Finalizar' : 'Cancelar ajuda'}</button>`)
  } else if (md.kind === 'moldMaint' || md.kind === 'moldBack') {
    const m = moldById(X.moldId), go = md.kind === 'moldMaint'
    html = box(go ? `Enviar ${m.id} para manutenção?` : `Retornar ${m.id} da manutenção?`, go ? 'O molde fica indisponível para novas OPs e o monitoramento em tempo real é pausado até o retorno.' : 'O molde volta a ficar disponível para novas OPs, com uma nova revisão registrada.', '',
      `${cancel()}<button class="Btn Btn--primary" data-xok="${md.kind}">${go ? 'Enviar para manutenção' : 'Retornar'}</button>`)
  } else if (md.kind === 'hist') {
    const s = STOPS.find((x) => x.id === X.edit.id), parts = s.parts.length ? s.parts : X.edit.parts
    let acc = 0
    html = box('Histórico de atividades', `Informações do apontamento realizado por <b>${HIST[md.i].split(' - ')[1]}</b> em <b>${HIST[md.i].split(' - ')[0]}</b>.`,
      parts.map((p, i) => { const a = acc; acc += p.min; return `<div class="HistItem"><div class="SplitBar" style="height:28px;max-width:200px"><span class="c${i % 4}" style="flex:1">Parada ${i + 1}</span></div>
        <span>${clock(s.start + a)} até ${clock(s.start + acc)}</span><div class="Kv2">Categoria: <span class="Tag">${p.cat || '—'}</span></div><div class="Kv2">Motivo da parada: <span class="Tag">${p.mot || '—'}</span></div>${p.desc ? `<p>${esc(p.desc)}</p>` : ''}</div>` }).join(''),
      `${cancel('Fechar')}<button class="Btn Btn--primary" data-xclose>Ok</button>`, 'Modal--scroll')
  }
  root.innerHTML = html
}
function confirmX(kind) {
  const md = X.modal
  if (kind === 'iniciar') { X.modal = null; renderXModal(); startPlanned(); return render() }
  if (kind === 'ajuda') {
    if (!F('h.mot')) { X.errors = { 'h.mot': 'Selecione o motivo.' }; return renderXModal() }
    const list = HELPS[STATE.machineId]
    if (md.kind === 'ajudaNew') { list.unshift({ id: Date.now(), user: 'Rodrigo Galvez', date: new Date().toLocaleDateString('pt-BR'), motivo: F('h.mot'), obs: F('h.obs'), status: 'aberta' }); toast(`Ajuda solicitada na ${STATE.machineId} · o líder foi notificado`) }
    else { Object.assign(list.find((h) => h.id === md.id), { motivo: F('h.mot'), obs: F('h.obs') }); toast('Solicitação de ajuda atualizada') }
  } else if (kind === 'ajudaFinish') { Object.assign(HELPS[STATE.machineId].find((h) => h.id === md.id), { status: 'finalizada', sol: F('h.sol') }); toast('Solicitação de ajuda finalizada') }
  else if (kind === 'ajudaCancel') { HELPS[STATE.machineId] = HELPS[STATE.machineId].filter((h) => h.id !== md.id); toast('Solicitação de ajuda cancelada') }
  else if (kind === 'moldMaint' || kind === 'moldBack') {
    const m = moldById(X.moldId); m.maint = kind === 'moldMaint'
    if (!m.maint) { m.revs += 1; m.since = 0; m.active = m.cav }
    toast(m.maint ? `${m.id} enviado para manutenção` : `${m.id} de volta à operação · revisão ${m.revs} registrada`)
  }
  X.errors = {}; X.modal = null; renderXModal(); render()
}

/* ─── Eventos ─── */
function setFlag(key, v) {
  if (key === 'opsFilter') X.opsFilter = v
  else if (key === 'opTab') X.opTab = v
  else if (key === 'opOrder') X.opOrder = v
  else if (key === 'stopsFilter') X.stopsFilter = v
  else if (key === 'moldsChart') X.moldsChart = v
  else if (key === 'moldsClose') X.moldsClose = v
  else if (key === 'moldsHist') X.moldsHist = v
  else if (key === 'oeePeriod') X.oee.period = v
  else if (key === 'oeeTab') X.oee.tab = v
  else if (key === 'oeeBy') X.oee.by = v
  else if (key === 'planTab') X.plan.tab = v
  else if (key === 'planBy') X.plan.by = v
  else if (key === 'mpTab') X.mp.tab = v
}
function extClick(e) {
  if (e.target.matches('[data-xclose-bg]')) { X.modal = null; X.errors = {}; renderXModal(); return true }
  if (e.target.matches('[data-xdrawer-bg]')) { X.drawer = false; renderDrawer(); return true }
  const t = e.target.closest('button, a, [data-xmp]')
  if (!t) { if (X.ms) { X.ms = null; X.modal ? renderXModal() : render(); return true } return false }
  const d = t.dataset
  const inModal = !!t.closest('.Modal') && X.modal
  const rerender = () => (inModal ? renderXModal() : render())
  if (d.xclose !== undefined) { X.modal = null; X.errors = {}; renderXModal(); return true }
  if (d.xdrawer !== undefined) { X.drawer = true; renderDrawer(); return true }
  if (d.xms) { X.ms = X.ms === d.xms ? null : d.xms; rerender(); return true }
  if (d.xopt) {
    const key = d.xopt, raw = d.v, v = /^\d+$/.test(raw) && (key.includes('.cav') || key === 'ini.cav') ? +raw : raw
    let cur = key.includes('.sub.') ? subRef(key) : arr(key)
    const has = cur.map(String).includes(String(v))
    cur = d.single ? (has ? [] : [v]) : has ? cur.filter((x) => String(x) !== String(v)) : [...cur, v]
    if (key.includes('.sub.')) subSet(key, cur); else X.f[key] = cur
    if (d.single) X.ms = null
    if (key === 'o.moldes') onOpMold()
    if (key.startsWith('o.sub.') && key.endsWith('.sku')) syncOpProducts()
    rerender(); return true
  }
  if (X.ms && !t.closest('.Ms')) X.ms = null
  if (d.xtoggle) {
    const k = d.xtoggle
    if (k.startsWith('pack.')) { const [, f, i] = k.split('.'); X.pack[+i][f] = !X.pack[+i][f]; if (f === 'show' && !X.pack[+i].show) X.pack[+i].req = false }
    else { X.f[k] = !F(k, false); if (k === 'o.multi') { if (X.f[k]) onOpMold(true); syncOpProducts() } }
    render(); if (k.startsWith('o.')) updateCalc(); return true
  }
  if (d.xsubadd) { X.f[d.xsubadd + '.subs'].push({ cav: [], sku: [] }); render(); return true }
  if (d.xsubdel) { X.f[d.xsubdel + '.subs'].splice(+d.i, 1); syncOpProducts(); render(); return true }
  if (d.xgo) { stopLive(); xgo(d.xgo, d.xid); return true }
  if (d.xset) { setFlag(d.xset, d.v); render(); return true }
  if (d.xsave) { ({ op: saveOp, mold: saveMold, stop: saveStop, pack: () => { toast('Campos de embalagem salvos · o operador já vê os novos nomes'); xgo('admin') } })[d.xsave](); return true }
  if (d.xmodal) {
    X.errors = {}
    X.modal = { kind: d.xmodal, id: d.xid ? +d.xid : null }
    if (d.xmodal === 'ajudaEdit') { const h = HELPS[STATE.machineId].find((x) => x.id === +d.xid); X.f['h.mot'] = h.motivo; X.f['h.obs'] = h.obs }
    else { X.f['h.mot'] = ''; X.f['h.obs'] = ''; X.f['h.sol'] = '' }
    renderXModal(); return true
  }
  if (d.xok) { confirmX(d.xok); return true }
  if (d.xans) { X.modal.ans[d.xans] = d.v; if (d.v === 'sim' && d.xans === 'cav') X.f['ini.cav'] = []; renderXModal(); return true }
  if (d.xstopopen) { X.stopsOpen[d.xstopopen] = !X.stopsOpen[d.xstopopen]; render(); return true }
  if (d.xstopdel) { const i = STOPS.findIndex((s) => s.id === d.xstopdel); const s = STOPS.splice(i, 1)[0]; toast(`Parada da ${s.m} excluída`); render(); return true }
  if (d.xsplit !== undefined) {
    const s = STOPS.find((x) => x.id === X.edit.id), parts = X.edit.parts, used = parts.reduce((a, p) => a + p.min, 0)
    if (used < s.total) parts.push({ min: s.total - used, cat: '', mot: '', desc: '' })
    else { const last = parts[parts.length - 1], half = Math.floor(last.min / 2); last.min -= half; parts.push({ min: half, cat: '', mot: '', desc: '' }) }
    render(); return true
  }
  if (d.xpartdel) { const p = X.edit.parts; p.splice(+d.xpartdel, 1); render(); return true }
  if (d.xhist) { X.modal = { kind: 'hist', i: +d.xhist }; renderXModal(); return true }
  if (d.xmoldopen) { X.moldExpanded[d.xmoldopen] = !X.moldExpanded[d.xmoldopen]; render(); return true }
  if (d.xacc) { X.acc[d.xacc] = !X.acc[d.xacc]; render(); return true }
  if (d.xmp !== undefined) { X.mp.hover = X.mp.hover === +d.xmp ? null : +d.xmp; render(); return true }
  if (d.xmpstep) { X.mp.step = X.mp.step === +d.xmpstep ? -1 : +d.xmpstep; render(); return true }
  if (d.xmpopen) { X.mp.open[d.xmpopen] = !X.mp.open[d.xmpopen]; render(); return true }
  if (d.go || d.open) { stopLive(); X.drawer = false; renderDrawer() }
  return false
}
function subRef(key) { const [p, , i, f] = key.split('.'); return X.f[p + '.subs'][+i][f] }
function subSet(key, v) { const [p, , i, f] = key.split('.'); X.f[p + '.subs'][+i][f] = v }
function onOpMold(force) {
  const mold = moldById(arr('o.moldes')[0]); if (!mold) return
  if (mold.subs.length > 1 && (force || !F('o.multi', false))) { X.f['o.multi'] = true }
  if (F('o.multi', false)) X.f['o.subs'] = mold.subs.map((s) => ({ cav: s.cav.filter((n) => n <= mold.cav), sku: [s.sku] }))
  else X.f['o.produtos'] = [...new Set(mold.subs.map((s) => s.sku))]
  syncOpProducts()
}
function syncOpProducts() { if (F('o.multi', false) && X.f['o.subs']) X.f['o.produtos'] = [...new Set(X.f['o.subs'].flatMap((s) => s.sku))] }

document.addEventListener('input', (e) => {
  const t = e.target
  if (t.dataset.xf) {
    X.f[t.dataset.xf] = t.value
    if (X.errors[t.dataset.xf]) { delete X.errors[t.dataset.xf]; const f = t.closest('.Fld'); if (f) { f.classList.remove('is-error'); const er = f.querySelector('.Fld__Err'); if (er) er.remove() } }
    if (t.dataset.xf.startsWith('o.')) updateCalc()
  }
  if (t.dataset.xpack) X.pack[+t.dataset.xpack].name = t.value
  if (t.dataset.xpart && t.dataset.k === 'desc') X.edit.parts[+t.dataset.xpart].desc = t.value
})
document.addEventListener('change', (e) => {
  const t = e.target
  if (t.dataset.xrr !== undefined) render()
  if (t.dataset.xpack) render()
  if (t.dataset.xpart && t.dataset.k !== 'desc') {
    const p = X.edit.parts[+t.dataset.xpart]; p[t.dataset.k] = t.value
    if (t.dataset.k === 'cat') p.mot = ''
    delete X.errors['pc' + t.dataset.xpart]; delete X.errors['pm' + t.dataset.xpart]; render()
  }
  if (t.dataset.xpartend !== undefined) {
    const i = +t.dataset.xpartend, s = STOPS.find((x) => x.id === X.edit.id), parts = X.edit.parts
    const [h, m] = t.value.split(':').map(Number); let end = h * 60 + m - s.start; if (end < 0) end += 1440
    const before = parts.slice(0, i).reduce((a, p) => a + p.min, 0), after = parts.slice(i + 1).reduce((a, p) => a + p.min, 0)
    parts[i].min = Math.max(1, Math.min(s.total - before - after, end - before))
    render()
  }
})
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return
  if (X.ms) { X.ms = null; X.modal ? renderXModal() : render() } else if (X.modal) { X.modal = null; renderXModal() } else if (X.drawer) { X.drawer = false; renderDrawer() }
})

/* ─── Integração com o script principal ─── */
window.VIEWS = {
  ops: renderOps, opNew: renderOpNew, opDetail: renderOpDetail,
  paradas: renderParadasPage, paradaEdit: renderParadaEdit,
  moldes: renderMoldes, moldeNew: renderMoldeNew, molde: renderMolde,
  relatorios: renderRelatorios, oee: renderOee, manutencao: renderManutencao, planejamento: renderPlanejamento, materia: renderMateria,
  admin: renderAdmin, embalagem: renderEmbalagem,
}
function afterRender() {
  renderSide(); renderDrawer()
  $('#view').classList.toggle('is-hero', STATE.view === 'oee')
  if (STATE.view === 'molde') { if (!X.live.timer) startLive() } else stopLive()
}
function initRoute(params) {
  const tela = params.get('tela')
  if (!tela || tela === 'maquina') return
  if (tela === 'moldeNew') startMoldForm()
  if (tela === 'opNew') startOpForm()
  if (tela === 'molde' && params.get('id')) X.moldId = params.get('id')
  if (window.VIEWS[tela]) STATE.view = tela
}
