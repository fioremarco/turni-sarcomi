window.__adminMain = async function(env){
const DAYS = ['Lunedì','Martedì','Mercoledì','Giovedì','Venerdì','Sabato','Domenica'];
const CATS = [
  {id:'chirurghi', label:'Chirurghi'},
  {id:'specializzandi', label:'Specializzandi'},
  {id:'datamanager', label:'Personale di supporto'}
];
const DEFAULT_STAFF = [
  {id:'gronchi', name:'Gronchi', cat:'chirurghi', rot:'', manualTmsBacklog:0},
  {id:'fiore', name:'Fiore', cat:'chirurghi', rot:'', manualTmsBacklog:0},
  {id:'colombo', name:'Colombo', cat:'chirurghi', rot:'', manualTmsBacklog:0},
  {id:'radaelli', name:'Radaelli', cat:'chirurghi', rot:'', manualTmsBacklog:0},
  {id:'callegaro', name:'Callegaro', cat:'chirurghi', rot:'', manualTmsBacklog:0},
  {id:'baia', name:'Baia', cat:'chirurghi', rot:'', manualTmsBacklog:0},
  {id:'tammaro', name:'Tammaro', cat:'chirurghi', rot:'', manualTmsBacklog:0},
  {id:'ferrari', name:'Ferrari', cat:'chirurghi', rot:'', manualTmsBacklog:0},
  {id:'abbondio', name:'Abbondio', cat:'specializzandi', rot:'', manualCat1:0, manualCat2:0},
  {id:'stella', name:'Stella', cat:'specializzandi', rot:'', manualCat1:0, manualCat2:0},
  {id:'sharma', name:'Sharma', cat:'specializzandi', rot:'', manualCat1:0, manualCat2:0},
  {id:'tappari', name:'Tappari', cat:'specializzandi', rot:'', manualCat1:0, manualCat2:0},
  {id:'salvatore', name:'Salvatore', cat:'datamanager', rot:''},
  {id:'carotenuto', name:'Carotenuto', cat:'datamanager', rot:''},
  {id:'segato', name:'Segato', cat:'datamanager', rot:''}
];
const DEFAULT_RULES = [
  {id:'r1', staffId:'radaelli', day:3, text:'Tumor Board'},
  {id:'r2', staffId:'colombo', day:0, text:'TiCuro'}
];
const COLOR_RULES = [
  {key:'sala', match:['sala','stanza','ambulatorio','robotica','solventi','pediatria'], bg:'#e8eefc', fg:'#000000', label:'Attività chirurgica / sala'},
  {key:'reper', match:['reperibilità','guardia'], bg:'#fdecd8', fg:'#000000', label:'Reperibilità / guardia'},
  {key:'assente', match:['assente','permesso','ferie','malattia','off','congedo'], bg:'#fbe2e2', fg:'#000000', label:'Assenza / permesso'},
  {key:'riun', match:['riunione','meeting','congresso','tumor board','tms','corso','lezione','teleconference','programmazione'], bg:'#efe6fb', fg:'#000000', label:'Riunioni / formazione'},
  {key:'reparto', match:['reparto','giro','medicazioni','visite','prericoveri','ticuro'], bg:'#e2f4ea', fg:'#000000', label:'Reparto / attività cliniche'},
  {key:'smart', match:['smart-working','presente'], bg:'#eef0f4', fg:'#000000', label:'Presenza / smart-working'}
];
const FIXED_PALETTE = [
  {name:'Blu · sala/chirurgia', hex:'#e8eefc'},
  {name:'Arancio · reperibilità/guardia', hex:'#fdecd8'},
  {name:'Rosso · assenza/permesso', hex:'#fbe2e2'},
  {name:'Viola · riunioni/formazione', hex:'#efe6fb'},
  {name:'Verde · reparto/clinica', hex:'#e2f4ea'},
  {name:'Grigio · presenza', hex:'#eef0f4'},
  {name:'Grigio neutro · altro', hex:'#eef1f6'},
  {name:'Giallo', hex:'#fdf3c4'},
  {name:'Ciano', hex:'#d6f3f3'},
  {name:'Rosa', hex:'#fbe0ee'}
];
const VAR_TO_HEX = {'var(--c-sala-bg)':'#e8eefc','var(--c-reper-bg)':'#fdecd8','var(--c-assente-bg)':'#fbe2e2','var(--c-riun-bg)':'#efe6fb','var(--c-reparto-bg)':'#e2f4ea','var(--c-smart-bg)':'#eef0f4','var(--c-default-bg)':'#eef1f6'};
const DEFAULT_TURNO_TEXTS = [
  'Sala 8-15 Primo Op','Sala 15-18 Primo Op','Sala 8-15 Supporto','Sala 15-18 Supporto',
  'Stanza 3 mattino','Stanza 3 pomeriggio','Sala Plastici','Sala aggiuntiva','Sala Pre TUC','Sala ORL','Sala Robotica',
  'TiCuro','Ambulatorio','Reparto','Giro Sarcomi','Giro Sarc e Referti MDT','Prericoveri','Visite','Visite Studi -SARVeillance',
  'Medicazioni St. M 14-16','Medicazioni St. R 13-16','Programmazione','Reperibilità Reparto','Guardia','Guardia notte','Smonto notte',
  'Tumor Board','Riunione RESAR','Meeting Gangeri 900-1030','Congresso','Teleconference','Commissione Bando',
  'Attività esterna (Galeazzi)','Attività esterna (Pini)','TMS','Lezione','Smart-Working','Presente','Assente','Permesso','Giorno OFF','DHC'
];
const ITALIAN_MONTHS = ['Gennaio','Febbraio','Marzo','Aprile','Maggio','Giugno','Luglio','Agosto','Settembre','Ottobre','Novembre','Dicembre'];
const ITALIAN_MONTHS_SHORT = ['Gen','Feb','Mar','Apr','Mag','Giu','Lug','Ago','Set','Ott','Nov','Dic'];
const DEFAULT_TMS_RAW = [
  ['2025-01','fiore',true],['2025-02','colombo',false],['2025-03','radaelli',false],['2025-04','callegaro',false],
  ['2025-05','baia',false],['2025-06','gronchi',false],['2025-07','fiore',false],['2025-08','colombo',false],
  ['2025-09','radaelli',false],['2025-10','callegaro',false],['2025-11','baia',false],['2025-12','gronchi',false],
  ['2026-01','fiore',false],['2026-02','colombo',false],['2026-03','radaelli',false],['2026-04','callegaro',false],
  ['2026-05','baia',false],['2026-06','gronchi',false],['2026-07','fiore',false],['2026-08','colombo',false],
  ['2026-09','radaelli',false],['2026-10','callegaro',false],['2026-11','baia',false],['2026-12','gronchi',false],
  ['2027-01','radaelli',false],['2027-02','callegaro',false],['2027-03','baia',false],['2027-04','gronchi',false],
  ['2027-05','fiore',false],['2027-06','colombo',false],['2027-07','radaelli',false],['2027-08','callegaro',false],
  ['2027-09','baia',false],['2027-10','gronchi',false],['2027-11','radaelli',false],['2027-12','callegaro',false],
  ['2028-01','baia',false],['2028-02','gronchi',false],['2028-03','fiore',false],['2028-04','colombo',false],
  ['2028-05','radaelli',false],['2028-06','callegaro',false],['2028-07','baia',false],['2028-08','gronchi',false]
];
const DEFAULT_TMS = DEFAULT_TMS_RAW.map(([month,staffId,completato])=>({id:month, month, staffId, completato}));
// Schema predefinito dei turni-tipo degli specializzandi (allineato allo schema usato nell'app dall'utente, 25/10/2026):
// per ogni ruolo, per ciascun giorno della settimana, l'elenco dei turni ([] = nessun turno quel giorno).
// L'ordine dei 7 giorni è lo stesso di DAYS (Lun→Dom). "Sala*" il sabato = un solo specializzando tra
// Charlie e Sierra dovrebbe effettivamente farla: l'app applica il testo letterale a entrambi se assegnati,
// va corretto a mano in griglia se serve.
const SPEC_ROLES = [
  {id:'alfa', label:'Alfa', group:'Chirurgia Generale', days:[['Giro Reparto'],['Giro Reparto'],['Giro Reparto'],['Giro Reparto'],['Giro Reparto'],['Giro Reparto'],['Giro Reparto']]},
  {id:'bravo', label:'Bravo', group:'Chirurgia Generale', days:[['Ambulatorio'],['Ambulatorio'],['Ambulatorio'],['Ambulatorio','MDT'],['Ambulatorio'],[],[]]},
  {id:'charlie', label:'Charlie', group:'Chirurgia Generale', days:[['Sala'],['Jolly','Prericoveri'],['Sala'],['Jolly','Prericoveri'],['Jolly','Prericoveri'],['Sala'],[]]},
  {id:'delta', label:'Delta', group:'Chirurgia Generale', days:[['Jolly','Prericoveri','Amb AG'],['Sala'],['Jolly','Medicazioni','Prericoveri','Amb AG'],['Sala'],['Sala'],[],[]]},
  {id:'sierra', label:'Sierra', group:'Ortopedia', days:[['Reparto','Prericoveri'],['Reparto','Prericoveri','Medicazioni'],['Reparto','Prericoveri','Medicazioni'],['Reparto','Prericoveri'],['Reparto','Prericoveri'],['Sala'],[]]},
  {id:'tango', label:'Tango', group:'Ortopedia', days:[['Sala'],['Sala'],['Sala'],['Sala'],['Sala'],[],[]]}
];

let staff = [], rules = [], entries = {}, currentMonday = getMonday(new Date());
let roleAssignments = {}; // {roleId: staffId} per la settimana attualmente visualizzata
let roleSchedules = {};   // personalizzazioni dei turni-tipo per la settimana visualizzata: {roleId: [[testi lun],[testi mar],...]}
let specTemplate = {};    // schema predefinito personalizzato (valido per tutte le settimane): stesso formato di roleSchedules
let absenceCounters = {};
let turnoLibrary = [], tms = [];
let currentFilter = 'tutti';
let paletteFilter = 'tutti';
let openGridColorPicker = null; // {staffId, day, idx} del turno in griglia con il selettore colore aperto, o null
let dragSource = null; // {staffId, day, idx} del turno attualmente trascinato (solo se proviene dalla griglia), o null se dalla libreria
document.addEventListener('dragend', ()=>{ dragSource = null; });
const CAT_SHORT = {chirurghi:'Chir', specializzandi:'Spec', datamanager:'Sup'};
function catLabelFor(categories){
  if(!categories || categories.length===0 || categories.length>=CATS.length) return 'Tutti';
  return categories.map(c=>CAT_SHORT[c]||c).join('+');
}
function paletteSortIndex(hex){
  const i = FIXED_PALETTE.findIndex(p=>p.hex.toLowerCase()===String(hex).toLowerCase());
  return i===-1 ? FIXED_PALETTE.length : i;
}

function getMonday(d){ d = new Date(d); const day = d.getDay(); const diff = d.getDate() - day + (day===0?-6:1); d.setDate(diff); d.setHours(0,0,0,0); return d; }
function fmt(d){ return d.toLocaleDateString('it-IT',{day:'2-digit',month:'2-digit'}); }
function isoDate(d){ return d.toISOString().slice(0,10); }
function weekKey(monday){ return 'week:'+isoDate(monday); }
function addDays(d,n){ const nd=new Date(d); nd.setDate(nd.getDate()+n); return nd; }
function monthStr(d){ return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0'); }
function addMonths(ms,n){ const [y,m]=ms.split('-').map(Number); const d=new Date(y, m-1+n, 1); return monthStr(d); }
function monthLabel(ms){ const [y,m]=ms.split('-').map(Number); return ITALIAN_MONTHS[m-1]+' '+y; }
function monthLabelShort(ms){ const [y,m]=ms.split('-').map(Number); return ITALIAN_MONTHS_SHORT[m-1]+String(y).slice(2); }
function referenceMonth(){ return monthStr(currentMonday); } // mese di riferimento TMS = mese della settimana visualizzata, non la data reale di oggi

async function loadKey(key, def){
  try{ const r = await window.storage.get(key, false); if(r && r.value) return JSON.parse(r.value); return def; }
  catch(e){ return def; }
}
async function saveKey(key, value){
  try{ await window.storage.set(key, JSON.stringify(value), false); showStatus(); }
  catch(e){ console.error('Errore salvataggio', e); }
}
let statusTimer;
function showStatusMsg(msg){
  const s = document.getElementById('status');
  s.textContent = msg;
  s.classList.add('show');
  clearTimeout(statusTimer);
  statusTimer = setTimeout(()=>{ s.classList.remove('show'); s.textContent = 'Salvato'; }, Math.min(15000, 2500 + String(msg).length*60));  // i messaggi lunghi restano più a lungo
}
function showStatus(){ showStatusMsg('Salvato'); }

function colorFor(text){
  const t = text.toLowerCase();
  for(const c of COLOR_RULES){ if(c.match.some(k=>t.includes(k))) return c; }
  return {bg:'#eef1f6', fg:'#000000'};
}
// Prima parola del turno ("Sala", "Permesso", "Giro"…): decide il colore, coerente con la Libreria turni.
function firstWord(text){ return String(text||'').trim().toLowerCase().split(/[\s\-–—·.,;:\/()]+/).filter(Boolean)[0] || ''; }
function libFirstWordColor(text){
  const fw = firstWord(text); if(!fw) return null;
  const cnt = {}; let best = null, bn = 0;
  turnoLibrary.forEach(l=>{
    if(firstWord(l.text)!==fw || !l.bg) return;
    const k = String(l.bg).toLowerCase(); cnt[k] = (cnt[k]||0)+1;      // se la libreria ha più colori per la stessa parola vince il più usato
    if(cnt[k]>bn){ bn = cnt[k]; best = {bg:l.bg, fg:l.fg}; }
  });
  return best;
}
function colorForPill(text){
  const hit = turnoLibrary.find(l=> l.text.trim().toLowerCase() === text.trim().toLowerCase());
  if(hit) return {bg:hit.bg, fg:hit.fg};                // 1) nome identico a un turno della libreria
  return libFirstWordColor(text) || colorFor(text);     // 2) stessa prima parola di un turno della libreria; 3) regole per parola chiave
}
// --- Modello riga turno: ogni riga in entries[staffId][day] è un oggetto {t:testo, c:coloreForzato|null}.
// c=null significa "colore automatico" (segue la libreria/le regole keyword e si aggiorna da solo).
// c=hex significa "colore fissato" (scelto manualmente, oppure ereditato per non perderlo modificando il testo).
function lineText(line){ return (line && typeof line==='object') ? (line.t||'') : String(line||''); }
function lineColorOverride(line){ return (line && typeof line==='object' && line.c) ? line.c : null; }
function makeLine(text, color){ return {t:text, c: color||null}; }
function colorForCellLine(line){
  const override = lineColorOverride(line);
  if(override) return {bg:override, fg:'#000000'};
  return colorForPill(lineText(line));
}
function normalizeDayLines(arr){
  return (arr||[]).map(l=> (l && typeof l==='object') ? (l.r ? {t:lineText(l), c:lineColorOverride(l), r:l.r} : {t:lineText(l), c:lineColorOverride(l)}) : {t:String(l), c:null});
}
function normalizeEntries(ent){
  const out = {};
  Object.keys(ent||{}).forEach(staffId=>{
    const days = ent[staffId] || [[],[],[],[],[],[],[]];
    out[staffId] = [0,1,2,3,4,5,6].map(d=> normalizeDayLines(days[d]));
  });
  return out;
}
// Due testi sono considerati "la stessa voce" (variazione minima, es. aggiunta di un orario) se uno
// dei due è un prefisso dell'altro: in tal caso il colore già mostrato viene mantenuto di default.
function isRelatedText(oldText, newText){
  const a = String(oldText||'').trim().toLowerCase();
  const b = String(newText||'').trim().toLowerCase();
  if(!a || !b) return false;
  return a===b || a.startsWith(b) || b.startsWith(a);
}

// Elenco del personale "effettivo" per una determinata settimana: una persona rimossa dal personale
// continua comunque a comparire in qualunque settimana (bozza o pubblicata) in cui ha turni registrati,
// così la rimozione non fa mai sparire dati già inseriti; sparisce solo dalle settimane vuote per lei/lui
// da quel momento in poi. Allo stesso modo chi viene aggiunto oggi non compare retroattivamente nelle
// settimane precedenti alla sua aggiunta, a meno che non vi abbia già dei dati.
// Finestra di servizio di ciascuna persona: "from" = primo giorno ai turni, "to" = ultimo giorno (inclusi). Vuoti = sempre / ancora in servizio.
// Senza "from" vale la vecchia regola (data in cui è stata aggiunta).
function todayLocalIso(){ return ymdLocal(new Date()); }
function staffGone(s){ return !!(s.removed || (s.to && s.to < todayLocalIso())); }      // uscita già avvenuta
function staffInWeek(s, monday){
  const mon = ymdLocal(monday), sun = ymdLocal(addDays(monday,6));
  if(s.from){ if(s.from > sun) return false; }
  else if(s.addedAt && isoDate(monday) < s.addedAt) return false;
  if(s.to && s.to < mon) return false;
  return true;
}
function windowLabel(s){
  const f = x=> x.slice(8,10)+'/'+x.slice(5,7)+'/'+x.slice(0,4), t = todayLocalIso();
  if(s.removed && !s.to) return 'rimosso';
  if(s.to && s.to < t) return 'uscito il '+f(s.to);
  if(s.from && s.from > t) return 'entra il '+f(s.from)+(s.to?' · esce il '+f(s.to):'');
  if(s.to) return 'in servizio fino al '+f(s.to);
  return 'in servizio';
}
function rosterForWeek(monday, weekEntries){
  return staff.filter(s=>{
    const arr = weekEntries && weekEntries[s.id];
    const hasData = !!(arr && arr.some(day=>(day||[]).length>0));
    if(hasData) return true;
    if(s.removed && !s.to) return false;
    return staffInWeek(s, monday);
  });
}

async function init(){
  staff = await loadKey('staff', DEFAULT_STAFF);
  let staffFixed = false;
  staff.forEach(s=>{ if(s.rot && s.rot.startsWith('Guardie:')){ s.rot=''; staffFixed = true; } });
  staff.forEach(s=>{ if(s.cat==='chirurghi' && typeof s.manualTmsBacklog==='undefined'){ s.manualTmsBacklog=0; staffFixed=true; } });
  if(staffFixed) await saveKey('staff', staff);
  rules = await loadKey('rules', DEFAULT_RULES);
  specTemplate = await loadKey('specTemplate', {});
  let lib = await loadKey('turnoLibrary', null);
  if(!lib){
    lib = DEFAULT_TURNO_TEXTS.map((t,i)=>{ const c = colorFor(t); return {id:'t'+i, text:t, bg:c.bg, fg:c.fg, categories:CATS.map(c=>c.id)}; });
    await saveKey('turnoLibrary', lib);
  }
  let libFixed = false;
  lib.forEach(item=>{
    if(item.bg && item.bg.startsWith('var(')){ item.bg = VAR_TO_HEX[item.bg] || '#eef1f6'; libFixed = true; }
    if(item.fg !== '#000000'){ item.fg = '#000000'; libFixed = true; }
    if(!item.categories || item.categories.length===0){ item.categories = CATS.map(c=>c.id); libFixed = true; }
  });
  if(libFixed) await saveKey('turnoLibrary', lib);
  turnoLibrary = lib;
  tms = await loadKey('tms', null);
  if(!tms){ tms = DEFAULT_TMS; await saveKey('tms', tms); }
  currentFilter = await loadKey('viewFilter', 'tutti');
  await loadWeek();
  absenceCounters = await computeAbsenceCounters();
  renderWeekNav();
  renderPubInfo();
  renderViewFilter();
  renderPaletteFilter();
  renderPalette();
  renderGrid();
}

function renderViewFilter(){
  const opts = [{id:'tutti', label:'Tutti'}, ...CATS];
  const el = document.getElementById('viewFilter');
  el.innerHTML = opts.map(o=>`<button data-filter="${o.id}" class="${currentFilter===o.id?'active':''}">${o.id==='tutti'?o.label:o.label}</button>`).join('');
  el.querySelectorAll('button').forEach(btn=>{
    btn.addEventListener('click', async ()=>{
      currentFilter = btn.dataset.filter;
      await saveKey('viewFilter', currentFilter);
      renderViewFilter();
      renderGrid();
      // la libreria turni segue il filtro personale, così mostra subito i turni pertinenti
      paletteFilter = currentFilter;
      selectedNewCats = paletteFilter==='tutti' ? CATS.map(c=>c.id) : [paletteFilter];
      renderPaletteFilter();
      renderPalette();
    });
  });
}

function renderPaletteFilter(){
  const opts = [{id:'tutti', label:'Tutti'}, ...CATS];
  const el = document.getElementById('paletteFilterRow');
  if(!el) return;
  el.innerHTML = opts.map(o=>`<button data-pfilter="${o.id}" class="${paletteFilter===o.id?'active':''}">${o.label}</button>`).join('');
  el.querySelectorAll('button').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      paletteFilter = btn.dataset.pfilter;
      selectedNewCats = paletteFilter==='tutti' ? CATS.map(c=>c.id) : [paletteFilter];
      renderPaletteFilter();
      renderPalette();
    });
  });
}

async function computeAbsenceCounters(){
  const result = {};
  staff.filter(s=>s.cat==='specializzandi').forEach(s=> result[s.id] = {cat1:0, cat2:0});
  let keys = [];
  try{
    const r = await window.storage.list('published:', false);
    keys = (r && r.keys) || [];
  }catch(e){ keys = []; }
  const seenReq = new Set();
  for(const raw of keys){
    const k = typeof raw === 'string' ? raw : (raw && raw.key);
    if(!k) continue;
    let history = null;
    try{
      const r2 = await window.storage.get(k, false);
      history = (r2 && r2.value) ? JSON.parse(r2.value) : null;
    }catch(e){ history = null; }
    if(!history || !history.length) continue;
    const data = history[history.length-1].entries; // solo l'ultima versione pubblicata di quella settimana
    if(!data) continue;
    Object.keys(result).forEach(staffId=>{
      const weekEntries = data[staffId];
      if(!weekEntries) return;
      weekEntries.forEach((dayLines,di)=>{
        (dayLines||[]).forEach(line=>{
          if(line && typeof line==='object' && line.r){ seenReq.add(line.r+'|'+ymdLocal(addDays(mondayFromKey(k.slice(10)), di))); }
          const t = lineText(line).toLowerCase();
          if(t.includes('lezione') || t.includes('congresso')) result[staffId].cat1++;
          if(t.includes('permesso') || t.includes('ferie')) result[staffId].cat2++;
        });
      });
    });
  }
  (typeof requests!=='undefined' ? requests : []).forEach(rq=>{
    if(rq.status!=='approved' || !result[rq.staffId]) return;
    reqItems(rq).forEach(it=>{
      const kd = KINDS[it.k]; if(!kd || !kd.cnt) return;
      if(seenReq.has(rq.id+'|'+it.d)) return;
      if(kd.cnt===1) result[rq.staffId].cat1++; else result[rq.staffId].cat2++;
    });
  });
  return result;
}
async function refreshCounters(){
  absenceCounters = await computeAbsenceCounters();
  renderGrid();
}

async function loadWeek(){
  const data = await loadKey(weekKey(currentMonday), null);
  if(data && data.__v===2){
    entries = normalizeEntries(data.entries||{});
    roleAssignments = data.roleAssignments || {};
    roleSchedules = data.roleSchedules || {};
  } else if(data){
    // formato precedente: la chiave conteneva direttamente la mappa entries, senza assegnazione ruoli
    entries = normalizeEntries(data);
    roleAssignments = {};
    roleSchedules = {};
  } else {
    entries = {};
    staff.forEach(s=> entries[s.id] = [[],[],[],[],[],[],[]]);
    roleAssignments = {};
    roleSchedules = {};
  }
  staff.forEach(s=>{ if(!s.removed && !entries[s.id]) entries[s.id] = [[],[],[],[],[],[],[]]; });
}
function saveWeek(){ saveKey(weekKey(currentMonday), {__v:2, entries, roleAssignments, roleSchedules}); }
function publishedKey(monday){ return 'published:'+isoDate(monday); }
async function renderPubInfo(){
  const history = await loadKey(publishedKey(currentMonday), []);
  try{ pubSnapSet(publishedKey(currentMonday), history); }catch(e){ console.error(e); }
  const el = document.getElementById('pubInfo');
  const topbarEl = document.getElementById('topbarWeekInfo');
  let pubText, pubClass;
  if(!history || history.length===0){
    pubText = 'Non pubblicata';
    pubClass = 'pubinfo-draft';
  } else {
    const last = history[history.length-1];
    const d = new Date(last.publishedAt);
    const dateStr = d.toLocaleDateString('it-IT') + ' ' + d.toLocaleTimeString('it-IT',{hour:'2-digit',minute:'2-digit'});
    pubText = `v.${last.version} — pubblicata ${dateStr}`;
    pubClass = 'pubinfo-published';
  }
  if(el){ el.textContent = pubText; el.className = 'pubinfo '+pubClass; }
  if(topbarEl){
    const sunday = addDays(currentMonday,6);
    const rangeText = `${fmt(currentMonday)} — ${fmt(sunday)} ${sunday.getFullYear()}`;
    topbarEl.innerHTML = `<span class="range">${rangeText}</span><span class="pubinfo ${pubClass}">${pubText}</span>`;
  }
}

// ---- le modifiche fatte dall'app (Programmazione) vengono acquisite dalla console: si può programmare da una o dall'altra, in qualsiasi ordine
let syncBusy = false, lastSyncAt = 0;
const syncConflicts = new Set();   // settimane (lunedì, AAAA-MM-GG) cambiate sia dall'app sia qui, non ancora pubblicate
function entriesSig(ent, mon){          // impronta dei soli testi: serve a capire se la copia di lavoro è diversa dall'ultima pubblicata
  const o = {};
  Object.keys(ent||{}).sort().forEach(id=>{
    const days = [0,1,2,3,4,5,6].map(d=> ((ent[id]||[])[d]||[]).filter(l=> !(l && typeof l==='object' && l.r) && !(mon && lineReqId(l, id, ymdLocal(addDays(mon,d))))).map(l=>lineText(l).trim().toLowerCase()).sort().join('¦'));   // le voci nate da richieste approvate non contano come modifiche a mano
    if(days.some(x=>x)) o[id] = days;
  });
  return JSON.stringify(o);
}
function linesFromApp(cells, existing){
  const pool = (existing||[]).slice();
  const out = (cells||[]).map(c=>{
    const t = String(Array.isArray(c) ? c[0] : c).trim();
    const i = pool.findIndex(l=> lineText(l).trim().toLowerCase()===t.toLowerCase());
    return i>=0 ? pool.splice(i,1)[0] : makeLine(t, null);   // una voce già presente tiene il suo colore e i suoi dati
  });
  // le voci nate dall'approvazione di una richiesta (Ferie, Permesso…) restano, se la richiesta è ancora approvata: l'app le mostra comunque
  pool.forEach(l=>{ if(l && typeof l==='object' && l.r && (typeof requests!=='undefined' ? requests : []).some(q=> q.id===l.r && q.status==='approved')) out.push(l); });
  return out;
}
function entriesFromApp(wdata, base){
  const out = normalizeEntries(base||{});
  Object.keys(wdata.days||{}).forEach(id=>{
    if(!staff.some(s=>s.id===id)) return;
    const d = wdata.days[id] || [];
    out[id] = [0,1,2,3,4,5,6].map(i=> linesFromApp(d[i], (out[id]||[])[i]));
  });
  return out;
}
function rolesFromApp(wdata, current){
  const want = {}; (wdata.roles||[]).forEach(r=>{ if(r && r.label) want[r.label] = r.name; });
  const have = {}; SPEC_ROLES.forEach(rl=>{ if(current && current[rl.id]) have[rl.label] = staffNameById(current[rl.id]); });
  if(JSON.stringify(want)===JSON.stringify(have)) return current || {};   // nessun cambiamento: tengo le assegnazioni com'erano
  const out = {};
  SPEC_ROLES.forEach(rl=>{ const nm = want[rl.label]; if(!nm) return; const s = staff.find(x=>x.name===nm); if(s) out[rl.id] = s.id; });
  return out;
}
/* i giorni nascosti possono essere cambiati anche dall'app (Programmazione): la console li legge e li fa suoi */
let hidBusy = false, hidAt = null;   // hidAt: istante dell'ultima scrittura dei «giorni nascosti» su archivio che questa console conosce
function hidListLocal(){
  const items = [];
  requests.forEach(r=>{ if(r.status!=='approved' || !Array.isArray(r.hidden) || !/^[0-9a-f]{32}$/.test(r.id)) return;
    const u = r.id.replace(/^(.{8})(.{4})(.{4})(.{4})(.{12})$/, '$1-$2-$3-$4-$5'); r.hidden.forEach(d=> items.push(u+'|'+d)); });
  return items;
}
async function pullHidden(){
  if(!env.getHidden || hidBusy) return false;
  let rem; try{ rem = await env.getHidden(); }catch(e){ return false; }
  if(hidAt===null) hidAt = (await loadKey('hiddenAt', '')) || '';
  const remAt = (rem && rem.at) || '', items = (rem && rem.items) || [];
  if(remAt===hidAt || !remAt){
    // l'archivio è uguale a ciò che questa console ha scritto (o è ancora vuoto): se differisce (scrittura non riuscita), lo riallineo
    if(JSON.stringify(items.slice().sort())!==JSON.stringify(hidListLocal().sort())){ try{ await persistHidden(); }catch(e){} }
    return false;
  }
  const map = {};
  items.forEach(k=>{ const m = /^([0-9a-f-]{36})\|(\d{4}-\d{2}-\d{2})$/.exec(k); if(m){ const id = m[1].replace(/-/g,''); (map[id] = map[id] || []).push(m[2]); } });
  let changed = false;
  requests.forEach(r=>{
    if(r.status!=='approved' || !/^[0-9a-f]{32}$/.test(r.id)) return;
    const nw = (map[r.id]||[]).slice().sort(), old = (r.hidden||[]).slice().sort();
    if(JSON.stringify(nw)!==JSON.stringify(old)){ r.hidden = nw; changed = true; }
  });
  hidAt = remAt; await saveKey('hiddenAt', hidAt);
  if(changed){ await saveRequests(); try{ renderGrid(); }catch(e){} }
  return changed;
}
async function syncFromApp(force, takeMon){
  if(syncBusy || !env.onlineWeeks) return false;
  if(!force && Date.now()-lastSyncAt < 15000) return false;
  syncBusy = true; let curChanged = false, n = 0;
  try{
    await pullHidden();
    const rows = await env.onlineWeeks();
    for(const r of rows){
      const d = r.data; if(!d || d.src!=='app') continue;
      const monD = parseYmd(r.mon), pk = publishedKey(monD), wk = weekKey(monD);
      const hist = await loadKey(pk, []);
      const last = hist && hist.length ? hist[hist.length-1] : null;
      const appAt = Date.parse(d.at)||0;
      // già acquisita: si riconosce dall'istante di pubblicazione dell'app (non si confrontano orologi diversi: quello del PC e quello del server)
      if((hist||[]).some(h=> h && h.fromApp && h.publishedAt===d.at)){ syncConflicts.delete(r.mon); continue; }
      const wdata = await loadKey(wk, null);
      const work = wdata ? (wdata.__v===2 ? normalizeEntries(wdata.entries||{}) : normalizeEntries(wdata)) : null;
      const lastEnt = last ? normalizeEntries(last.entries||{}) : {};
      if(work && takeMon!==r.mon && entriesSig(work, monD)!==entriesSig(lastEnt, monD)){ syncConflicts.add(r.mon); continue; }   // qui ci sono modifiche non pubblicate: non le tocco
      syncConflicts.delete(r.mon);
      const ent = entriesFromApp(d, work || lastEnt);
      const ra = rolesFromApp(d, (wdata && wdata.roleAssignments) || (last && last.roleAssignments) || {});
      const h2 = (hist||[]).slice(); h2.push({version: d.v || h2.length+1, publishedAt: d.at, entries: visibleEntries(ent, monD), roleAssignments: ra, fromApp:true});
      await saveKey(pk, h2);
      await saveKey(wk, {__v:2, entries:ent, roleAssignments:ra, roleSchedules:(wdata && wdata.roleSchedules) || {}});
      n++; if(isoDate(monD)===isoDate(currentMonday)) curChanged = true;
    }
    lastSyncAt = Date.now();
    try{ updateStatusBar(); }catch(e){}
    if(n){
      if(curChanged){ await loadWeek(); }
      const rest = await restoreApprovedLines();
      if(rest){ showStatusMsg('Rimesse '+rest+' voci di richieste approvate (ferie/permessi): pubblica la settimana per renderle visibili anche nella versione pubblicata.'); }
      renderGrid(); await renderPubInfo(); await refreshCounters();
      showStatusMsg(n===1 ? 'Acquisita una settimana modificata dall\'app' : `Acquisite ${n} settimane modificate dall'app`);
    }
    if(syncConflicts.size && isoDate(currentMonday) && [...syncConflicts].some(m=>isoDate(parseYmd(m))===isoDate(currentMonday)))
      showStatusMsg('Questa settimana è stata modificata anche dall\'app, ma qui hai modifiche non pubblicate: restano le tue. Se pubblichi, sostituiscono quelle dell\'app.');
  }catch(e){ console.warn('sync app', e); }
  finally{ syncBusy = false; }
  return n>0;
}

async function publishWeek(){
  await syncFromApp(true);
  const monIso = ymdLocal(currentMonday);
  const conflict = syncConflicts.has(monIso);
  if(conflict && !await askConfirm('Questa settimana è stata modificata anche dall\'app dopo la tua ultima pubblicazione. Se pubblichi, la tua versione sostituisce le modifiche fatte dall\'app. Vuoi continuare?', 'Pubblica e sostituisci')){ showStatusMsg('Pubblicazione annullata.'); return; }
  const key = publishedKey(currentMonday);
  const history = await loadKey(key, []);
  const version = Math.max(history ? history.length : 0, history && history.length ? (history[history.length-1].version||0) : 0) + 1;
  history.push({version, publishedAt: new Date().toISOString(), entries: JSON.parse(JSON.stringify(visibleEntries(entries, currentMonday))), roleAssignments: JSON.parse(JSON.stringify(roleAssignments))});
  await saveKey(key, history);
  await renderPubInfo();
  await refreshCounters(); // i badge Lez/Congr e Perm/Ferie si aggiornano solo ora, con la versione appena pubblicata
  await markDirty(); updateStaffAppBadge();
  syncConflicts.delete(monIso);
  showStatusMsg(`Settimana pubblicata come v.${version}`);
  pushToStaff(true, conflict);
}
document.getElementById('btnPublish').addEventListener('click', publishWeek);

function ruleActive(staffId, monday){
  const s = staff.find(x=>x.id===staffId);
  if(!s || (s.removed && !s.to)) return false;
  return staffInWeek(s, monday);
}
function applyRulesToEntries(silent){
  let changed = false;
  rules.forEach(r=>{
    if(!ruleActive(r.staffId, currentMonday)) return;
    if(!entries[r.staffId]) entries[r.staffId] = [[],[],[],[],[],[],[]];
    const dayLines = entries[r.staffId][r.day];
    if(!dayLines.some(l=> lineText(l)===r.text)){ dayLines.push(makeLine(r.text, null)); changed = true; }
  });
  if(changed && !silent) saveWeek();
  return changed;
}

function renderWeekNav(){
  const sunday = addDays(currentMonday,6);
  document.getElementById('weekRange').textContent = `${fmt(currentMonday)} — ${fmt(sunday)} ${sunday.getFullYear()}`;
}

function renderGrid(){
  const app = document.getElementById('app');
  app.innerHTML = '';
  const catsToShow = currentFilter==='tutti' ? CATS : CATS.filter(c=>c.id===currentFilter);

  const panel = document.createElement('div');
  panel.className = 'rosterPanel';
  const table = document.createElement('table');
  const thead = document.createElement('thead');
  thead.innerHTML = '<tr><th class="th-name" style="text-align:left; padding-left:12px;">Nome</th><th class="th-badge">Info</th>' +
    DAYS.map((d,i)=>`<th class="${addDays(currentMonday,i).toDateString()===new Date().toDateString()?'today':''}">${d} ${fmt(addDays(currentMonday,i))}</th>`).join('') + '</tr>';
  table.appendChild(thead);
  const tbody = document.createElement('tbody');

  const PUBV = viewMode==='pub', snapNow = snapForWeek();
  const src = PUBV ? ((snapNow && snapNow.entries) || {}) : entries;
  if(PUBV) panel.classList.add('ro');
  const weekRoster = rosterForWeek(currentMonday, src);
  catsToShow.forEach((cat, catIdx)=>{
    const members = weekRoster.filter(s=>s.cat===cat.id);
    members.forEach((s, idx)=>{
      const tr = document.createElement('tr');
      if(idx===0 && catIdx>0) tr.classList.add('cat-first');

      const nameTd = document.createElement('td');
      nameTd.className = 'namecell cat-'+cat.id;
      nameTd.innerHTML = `${s.name}${s.rot?`<span class="rot">${s.rot}</span>`:''}`;
      tr.appendChild(nameTd);

      const badgeTd = document.createElement('td');
      badgeTd.className = 'badgecell';
      badgeTd.innerHTML = s.cat==='specializzandi' ? counterBadgesHtml(s.id) : (s.cat==='chirurghi' ? tmsBadgesHtml(s.id) : '');
      tr.appendChild(badgeTd);

      for(let d=0; d<7; d++){
        const td = document.createElement('td');
        td.className = 'cell' + (addDays(currentMonday,d).toDateString()===new Date().toDateString() ? ' today' : '');
        td.dataset.staff = s.id;
        td.dataset.day = d;
        if(PUBV) renderCellPub(td, s.id, d, src); else renderCellContent(td, s.id, d);
        td.addEventListener('dragover', e=>{
          e.preventDefault();
          e.dataTransfer.dropEffect = (dragSource && dragSource.staffId===s.id && dragSource.day===d) ? 'move' : 'copy';
          td.classList.add('dragover');
        });
        td.addEventListener('dragleave', ()=> td.classList.remove('dragover'));
        // drop sull'area vuota della cella (non su un turno preciso): va in fondo all'elenco esistente.
        // Il drop su un turno specifico (sopra/sotto di esso) è gestito dai listener del singolo .pill
        // in renderCellContent, che hanno la precedenza (stopPropagation) quando si mira a un turno.
        td.addEventListener('drop', e=>{
          e.preventDefault();
          td.classList.remove('dragover');
          const arr = (entries[s.id] && entries[s.id][d]) || [];
          handleCellDrop(s.id, d, arr.length, e);
        });
        tr.appendChild(td);
      }
      tbody.appendChild(tr);
    });
  });
  table.appendChild(tbody);
  panel.appendChild(table);
  app.appendChild(panel);
  if(window.__orPaint && !PUBV) window.__orPaint();
  updateStatusBar();
}

function dropInsertIndexForPill(pillEl, idx, clientY){
  const r = pillEl.getBoundingClientRect();
  return (clientY < r.top + r.height/2) ? idx : idx+1;
}
// Gestisce un drop (sia su un turno preciso che sull'area vuota della cella) in una posizione scelta:
// - se il trascinamento proviene dalla STESSA cella, SPOSTA il turno (riordino), senza duplicarlo;
// - se proviene da un'altra cella o dalla libreria turni, lo COPIA nella posizione scelta (comportamento
//   storico di "trascina per copiare", invariato, ma ora con controllo su dove finisce nell'elenco).
function handleCellDrop(targetStaffId, targetDay, insertBeforeIdx, e){
  const text = e.dataTransfer.getData('text/plain');
  if(!text) return;
  if(!entries[targetStaffId]) entries[targetStaffId] = [[],[],[],[],[],[],[]];
  const targetArr = entries[targetStaffId][targetDay];
  if(dragSource && dragSource.staffId===targetStaffId && dragSource.day===targetDay){
    const fromIdx = dragSource.idx;
    if(fromIdx>=0 && fromIdx<targetArr.length){
      const [item] = targetArr.splice(fromIdx,1);
      let insertAt = insertBeforeIdx;
      if(fromIdx<insertAt) insertAt -= 1;
      insertAt = Math.max(0, Math.min(insertAt, targetArr.length));
      targetArr.splice(insertAt,0,item);
    }
  } else {
    const draggedColor = e.dataTransfer.getData('application/x-turno-color') || null;
    const insertAt = Math.max(0, Math.min(insertBeforeIdx, targetArr.length));
    targetArr.splice(insertAt, 0, makeLine(text, draggedColor));
  }
  const td = document.querySelector(`.cell[data-staff="${targetStaffId}"][data-day="${targetDay}"]`);
  if(td) renderCellContent(td, targetStaffId, targetDay);
  saveWeek();
  dragSource = null;
}
function renderCellContent(td, staffId, day){ renderCellContent0(td, staffId, day); if(window.__orTag) window.__orTag(td, staffId, day); try{ diffTag(td, staffId, day); }catch(e){} }
function renderCellContent0(td, staffId, day){
  const lines = (entries[staffId] && entries[staffId][day]) || [];
  if(lines.length===0){ td.innerHTML = ''; return; }
  td.innerHTML = lines.map((l,idx)=>{
    const c = colorForCellLine(l);
    const text = lineText(l);
    const pickerOpen = openGridColorPicker && openGridColorPicker.staffId===staffId && openGridColorPicker.day===day && openGridColorPicker.idx===idx;
    const override = lineColorOverride(l);
    const rid = lineReqId(l, staffId, ymdLocal(addDays(currentMonday, day))), hid = !!(rid && reqHiddenOn(rid, ymdLocal(addDays(currentMonday, day))));
    return `<span class="pill${hid?' rqhid':''}" draggable="true"${rid ? ` data-req="1" title="${hid ? 'Richiesta approvata: NON è mostrata nella settimana pubblicata' : 'Inserito dall\'approvazione di una richiesta'}"` : ''} data-text="${escapeAttr(text)}" data-idx="${idx}" style="background:${c.bg}; color:${c.fg};">
      ${hid ? '<span class="pill-flag" aria-label="approvata">✓</span>' : ''}<span class="pill-text">${escapeHtml(text)}</span>
      ${rid ? `<button type="button" class="pill-shw" data-idx="${idx}" aria-pressed="${!hid}" title="${hid ? 'Non mostrata nella settimana pubblicata: clicca per mostrarla' : 'Mostrata nella settimana pubblicata: clicca per nasconderla'}">${hid ? '☐' : '☑'}</button>` : ''}
      <button type="button" class="pill-colordot" data-idx="${idx}" title="Cambia colore di questo turno">●</button>
      <button type="button" class="pill-delete" data-idx="${idx}" title="Elimina questo turno">✕</button>
      <div class="gridSwatchPanel ${pickerOpen?'open':''}" data-idx="${idx}">
        <button type="button" class="swatch-auto" data-idx="${idx}" title="Colore automatico (segue la libreria)">Auto${override?'':' ✓'}</button>
        ${FIXED_PALETTE.map(sw=>`<button type="button" class="swatch ${override && sw.hex.toLowerCase()===override.toLowerCase() ? 'selected':''}" data-idx="${idx}" data-hex="${sw.hex}" style="background:${sw.hex};" title="${sw.name}"></button>`).join('')}
      </div>
    </span>`;
  }).join('');
  td.querySelectorAll('.pill').forEach(p=>{
    const idx = +p.dataset.idx;
    p.addEventListener('dragstart', e=>{
      if(e.target.closest('.pill-colordot') || e.target.closest('.pill-delete') || e.target.closest('.pill-shw') || e.target.closest('.gridSwatchPanel')){ e.preventDefault(); return; }
      e.stopPropagation();
      e.dataTransfer.setData('text/plain', p.dataset.text);
      const line = (entries[staffId] && entries[staffId][day] && entries[staffId][day][idx]) || null;
      e.dataTransfer.setData('application/x-turno-color', lineColorOverride(line) || '');
      e.dataTransfer.effectAllowed = 'copyMove';
      dragSource = {staffId, day, idx};
    });
    p.addEventListener('dragend', ()=>{ dragSource = null; });
    // drag-over/drop direttamente su un turno: permette di scegliere ESATTAMENTE dove inserire
    // (sopra o sotto quel turno), invece di finire sempre in fondo alla cella
    p.addEventListener('dragover', e=>{
      e.preventDefault(); e.stopPropagation();
      e.dataTransfer.dropEffect = (dragSource && dragSource.staffId===staffId && dragSource.day===day) ? 'move' : 'copy';
      const before = dropInsertIndexForPill(p, idx, e.clientY);
      td.querySelectorAll('.pill').forEach(x=>x.classList.remove('drop-before','drop-after'));
      p.classList.add(before===idx ? 'drop-before' : 'drop-after');
    });
    p.addEventListener('dragleave', ()=> p.classList.remove('drop-before','drop-after'));
    p.addEventListener('drop', e=>{
      e.preventDefault(); e.stopPropagation();
      td.classList.remove('dragover');
      p.classList.remove('drop-before','drop-after');
      const insertBefore = dropInsertIndexForPill(p, idx, e.clientY);
      handleCellDrop(staffId, day, insertBefore, e);
    });
  });
  td.querySelectorAll('.pill-shw').forEach(btn=>{
    btn.addEventListener('click', e=>{
      e.stopPropagation();
      const l = (entries[staffId] && entries[staffId][day] && entries[staffId][day][+btn.dataset.idx]) || null;
      const dsT = ymdLocal(addDays(currentMonday, day)), rid = l ? lineReqId(l, staffId, dsT) : null;
      if(rid) toggleReqDay(rid, dsT);
    });
  });
  td.querySelectorAll('.pill-delete').forEach(btn=>{
    btn.addEventListener('click', e=>{
      e.stopPropagation();
      const idx = +btn.dataset.idx;
      if(entries[staffId] && entries[staffId][day]) entries[staffId][day].splice(idx,1);
      if(openGridColorPicker && openGridColorPicker.staffId===staffId && openGridColorPicker.day===day) openGridColorPicker = null;
      renderCellContent(td, staffId, day);
      saveWeek();
    });
  });
  td.querySelectorAll('.pill-colordot').forEach(btn=>{
    btn.addEventListener('click', e=>{
      e.stopPropagation();
      const idx = +btn.dataset.idx;
      const isOpen = openGridColorPicker && openGridColorPicker.staffId===staffId && openGridColorPicker.day===day && openGridColorPicker.idx===idx;
      openGridColorPicker = isOpen ? null : {staffId, day, idx};
      renderCellContent(td, staffId, day);
    });
  });
  td.querySelectorAll('.gridSwatchPanel .swatch').forEach(sw=>{
    sw.addEventListener('click', e=>{
      e.stopPropagation();
      const idx = +sw.dataset.idx;
      const line = entries[staffId][day][idx];
      if(line) line.c = sw.dataset.hex;
      openGridColorPicker = null;
      renderCellContent(td, staffId, day);
      saveWeek();
    });
  });
  td.querySelectorAll('.gridSwatchPanel .swatch-auto').forEach(btn=>{
    btn.addEventListener('click', e=>{
      e.stopPropagation();
      const idx = +btn.dataset.idx;
      const line = entries[staffId][day][idx];
      if(line) line.c = null;
      openGridColorPicker = null;
      renderCellContent(td, staffId, day);
      saveWeek();
    });
  });
  // il pannello colori è ancorato al pulsante col posizionamento assoluto di default, ma il contenitore
  // della griglia taglia (overflow:hidden) qualunque popup che sfori i suoi bordi: per le righe vicine al
  // fondo tabella lo agganciamo invece in position:fixed, calcolando le coordinate reali sullo schermo.
  if(openGridColorPicker && openGridColorPicker.staffId===staffId && openGridColorPicker.day===day){
    const dot = td.querySelector(`.pill-colordot[data-idx="${openGridColorPicker.idx}"]`);
    const panel = td.querySelector('.gridSwatchPanel.open');
    if(dot && panel){
      const r = dot.getBoundingClientRect();
      const PW = 140, PH = 90;
      let left = r.left, top = r.bottom + 4;
      if(left + PW > window.innerWidth - 8) left = Math.max(8, window.innerWidth - 8 - PW);
      if(top + PH > window.innerHeight - 8) top = Math.max(8, r.top - PH - 4);
      panel.style.position = 'fixed';
      panel.style.margin = '0';
      panel.style.left = left+'px';
      panel.style.top = top+'px';
    }
  }
}
document.addEventListener('click', e=>{
  if(!openGridColorPicker) return;
  if(e.target.closest('.pill-colordot') || e.target.closest('.pill-shw') || e.target.closest('.gridSwatchPanel')) return;
  const prev = openGridColorPicker;
  openGridColorPicker = null;
  const td = document.querySelector(`.cell[data-staff="${prev.staffId}"][data-day="${prev.day}"]`);
  if(td) renderCellContent(td, prev.staffId, prev.day);
});
function escapeHtml(s){ return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function escapeAttr(s){ return String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function counterBadgesHtml(staffId){
  const c = absenceCounters[staffId] || {cat1:0, cat2:0};
  const s = staff.find(x=>x.id===staffId) || {};
  const t1 = c.cat1 + (s.manualCat1||0);
  const t2 = c.cat2 + (s.manualCat2||0);
  return `<div class="badgewrap" title="Totale sulle settimane pubblicate più le richieste approvate; le altre bozze non sono conteggiate; include eventuale correzione manuale">
    <span class="counter-badge" style="background:var(--c-riun-bg); color:var(--c-riun-fg);">Lez/Congr ${t1}</span>
    <span class="counter-badge" style="background:var(--c-assente-bg); color:var(--c-assente-fg);">Perm/Ferie ${t2}</span>
  </div>`;
}
function tmsInfoFor(staffId){
  const currentMonth = referenceMonth();
  const prevMonth = addMonths(currentMonth,-1);
  const mine = tms.filter(r=>r.staffId===staffId);
  const current = mine.find(r=>r.month===prevMonth) || null;
  const backlog = mine.filter(r=> r.month <= currentMonth && !r.completato && r.month !== prevMonth).sort((a,b)=>a.month.localeCompare(b.month));
  return {current, currentPending: !!(current && !current.completato), backlog};
}
function tmsBadgesHtml(staffId){
  const info = tmsInfoFor(staffId);
  const s = staff.find(x=>x.id===staffId) || {};
  const manual = s.manualTmsBacklog || 0;
  if(!info.current && info.backlog.length===0 && manual===0) return '';
  let html = '<div class="badgewrap" title="Turno TMS del mese precedente, arretrati non completati ed eventuale correzione manuale">';
  if(info.current){
    if(info.currentPending) html += `<span class="tms-badge tms-due">TMS ${monthLabel(info.current.month)}</span>`;
    else html += `<span class="tms-badge tms-ok">TMS ${monthLabel(info.current.month)} ✓</span>`;
  }
  if(info.backlog.length>0){
    html += `<span class="tms-badge tms-backlog">TMS: ${info.backlog.map(r=>monthLabelShort(r.month)).join(' ')}</span>`;
  }
  if(manual!==0){
    html += `<span class="tms-badge tms-manual">Correzione arretrati: ${manual>0?'+':''}${manual}</span>`;
  }
  html += '</div>';
  return html;
}

function openCellEdit(cell){
  if(cell.classList.contains('editing')) return;
  const staffId = cell.dataset.staff, day = +cell.dataset.day;
  const oldLines = (entries[staffId] && entries[staffId][day]) || [];
  cell.classList.add('editing');
  cell.innerHTML = `<textarea class="cell-input">${oldLines.map(l=>lineText(l)).join('\n')}</textarea>`;
  const ta = cell.querySelector('textarea');
  ta.focus();
  ta.addEventListener('blur', ()=>{
    const newTexts = ta.value.split('\n').map(s=>s.trim()).filter(Boolean);
    // Il colore va associato al CONTENUTO del turno, non alla sua posizione nell'elenco: così, se l'utente
    // riordina le righe scrivendole in un ordine diverso nella textarea, ogni turno mantiene il proprio
    // colore invece di scambiarlo con quello che si trovava prima nella stessa posizione.
    const consumed = new Array(oldLines.length).fill(false);
    const matches = newTexts.map(()=> -1);
    // 1) corrispondenze esatte di testo, ovunque si trovassero prima
    newTexts.forEach((text, idx)=>{
      for(let i=0;i<oldLines.length;i++){
        if(consumed[i]) continue;
        if(lineText(oldLines[i])===text){ matches[idx]=i; consumed[i]=true; break; }
      }
    });
    // 2) per i testi senza corrispondenza esatta, cerca una riga "imparentata" (variazione minima, es.
    //    aggiunta di un orario) non ancora associata, preferendo la stessa posizione di prima
    newTexts.forEach((text, idx)=>{
      if(matches[idx]!==-1) return;
      let best = -1;
      if(oldLines[idx] && !consumed[idx] && isRelatedText(lineText(oldLines[idx]), text)) best = idx;
      if(best===-1){
        for(let i=0;i<oldLines.length;i++){
          if(consumed[i]) continue;
          if(isRelatedText(lineText(oldLines[i]), text)){ best = i; break; }
        }
      }
      if(best!==-1){ matches[idx] = best; consumed[best] = true; }
    });
    entries[staffId][day] = newTexts.map((text, idx)=>{
      const mi = matches[idx];
      if(mi===-1) return makeLine(text, null); // riga nuova senza corrispondenza: colore automatico
      const prev = oldLines[mi];
      const prevOverride = lineColorOverride(prev);
      if(prevOverride) return makeLine(text, prevOverride); // colore scelto manualmente: si mantiene sempre
      return makeLine(text, null); // colore automatico: segue la prima parola del turno (come nella libreria), anche se il testo viene modificato
    });
    cell.classList.remove('editing');
    renderCellContent(cell, staffId, day);
    saveWeek();
  });
}
document.getElementById('app').addEventListener('click', e=>{
  const cell = e.target.closest('.cell');
  if(!cell || cell.classList.contains('editing')) return;
  const staffId = cell.dataset.staff, day = +cell.dataset.day;
  const lines = (entries[staffId] && entries[staffId][day]) || [];
  if(lines.length===0) openCellEdit(cell); // cella vuota: click apre subito la scrittura
});
document.getElementById('app').addEventListener('dblclick', e=>{
  const cell = e.target.closest('.cell');
  if(!cell) return;
  openCellEdit(cell); // doppio click: modifica sempre il testo della cella
});

document.getElementById('prevWeek').addEventListener('click', async ()=>{
  currentMonday = addDays(currentMonday,-7);
  await syncFromApp(); await loadWeek(); renderWeekNav(); renderPubInfo(); renderGrid();
});
document.getElementById('nextWeek').addEventListener('click', async ()=>{
  currentMonday = addDays(currentMonday,7);
  await syncFromApp(); await loadWeek(); renderWeekNav(); renderPubInfo(); renderGrid();
});
const PRINT_W_PX = 1077; // ≈285mm utili (A4 orizzontale, margini 6mm) a 96dpi
const PRINT_H_PX = 748;  // ≈198mm utili
const PRINT_SAFETY = 0.90; // margine di sicurezza aggiuntivo (più ampio per proteggere da arrotondamenti col testo compresso)
async function applyPrintScale(){
  const paletteEl = document.getElementById('palette');
  if(paletteEl) paletteEl.classList.remove('open');
  const root = document.getElementById('printRoot');
  root.style.zoom = '';
  root.style.width = '';
  root.style.transform = '';
  root.style.transformOrigin = '';
  root.classList.remove('print-mode');
  document.body.classList.remove('print-mode');
  try{ if(document.fonts && document.fonts.ready) await document.fonts.ready; }catch(e){}

  function measureAt(widthPx){
    const clone = root.cloneNode(true);
    clone.removeAttribute('id');
    clone.querySelectorAll('[id]').forEach(el=> el.removeAttribute('id'));
    clone.classList.add('print-mode');
    clone.style.position = 'absolute';
    clone.style.left = '-9999px';
    clone.style.top = '0';
    clone.style.width = widthPx+'px';
    document.body.appendChild(clone);
    const h = clone.scrollHeight;
    document.body.removeChild(clone);
    return h;
  }

  // primo passaggio: quanto è alto il contenuto alla larghezza piena della pagina?
  const h0 = measureAt(PRINT_W_PX);
  let scale = Math.min(1, (PRINT_H_PX*PRINT_SAFETY)/h0);
  let renderWidth = PRINT_W_PX;

  if(scale < 1){
    // Con lo zoom la larghezza si restringerebbe insieme all'altezza, lasciando bordi
    // vuoti ai lati. La rendiamo invece più larga in partenza (colonne più larghe,
    // meno testo a capo) così, una volta applicato lo zoom, torna a riempire l'intera
    // pagina invece di restare stretta e centrata.
    renderWidth = PRINT_W_PX/scale;
    const h1 = measureAt(renderWidth);
    scale = Math.min(1, (PRINT_H_PX*PRINT_SAFETY)/h1);
    renderWidth = PRINT_W_PX/scale;
  }

  root.classList.add('print-mode');
  document.body.classList.add('print-mode');
  root.style.width = renderWidth+'px';
  if(window.CSS && CSS.supports && CSS.supports('zoom','1')){
    // "zoom" (a differenza di transform:scale) riduce davvero lo spazio occupato nel flusso
    // della pagina, quindi il taglio pagina della stampa lo rispetta per davvero.
    root.style.zoom = scale;
  } else {
    // Fallback per browser senza supporto a CSS zoom (es. Firefox meno recenti):
    // transform:scale non aggiorna la paginazione, ma è comunque meglio di nessun ridimensionamento.
    const leftover = renderWidth - (renderWidth*scale);
    root.style.transformOrigin = 'top left';
    root.style.transform = `translateX(${(leftover/2).toFixed(2)}px) scale(${scale})`;
  }
}
function resetPrintMode(){
  const root = document.getElementById('printRoot');
  root.classList.remove('print-mode');
  document.body.classList.remove('print-mode');
  root.style.width = '';
  root.style.zoom = '';
  root.style.transform = '';
  root.style.transformOrigin = '';
}
document.getElementById('btnPrint').addEventListener('click', async ()=>{
  await applyPrintScale();
  setTimeout(()=> window.print(), 30);
});
window.addEventListener('afterprint', resetPrintMode);


// ---------- Esporta tutto (JSON): copia completa di TUTTI i dati, storico pubblicazioni compreso ----------
document.getElementById('btnExportJson').addEventListener('click', exportAllJson);
async function exportAllJson(){
  showStatusMsg('Preparazione esportazione…');
  let keys = [];
  try{ const r = await window.storage.list('', false); keys = ((r && r.keys) || []).map(k=> typeof k==='string'?k:(k&&k.key)).filter(Boolean).sort(); }catch(e){ keys = []; }
  const data = {};
  for(const k of keys){
    try{ const r = await window.storage.get(k, false); if(r && r.value!=null) data[k] = r.value; }catch(e){}
  }
  const payload = {format:'turni-cds-export', version:1, exportedAt:new Date().toISOString(), count:Object.keys(data).length, data};
  const text = JSON.stringify(payload);
  const filename = `Turni_CDS_tutti_i_dati_${isoDate(new Date())}.json`;
  if(await saveBlobLike(filename, text)) showStatusMsg(`Esportati ${payload.count} elementi`);
}

// ---------- Backup Excel ----------
document.getElementById('btnBackup').addEventListener('click', exportBackupExcel);
async function exportBackupExcel(){
  try{ await loadXlsxLib(); }catch(e){ showStatusMsg('Libreria Excel non caricata, riprova'); return; }
  showStatusMsg('Preparazione backup…');
  let keys = [];
  try{ const r = await window.storage.list('week:', false); keys = (r && r.keys) || []; }catch(e){ keys = []; }
  const sorted = keys.map(k=> typeof k==='string'?k:(k&&k.key)).filter(Boolean).sort();
  if(sorted.length===0){ showStatusMsg('Nessuna settimana salvata da esportare'); return; }
  const wb = XLSX.utils.book_new();
  for(const k of sorted){
    let data = null;
    try{ const r2 = await window.storage.get(k, false); data = (r2 && r2.value) ? JSON.parse(r2.value) : null; }catch(e){ data = null; }
    if(!data) continue;
    const mondayStr = k.replace('week:','');
    let exportData = (data && data.__v===2) ? data.entries : data;
    let statusLabel = 'Bozza (non pubblicata)';
    let versionSuffix = '';
    try{
      const r3 = await window.storage.get('published:'+mondayStr, false);
      const hist = (r3 && r3.value) ? JSON.parse(r3.value) : [];
      if(hist && hist.length>0){
        const last = hist[hist.length-1];
        exportData = last.entries;
        const d = new Date(last.publishedAt);
        statusLabel = `v.${last.version} — pubblicata ${isoDate(d)} ${d.toTimeString().slice(0,5)}`;
        versionSuffix = ` v${last.version}`;
      }
    }catch(e){}
    const monday = mondayFromKey(mondayStr);
    const aoa = [['Stato', statusLabel], [], ['Categoria','Nome', ...DAYS.map((d,i)=> d+' '+fmt(addDays(monday,i)))]];
    const weekRoster = rosterForWeek(monday, exportData);
    CATS.forEach(cat=>{
      weekRoster.filter(s=>s.cat===cat.id).forEach(s=>{
        const row = [cat.label, s.name];
        for(let d=0; d<7; d++){
          const lines = (exportData[s.id] && exportData[s.id][d]) || [];
          row.push(lines.map(l=>lineText(l)).join('; '));
        }
        aoa.push(row);
      });
    });
    const ws = XLSX.utils.aoa_to_sheet(aoa);
    ws['!cols'] = [{wch:16},{wch:16},{wch:22},{wch:22},{wch:22},{wch:22},{wch:22},{wch:18},{wch:18}];
    let sheetName = (mondayStr+versionSuffix).slice(0,31);
    XLSX.utils.book_append_sheet(wb, ws, sheetName);
  }
  const xout = XLSX.write(wb, {bookType:'xlsx', type:'array'});
  if(await saveBlobLike(`Backup_Turni_CDS_${isoDate(new Date())}.xlsx`, xout)) showStatusMsg('Backup salvato');
}

document.getElementById('btnAlignColors').addEventListener('click', async ()=>{
  let n = 0;
  Object.keys(entries).forEach(id=> (entries[id]||[]).forEach(dl=> (dl||[]).forEach(l=>{ if(lineColorOverride(l)) n++; })));
  if(!n){ showStatusMsg('Nessun colore da riallineare: sono già tutti automatici.'); return; }
  if(!await askConfirm(`In questa settimana ${n} ${n===1?'etichetta ha':'etichette hanno'} un colore fissato a mano o ereditato da una modifica. Le riporto al colore della libreria (deciso dalla prima parola del turno)? I colori scelti a mano in questa settimana andranno persi.`, 'Riallinea')) return;
  Object.keys(entries).forEach(id=> entries[id] = (entries[id]||[]).map(dl=> (dl||[]).map(l=> { const o = (l && typeof l==='object') ? Object.assign({}, l) : {t:String(l)}; o.c = null; return o; })));
  saveWeek(); renderGrid(); showStatusMsg(`Colori riallineati alla libreria (${n}).`);
});
document.getElementById('btnApplyRules').addEventListener('click', ()=>{
  const changed = applyRulesToEntries(false);
  renderGrid();
  const wk = `${fmt(currentMonday)} — ${fmt(addDays(currentMonday,6))}`;
  setTimeout(()=>showStatusMsg(changed ? 'Regole applicate solo alla settimana '+wk : 'Nessuna regola da aggiungere: nella settimana '+wk+' ci sono già tutte'), 450);
});

// ---------- Staff manager ----------
document.getElementById('btnStaff').addEventListener('click', openStaffModal);
// finestra di date: chiede una data (formato AAAA-MM-GG) o restituisce null se annullato
function askDate(title, label, def, note){
  return new Promise(resolve=>{
    const ov = document.createElement('div'); ov.className = 'overlay'; ov.style.zIndex = 80;
    ov.innerHTML = `<div class="modal" style="max-width:460px"><h3 style="margin:0 0 8px">${escapeHtml(title)}</h3>
      <p class="hint" style="margin:0 0 10px">${escapeHtml(note||'')}</p>
      <label class="hint" style="display:flex;flex-direction:column;gap:4px;margin-bottom:14px">${escapeHtml(label)}<input type="date" id="adDate" value="${escapeAttr(def||'')}" style="padding:7px 9px;border:1px solid var(--line);border-radius:8px;font:inherit"></label>
      <div style="display:flex;gap:8px;justify-content:flex-end"><button class="btn-small" id="adNo">Annulla</button><button class="btn-primary" id="adYes" style="background:var(--accent);color:#fff">Conferma</button></div></div>`;
    document.body.appendChild(ov);
    const done = v=>{ ov.remove(); resolve(v); };
    ov.querySelector('#adNo').onclick = ()=>done(null);
    ov.querySelector('#adYes').onclick = ()=>{ const v = ov.querySelector('#adDate').value; if(!/^\d{4}-\d{2}-\d{2}$/.test(v)){ ov.querySelector('#adDate').focus(); return; } done(v); };
    ov.addEventListener('click', e=>{ if(e.target===ov) done(null); });
  });
}
// porta subito sul server le date di una persona (accesso compreso) e segna che c'è qualcosa da inviare al personale
async function staffWindowSync(s, notify){
  try{ await markDirty(); }catch(e){}
  if(!env.setPersonWindow) return;
  try{
    const n = await env.setPersonWindow(s.id, s.from||null, s.to||null);
    if(notify){
      const gone = s.to && s.to < todayLocalIso();
      showStatusMsg(n ? (gone ? `${s.name}: accesso chiuso, anche dai dispositivi dove era già collegato/a` : `${s.name}: date salvate (${windowLabel(s)})`)
                      : `${s.name}: date salvate. Senza email non ha accesso; le date arrivano all'app con la prossima pubblicazione.`);
    }
    if(window.__adminStaffRefreshAccess) window.__adminStaffRefreshAccess();
  }catch(e){
    const m = String((e && e.message) || e || '');
    showStatusMsg(/set_person_window|schema cache|does not exist|Could not find/i.test(m)
      ? 'Date salvate nella console, ma il database non è ancora aggiornato: esegui il file 02_date_personale.sql su Supabase (SQL Editor), come da guida.'
      : `${s.name}: date salvate nella console, ma NON sul server (${m}). Riprova.`);
  }
}
// aggiunge una persona (griglia + accesso con email + date) — usata da "Gestisci personale" e da "Personale online"
async function addStaffPerson(o){
  const name = (o.name||'').trim(); if(!name) return null;
  const id = name.toLowerCase().replace(/[^a-z0-9]+/g,'-')+'-'+Date.now().toString(36);
  const s = {id, name, cat:o.cat, rot:(o.rot||'').trim(), manualCat1:0, manualCat2:0, manualTmsBacklog:0, addedAt:isoDate(currentMonday), from:o.from||'', to:o.to||''};
  staff.push(s);
  await saveKey('staff', staff);
  if(window.__adminStaffMail) await window.__adminStaffMail(id, name, o.cat, o.mail||'');
  entries[id] = [[],[],[],[],[],[],[]];
  if(s.from || s.to) await staffWindowSync(s, false); else { try{ await markDirty(); }catch(e){} }
  return s;
}
function openStaffModal(){
  const ov = document.createElement('div');
  ov.className = 'overlay';
  ov.innerHTML = `
    <div class="modal" style="max-width:880px">
      <button class="modal-close" id="closeStaff">✕</button>
      <h2>Gestisci personale</h2>
      <p class="hint">Aggiungi o rimuovi persone dalle tre categorie. Trascina una riga (dall'icona ⠿) per cambiare l'ordine in cui compare in griglia. Rimuovere una persona non cancella i suoi turni: resta visibile in tutte le settimane (bozze o già pubblicate) in cui ha già dei turni, e puoi sempre ripristinarla da qui. Chi viene aggiunto ora comparirà solo dalla settimana corrente in poi, non in quelle precedenti.</p>
      <div class="rule-form" style="grid-template-columns:minmax(0,1.2fr) minmax(0,1fr) minmax(0,1fr) minmax(0,1.3fr) auto;">
        <input id="newStaffName" placeholder="Nome e cognome">
        <select id="newStaffCat" title="Profilo">${CATS.map(c=>`<option value="${c.id}">${c.label}</option>`).join('')}</select>
        <input id="newStaffRot" placeholder="Nota (es. PGY3, Orto)">
        <input id="newStaffMail" placeholder="Email per l'accesso (facoltativa)" autocapitalize="none" spellcheck="false">
        <button class="btn-primary" id="addStaffBtn" style="background:var(--accent); color:#fff;">Aggiungi</button>
      </div>
      <div class="stDates stNew"><label>In servizio dal <input type="date" id="newStaffFrom"></label> <label>fino al <input type="date" id="newStaffTo"></label>
        <span class="hint" style="margin:0">Entrambe facoltative. Prima della data di entrata la persona non compare nel calendario; dopo la data di uscita non compare più e non può più accedere (nemmeno dai dispositivi già collegati). I turni passati restano com'erano.</span></div>
      <div id="staffList"></div>
    </div>`;
  document.body.appendChild(ov);
  document.getElementById('closeStaff').addEventListener('click', ()=> ov.remove());
  ov.addEventListener('click', e=>{ if(e.target===ov) ov.remove(); });
  renderStaffList();
  document.getElementById('addStaffBtn').addEventListener('click', async ()=>{
    const nameEl = document.getElementById('newStaffName');
    if(!nameEl.value.trim()) return;
    const from = document.getElementById('newStaffFrom').value || '', to = document.getElementById('newStaffTo').value || '';
    if(from && to && to < from){ showStatusMsg('La data di uscita non può precedere quella di entrata'); return; }
    await addStaffPerson({name:nameEl.value, cat:document.getElementById('newStaffCat').value, rot:document.getElementById('newStaffRot').value, mail:document.getElementById('newStaffMail').value, from, to});
    nameEl.value=''; document.getElementById('newStaffRot').value=''; document.getElementById('newStaffMail').value=''; document.getElementById('newStaffFrom').value=''; document.getElementById('newStaffTo').value='';
    renderStaffList(); renderGrid();
  });
}
function getDragAfterElement(container, y){
  const els = [...container.querySelectorAll('.staffRow:not(.dragging)')];
  return els.reduce((closest, child)=>{
    const box = child.getBoundingClientRect();
    const offset = y - box.top - box.height/2;
    if(offset < 0 && offset > closest.offset) return {offset, element:child};
    return closest;
  }, {offset:-Infinity, element:null}).element;
}
function renderStaffList(){
  const el = document.getElementById('staffList');
  el.innerHTML = CATS.map(cat=>{
    const members = staff.filter(s=>s.cat===cat.id && !staffGone(s));
    const removedMembers = staff.filter(s=>s.cat===cat.id && staffGone(s));
    return `<div class="staffCatLabel">${cat.label}</div>
      <div class="staffCatList rule-list" data-cat="${cat.id}">
        ${members.map(s=>`
          <div class="rule-item staffRow" draggable="true" data-id="${s.id}">
            <span class="draghandle" title="Trascina per riordinare">⠿</span>
            <input class="editName" data-id="${s.id}" value="${escapeAttr(s.name)}">
            <select class="editCat" data-id="${s.id}">${CATS.map(c=>`<option value="${c.id}" ${c.id===s.cat?'selected':''}>${c.label}</option>`).join('')}</select>
            <input class="editRot" data-id="${s.id}" placeholder="Nota (facoltativa)" value="${escapeAttr(s.rot||'')}">
            <button class="btn-danger btn-small" data-rm="${s.id}">Rimuovi</button>
            <div class="stDates"><label>In servizio dal <input type="date" class="editFrom" data-id="${s.id}" value="${escapeAttr(s.from||'')}"></label>
              <label>fino al <input type="date" class="editTo" data-id="${s.id}" value="${escapeAttr(s.to||'')}"></label>
              <span class="stBadge ${s.from && s.from>todayLocalIso() ? 'soon' : (s.to ? 'leaving' : '')}">${escapeHtml(windowLabel(s))}</span></div>
          </div>`).join('') || '<p class="hint" style="margin:2px 0 10px;">Nessuno in questa categoria.</p>'}
      </div>
      ${removedMembers.length? `<div class="staffCatLabel removed-label">${cat.label} — rimossi</div>
      <div class="removedList rule-list">
        ${removedMembers.map(s=>`
          <div class="rule-item staffRow removed" data-id="${s.id}">
            <b style="flex:1;">${escapeHtml(s.name)}</b>
            <span class="hint" style="margin:0;">${escapeHtml(windowLabel(s))} · resta visibile nelle settimane dove ha già dei turni</span>
            <button class="btn-small" data-restore="${s.id}">Ripristina</button>
          </div>`).join('')}
      </div>` : ''}`;
  }).join('');
  el.querySelectorAll('[data-rm]').forEach(btn=>{
    btn.addEventListener('click', async ()=>{
      const s = staff.find(x=>x.id===btn.dataset.rm);
      if(!s) return;
      const last = await askDate(`Rimuovi ${s.name}`, 'Ultimo giorno in servizio', todayLocalIso(),
        `Fino a quel giorno compreso ${s.name} resta nei turni e nell'app; dal giorno dopo sparisce dal calendario e non può più accedere, nemmeno dai dispositivi dove è già collegato/a. Con una data già passata l'uscita è immediata. I turni già inseriti restano visibili nelle settimane in cui ci sono.`);
      if(!last) return;
      s.to = last; s.removed = last < todayLocalIso();
      await saveKey('staff', staff);
      await staffWindowSync(s, true);
      if(s.removed && window.__adminStaffActive) window.__adminStaffActive(s.id, false);      // uscita immediata: chiude subito anche i dispositivi già collegati
      absenceCounters = await computeAbsenceCounters();
      renderStaffList(); renderGrid();
    });
  });
  el.querySelectorAll('[data-restore]').forEach(btn=>{
    btn.addEventListener('click', async ()=>{
      const s = staff.find(x=>x.id===btn.dataset.restore);
      if(!s) return;
      s.removed = false; s.to = '';
      await saveKey('staff', staff);
      await staffWindowSync(s, true);
      if(window.__adminStaffActive) window.__adminStaffActive(s.id, true);
      absenceCounters = await computeAbsenceCounters();
      renderStaffList(); renderGrid();
    });
  });
  el.querySelectorAll('.editFrom, .editTo').forEach(inp=>{
    inp.addEventListener('change', async ()=>{
      const s = staff.find(x=>x.id===inp.dataset.id);
      if(!s) return;
      const isFrom = inp.classList.contains('editFrom');
      const nf = isFrom ? inp.value : (s.from||''), nt = isFrom ? (s.to||'') : inp.value;
      if(nf && nt && nt < nf){ showStatusMsg('La data di uscita non può precedere quella di entrata'); renderStaffList(); return; }
      const wasGone = !!s.removed; s.from = nf; s.to = nt;
      const goneNow = !!(nt && nt < todayLocalIso());
      if(goneNow) s.removed = true; else if(!isFrom && s.removed) s.removed = false;      // una nuova data di uscita futura (o vuota) la/lo rimette in servizio
      await saveKey('staff', staff);
      await staffWindowSync(s, true);
      if(s.removed && !wasGone && window.__adminStaffActive) window.__adminStaffActive(s.id, false);
      if(!s.removed && wasGone && window.__adminStaffActive) window.__adminStaffActive(s.id, true);
      absenceCounters = await computeAbsenceCounters();
      renderStaffList(); renderGrid();
    });
  });
  el.querySelectorAll('.editName').forEach(inp=>{
    inp.addEventListener('blur', async ()=>{
      const s = staff.find(x=>x.id===inp.dataset.id);
      if(!s) return;
      const v = inp.value.trim();
      if(v && v!==s.name){ s.name = v; await saveKey('staff', staff); renderGrid(); }
    });
  });
  el.querySelectorAll('.editCat').forEach(sel=>{
    sel.addEventListener('change', async ()=>{
      const s = staff.find(x=>x.id===sel.dataset.id);
      if(!s) return;
      s.cat = sel.value;
      if(s.cat==='chirurghi' && typeof s.manualTmsBacklog==='undefined') s.manualTmsBacklog = 0;
      if(s.cat==='specializzandi'){ if(typeof s.manualCat1==='undefined') s.manualCat1=0; if(typeof s.manualCat2==='undefined') s.manualCat2=0; }
      await saveKey('staff', staff);
      absenceCounters = await computeAbsenceCounters();
      renderStaffList(); renderGrid();
    });
  });
  el.querySelectorAll('.editRot').forEach(inp=>{
    inp.addEventListener('blur', async ()=>{
      const s = staff.find(x=>x.id===inp.dataset.id);
      if(!s) return;
      const v = inp.value.trim();
      if(v!==(s.rot||'')){ s.rot = v; await saveKey('staff', staff); renderGrid(); }
    });
  });
  el.querySelectorAll('.staffRow').forEach(row=>{
    row.addEventListener('dragstart', ()=>{ row.classList.add('dragging'); });
    row.addEventListener('dragend', ()=>{ row.classList.remove('dragging'); });
  });
  el.querySelectorAll('.staffCatList').forEach(list=>{
    list.addEventListener('dragover', e=>{
      e.preventDefault();
      const dragging = list.querySelector('.dragging');
      if(!dragging || dragging.closest('.staffCatList')!==list) return;
      const after = getDragAfterElement(list, e.clientY);
      if(after==null) list.appendChild(dragging);
      else list.insertBefore(dragging, after);
    });
    list.addEventListener('drop', async e=>{
      e.preventDefault();
      const catId = list.dataset.cat;
      const newOrderIds = [...list.querySelectorAll('.staffRow')].map(r=>r.dataset.id);
      if(newOrderIds.length===0) return;
      const reordered = newOrderIds.map(id=> staff.find(s=>s.id===id)).filter(Boolean);
      staff = CATS.flatMap(c=> c.id===catId ? reordered : staff.filter(s=>s.cat===c.id));
      await saveKey('staff', staff);
      renderGrid();
    });
  });
}

// ---------- Rules manager ----------
document.getElementById('btnRules').addEventListener('click', openRulesModal);
function openRulesModal(){
  const ov = document.createElement('div');
  ov.className = 'overlay';
  ov.innerHTML = `
    <div class="modal">
      <button class="modal-close" id="closeRules">✕</button>
      <h2>Regole ricorrenti</h2>
      <p class="hint">Definisci turni fissi (es. "Radaelli · Giovedì · Tumor Board") scegliendo dalla libreria turni. Le regole non vengono inserite da sole: premi "Applica regole a questa settimana" nella barra in alto e valgono solo per la settimana che stai guardando (le altre non cambiano). Non sovrascrivono mai un turno già inserito.</p>
      <div class="rule-form">
        <select id="ruleStaff">${staff.filter(s=>!staffGone(s)).map(s=>`<option value="${s.id}">${s.name}</option>`).join('')}</select>
        <select id="ruleDay">${DAYS.map((d,i)=>`<option value="${i}">${d}</option>`).join('')}</select>
        <select id="ruleText">${turnoLibrary.slice().sort((a,b)=>a.text.localeCompare(b.text,'it')).map(l=>`<option value="${escapeAttr(l.text)}">${escapeHtml(l.text)}</option>`).join('')}</select>
        <button class="btn-primary" id="addRuleBtn" style="background:var(--accent); color:#fff;">Aggiungi</button>
      </div>
      <div class="rule-list" id="rulesList"></div>
    </div>`;
  document.body.appendChild(ov);
  document.getElementById('closeRules').addEventListener('click', ()=> ov.remove());
  ov.addEventListener('click', e=>{ if(e.target===ov) ov.remove(); });
  renderRulesList();
  document.getElementById('addRuleBtn').addEventListener('click', async ()=>{
    const staffId = document.getElementById('ruleStaff').value;
    const day = +document.getElementById('ruleDay').value;
    const text = document.getElementById('ruleText').value;
    if(!text) return;
    rules.push({id:'r'+Date.now().toString(36), staffId, day, text});
    await saveKey('rules', rules);
    renderRulesList();
  });
}
function renderRulesList(){
  const el = document.getElementById('rulesList');
  el.innerHTML = rules.map(r=>{
    const s = staff.find(x=>x.id===r.staffId);
    const c = colorForPill(r.text);
    return `<div class="rule-item">
      <b>${s?s.name:'—'}${s&&s.removed?' <span class="hint" style="margin:0">(rimosso: la regola non si applica)</span>':''}</b>
      <span class="day">${DAYS[r.day]}</span>
      <span class="pill" style="background:${c.bg}; color:${c.fg}; display:inline-block; margin:0;">${escapeHtml(r.text)}</span>
      <button class="btn-danger btn-small" data-rmrule="${r.id}">Elimina</button>
    </div>`;
  }).join('') || '<p class="hint">Nessuna regola definita.</p>';
  el.querySelectorAll('[data-rmrule]').forEach(btn=>{
    btn.addEventListener('click', async ()=>{
      rules = rules.filter(r=>r.id!==btn.dataset.rmrule);
      await saveKey('rules', rules);
      renderRulesList();
    });
  });
}

// ---------- Contatori assenze specializzandi ----------
document.getElementById('btnCounters').addEventListener('click', openCountersModal);
function openCountersModal(){
  const ov = document.createElement('div');
  ov.className = 'overlay';
  ov.innerHTML = `
    <div class="modal">
      <button class="modal-close" id="closeCounters">✕</button>
      <h2>Contatori assenze specializzandi</h2>
      <p class="hint">Totale sulle settimane <strong>pubblicate</strong> (le modifiche in bozza non ancora pubblicate non vengono conteggiate — pubblica la settimana per farle rientrare nel conto), classificato in due categorie: 1) Lezione / Congresso · 2) Permesso / Ferie. Il campo "correzione" ti permette di forzare il conteggio (es. un'assenza avvenuta prima di usare l'app) sommandolo/sottraendolo al totale calcolato.</p>
      <div id="countersBody"><p class="hint">Calcolo in corso…</p></div>
    </div>`;
  document.body.appendChild(ov);
  document.getElementById('closeCounters').addEventListener('click', ()=> ov.remove());
  ov.addEventListener('click', e=>{ if(e.target===ov) ov.remove(); });
  renderCounters();
}
async function renderCounters(){
  absenceCounters = await computeAbsenceCounters();
  const body = document.getElementById('countersBody');
  if(!body) return;
  const specs = staff.filter(s=>s.cat==='specializzandi');
  if(specs.length===0){ body.innerHTML = '<p class="hint">Nessuno specializzando in elenco.</p>'; return; }
  body.innerHTML = '<div class="rule-list">' + specs.map(s=>{
    const c = absenceCounters[s.id] || {cat1:0, cat2:0};
    const t1 = c.cat1 + (s.manualCat1||0), t2 = c.cat2 + (s.manualCat2||0);
    return `<div class="rule-item" style="flex-wrap:wrap;">
      <b style="min-width:120px;">${escapeHtml(s.name)}</b>
      <span class="txt">Lezione/Congresso: <strong>${t1}</strong> <input type="number" class="manualAdj" data-id="${s.id}" data-cat="1" value="${s.manualCat1||0}" title="Correzione manuale"></span>
      <span class="txt">Permesso/Ferie: <strong>${t2}</strong> <input type="number" class="manualAdj" data-id="${s.id}" data-cat="2" value="${s.manualCat2||0}" title="Correzione manuale"></span>
    </div>`;
  }).join('') + '</div>';
  body.querySelectorAll('.manualAdj').forEach(inp=>{
    inp.addEventListener('change', async ()=>{
      const s = staff.find(x=>x.id===inp.dataset.id);
      if(!s) return;
      const v = parseInt(inp.value,10) || 0;
      if(inp.dataset.cat==='1') s.manualCat1 = v; else s.manualCat2 = v;
      await saveKey('staff', staff);
      renderCounters();
    });
  });
  renderGrid();
}

// ---------- Libreria turni (drag & drop + dashboard colori) ----------
document.getElementById('btnPalette').addEventListener('click', ()=>{
  document.getElementById('palette').classList.toggle('open');
});
document.getElementById('closePalette').addEventListener('click', ()=>{
  document.getElementById('palette').classList.remove('open');
});
let selectedNewColor = FIXED_PALETTE[0].hex;
let selectedNewCats = CATS.map(c=>c.id);
let openColorPickerId = null;
let openCatPickerId = null;
function renderPalette(){
  const el = document.getElementById('paletteRow');
  const visible = turnoLibrary
    .filter(l=> paletteFilter==='tutti' || (l.categories||[]).includes(paletteFilter))
    .slice()
    .sort((a,b)=>{
      const ia = paletteSortIndex(a.bg), ib = paletteSortIndex(b.bg);
      if(ia!==ib) return ia-ib;
      return a.text.localeCompare(b.text,'it');
    });
  el.innerHTML = visible.map(l=>`
    <div class="libitem">
      <span class="dragpill" draggable="true" data-text="${escapeAttr(l.text)}" style="background:${l.bg};">${escapeHtml(l.text)}</span>
      <button class="catbadge" data-id="${l.id}" title="Categorie">${catLabelFor(l.categories)}</button>
      <div class="catPanel ${openCatPickerId===l.id?'open':''}" data-catpanel="${l.id}">
        ${CATS.map(c=>`<label class="catcheck"><input type="checkbox" class="catcheckbox" data-id="${l.id}" data-cat="${c.id}" ${(l.categories||[]).includes(c.id)?'checked':''}> ${c.label}</label>`).join('')}
      </div>
      <button class="colordot" data-id="${l.id}" style="background:${l.bg};" title="Cambia colore"></button>
      <div class="swatchPanel ${openColorPickerId===l.id?'open':''}" data-panel="${l.id}">
        ${FIXED_PALETTE.map(sw=>`<button class="swatch ${sw.hex.toLowerCase()===String(l.bg).toLowerCase()?'selected':''}" data-id="${l.id}" data-hex="${sw.hex}" style="background:${sw.hex};" title="${sw.name}"></button>`).join('')}
      </div>
      <button class="rmx" data-id="${l.id}">✕</button>
    </div>`).join('') || '<p class="hint">Nessun turno per questa categoria. Aggiungine uno qui sotto.</p>';
  el.querySelectorAll('.dragpill').forEach(p=>{
    p.addEventListener('dragstart', e=>{ e.dataTransfer.setData('text/plain', p.dataset.text); e.dataTransfer.effectAllowed='copy'; });
  });
  el.querySelectorAll('.colordot').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      openCatPickerId = null;
      openColorPickerId = openColorPickerId===btn.dataset.id ? null : btn.dataset.id;
      renderPalette();
    });
  });
  el.querySelectorAll('.catbadge').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      openColorPickerId = null;
      openCatPickerId = openCatPickerId===btn.dataset.id ? null : btn.dataset.id;
      renderPalette();
    });
  });
  el.querySelectorAll('.swatchPanel .swatch').forEach(sw=>{
    sw.addEventListener('click', async ()=>{
      const item = turnoLibrary.find(x=>x.id===sw.dataset.id);
      if(!item) return;
      item.bg = sw.dataset.hex;
      item.fg = '#000000';
      openColorPickerId = null;
      await saveKey('turnoLibrary', turnoLibrary);
      renderPalette(); renderGrid();
    });
  });
  el.querySelectorAll('.catcheckbox').forEach(cb=>{
    cb.addEventListener('change', async ()=>{
      const item = turnoLibrary.find(x=>x.id===cb.dataset.id);
      if(!item) return;
      let cats = item.categories || [];
      if(cb.checked){ if(!cats.includes(cb.dataset.cat)) cats.push(cb.dataset.cat); }
      else{
        const next = cats.filter(c=>c!==cb.dataset.cat);
        if(next.length===0){ cb.checked = true; return; } // deve restarne almeno una
        cats = next;
      }
      item.categories = cats;
      await saveKey('turnoLibrary', turnoLibrary);
      renderPalette(); renderGrid();
    });
  });
  el.querySelectorAll('.rmx').forEach(btn=>{
    btn.addEventListener('click', async ()=>{
      turnoLibrary = turnoLibrary.filter(x=>x.id!==btn.dataset.id);
      await saveKey('turnoLibrary', turnoLibrary);
      renderPalette();
    });
  });
  renderNewTurnoSwatches();
  renderNewTurnoCats();
}
function renderNewTurnoCats(){
  const el = document.getElementById('newTurnoCats');
  if(!el) return;
  el.innerHTML = CATS.map(c=>`<label class="catcheck"><input type="checkbox" class="newcat" data-cat="${c.id}" ${selectedNewCats.includes(c.id)?'checked':''}> ${c.label}</label>`).join('');
  el.querySelectorAll('.newcat').forEach(cb=>{
    cb.addEventListener('change', ()=>{
      if(cb.checked){ if(!selectedNewCats.includes(cb.dataset.cat)) selectedNewCats.push(cb.dataset.cat); }
      else{
        const next = selectedNewCats.filter(c=>c!==cb.dataset.cat);
        if(next.length===0){ cb.checked = true; return; }
        selectedNewCats = next;
      }
    });
  });
}
function renderNewTurnoSwatches(){
  const el = document.getElementById('newTurnoSwatches');
  el.innerHTML = FIXED_PALETTE.map(sw=>`<button class="swatch ${sw.hex===selectedNewColor?'selected':''}" data-hex="${sw.hex}" style="background:${sw.hex};" title="${sw.name}"></button>`).join('');
  el.querySelectorAll('.swatch').forEach(sw=>{
    sw.addEventListener('click', ()=>{
      selectedNewColor = sw.dataset.hex;
      renderNewTurnoSwatches();
    });
  });
}
document.getElementById('addTurnoBtn').addEventListener('click', async ()=>{
  const textEl = document.getElementById('newTurnoText');
  const text = textEl.value.trim();
  if(!text) return;
  turnoLibrary.push({id:'t'+Date.now().toString(36), text, bg:selectedNewColor, fg:'#000000', categories:[...selectedNewCats]});
  await saveKey('turnoLibrary', turnoLibrary);
  textEl.value='';
  renderPalette();
});

// ---------- TMS chirurghi ----------
document.getElementById('btnTms').addEventListener('click', openTmsModal);
function openTmsModal(){
  const ov = document.createElement('div');
  ov.className = 'overlay';
  ov.innerHTML = `
    <div class="modal">
      <button class="modal-close" id="closeTms">✕</button>
      <h2>TMS chirurghi</h2>
      <p class="hint">Il TMS "da fare" attribuito d'ufficio è quello del mese precedente al mese della settimana che stai visualizzando in griglia (non necessariamente il mese di oggi) — così vedi subito chi tocca anche quando prepari settimane future. Qui sotto i turni passati/in corso rispetto a quel riferimento, con lo stato di completamento; i mesi successivi sono solo pianificazione.</p>
      <h3 style="margin-top:0;">Correzione manuale arretrati</h3>
      <p class="hint">Forza il numero di arretrati mostrato nel badge in griglia (es. un TMS risultava arretrato nel sistema ma è stato completato altrove, o viceversa). Non modifica lo stato dei singoli mesi qui sotto.</p>
      <div class="rule-list" id="tmsManualBody" style="margin-bottom:18px;"></div>
      <div id="tmsBody"><p class="hint">Caricamento…</p></div>
    </div>`;
  document.body.appendChild(ov);
  document.getElementById('closeTms').addEventListener('click', ()=> ov.remove());
  ov.addEventListener('click', e=>{ if(e.target===ov) ov.remove(); });
  renderTmsManual();
  renderTmsList();
}
function renderTmsManual(){
  const el = document.getElementById('tmsManualBody');
  if(!el) return;
  const chir = staff.filter(s=>s.cat==='chirurghi' && !staffGone(s));
  el.innerHTML = chir.map(s=>{
    const info = tmsInfoFor(s.id);
    return `<div class="rule-item">
      <b style="min-width:100px;">${escapeHtml(s.name)}</b>
      <span class="txt">Arretrati reali: <strong>${info.backlog.length}</strong></span>
      <span class="txt">Correzione: <input type="number" class="manualAdj" data-id="${s.id}" value="${s.manualTmsBacklog||0}" title="Forza il numero di arretrati"></span>
    </div>`;
  }).join('') || '<p class="hint">Nessun chirurgo in elenco.</p>';
  el.querySelectorAll('.manualAdj').forEach(inp=>{
    inp.addEventListener('change', async ()=>{
      const s = staff.find(x=>x.id===inp.dataset.id);
      if(!s) return;
      s.manualTmsBacklog = parseInt(inp.value,10) || 0;
      await saveKey('staff', staff);
      renderGrid();
    });
  });
}
function renderTmsList(){
  const body = document.getElementById('tmsBody');
  if(!body) return;
  const currentMonth = referenceMonth();
  const past = tms.filter(r=>r.month<=currentMonth).sort((a,b)=> b.month.localeCompare(a.month));
  const future = tms.filter(r=>r.month>currentMonth).sort((a,b)=> a.month.localeCompare(b.month));
  body.innerHTML = '<div class="rule-list">' + past.map(r=>{
    const s = staff.find(x=>x.id===r.staffId);
    return `<div class="rule-item tms-row">
      <span class="day" style="min-width:100px;">${monthLabel(r.month)}</span>
      <b style="min-width:100px;">${s?escapeHtml(s.name):r.staffId}</b>
      <span class="txt">${r.completato?'<span class="tms-badge tms-ok">Completato</span>':'<span class="tms-badge tms-due">Da completare</span>'}</span>
      <button class="btn-small" data-toggle="${r.id}">${r.completato?'Segna da fare':'Segna completato'}</button>
    </div>`;
  }).join('') + '</div>' +
  (future.length? `<p class="hint" style="margin-top:14px;">Prossime assegnazioni pianificate: ${future.slice(0,6).map(r=>{ const s=staff.find(x=>x.id===r.staffId); return monthLabel(r.month)+' → '+(s?escapeHtml(s.name):r.staffId); }).join(' · ')}</p>` : '');
  body.querySelectorAll('[data-toggle]').forEach(btn=>{
    btn.addEventListener('click', async ()=>{
      const r = tms.find(x=>x.id===btn.dataset.toggle);
      if(!r) return;
      r.completato = !r.completato;
      await saveKey('tms', tms);
      renderTmsList();
      renderGrid();
    });
  });
}

// ---------- Turni specializzandi (riempimento automatico da ruoli Alfa/Bravo/Charlie/Delta/Sierra/Tango) ----------
document.getElementById('btnSpecRoles').addEventListener('click', openSpecRolesModal);

// --- Turni-tipo specializzandi -------------------------------------------------
// I turni si preparano la settimana prima: la finestra lavora sulla settimana SUCCESSIVA a quella visualizzata.
// Ogni ruolo ha uno schema (7 giorni, più turni per giorno). Si parte dallo schema predefinito (o da quello
// personalizzato salvato) e lo si può modificare per la settimana, opzionalmente salvandolo come nuovo predefinito.
function defaultRoleDays(role){ return role.days.map(t=> Array.isArray(t) ? [...t] : (t ? [t] : [])); }
function baseRoleDays(role){
  const t = specTemplate[role.id];
  return (t && t.length===7) ? t.map(d=>[...d]) : defaultRoleDays(role);
}
function effectiveRoleDays(role){
  const w = roleSchedules[role.id];
  return (w && w.length===7) ? w : baseRoleDays(role);
}
function fmtShortDate(d){ return String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0'); }

async function openSpecRolesModal(){
  // Elenco settimane tra cui scegliere: da quella corrente (reale) alle 12 successive, più quella visualizzata ora.
  const todayMonday = getMonday(new Date());
  const nextMonday = addDays(todayMonday,7);
  const weekList = [];
  for(let i=0;i<=12;i++) weekList.push(addDays(todayMonday,7*i));
  if(!weekList.some(w=>isoDate(w)===isoDate(currentMonday))) weekList.push(new Date(currentMonday));
  weekList.sort((x,y)=>x-y);
  function weekLabel(m){
    let t = fmtShortDate(m)+' – '+fmtShortDate(addDays(m,6))+' '+addDays(m,6).getFullYear();
    const tags = [];
    if(isoDate(m)===isoDate(todayMonday)) tags.push('settimana corrente');
    if(isoDate(m)===isoDate(nextMonday)) tags.push('settimana prossima');
    if(isoDate(m)===isoDate(currentMonday)) tags.push('visualizzata ora');
    return t + (tags.length? '  ('+tags.join(', ')+')' : '');
  }

  let target = new Date(nextMonday);       // di default: la settimana dopo quella in cui siamo oggi
  let draftAssign = {};
  const draftDays = {};
  async function loadTarget(){
    const tdata = await loadKey(weekKey(target), null);
    const tv2 = !!(tdata && tdata.__v===2);
    draftAssign = Object.assign({}, tv2 ? (tdata.roleAssignments||{}) : {});
    SPEC_ROLES.forEach(r=>{
      const w = tv2 && tdata.roleSchedules && tdata.roleSchedules[r.id];
      draftDays[r.id] = ((w && w.length===7) ? w : baseRoleDays(r)).map(d=>[...d]);
    });
  }
  await loadTarget();

  const ov = document.createElement('div'); ov.className='overlay';
  ov.innerHTML = `
    <div class="modal spec-modal">
      <button class="modal-close" id="closeSpecRoles">✕</button>
      <h2>Turni specializzandi</h2>
      <div class="rule-item" style="margin-bottom:10px;">
        <b>Applica alla settimana:</b>
        <select id="specWeekSel">${weekList.map(w=>`<option value="${w.getTime()}" ${isoDate(w)===isoDate(target)?'selected':''}>${weekLabel(w)}</option>`).join('')}</select>
      </div>
      <p class="hint">Scegli chi fa ciascun turno-tipo e, se serve, apri "Personalizza turni" per cambiare i turni di ogni giorno (un turno per riga, oppure dalla libreria). "Applica" compila le celle della settimana scelta e ti porta a quella settimana. Non sovrascrive un turno già presente con lo stesso identico testo, e dopo puoi modificare, spostare o eliminare liberamente qualunque turno. Nota: per "Sala" del sabato lo schema prevede un solo specializzando tra Charlie e Sierra: se assegni entrambi i ruoli, correggi a mano in griglia chi dei due resta.</p>
      <div id="specRolesBody"></div>
      <div class="spec-actions">
        <label><input type="checkbox" id="specSaveDefault"> Salva queste personalizzazioni come schema predefinito per le prossime settimane</label>
        <button class="btn-small" id="specResetAll" type="button">Ripristina schema originale</button>
      </div>
      <button class="btn-primary" id="applySpecRolesBtn" style="background:var(--accent); color:#fff; margin-top:12px;"></button>
    </div>`;
  document.body.appendChild(ov);
  document.getElementById('closeSpecRoles').addEventListener('click', ()=> ov.remove());
  ov.addEventListener('click', e=>{ if(e.target===ov) ov.remove(); });
  function refreshApplyLabel(){
    document.getElementById('applySpecRolesBtn').textContent = 'Applica alla settimana '+fmtShortDate(target)+' – '+fmtShortDate(addDays(target,6));
  }
  refreshApplyLabel();

  const specList = staff.filter(s=>s.cat==='specializzandi' && !staffGone(s));
  const libOptions = turnoLibrary
    .filter(l=> !l.categories || l.categories.includes('specializzandi'))
    .slice().sort((a,b)=>a.text.localeCompare(b.text,'it'))
    .map(l=>`<option value="${escapeAttr(l.text)}">${escapeHtml(l.text)}</option>`).join('');
  const body = document.getElementById('specRolesBody');
  function renderBody(){
    const groups = [...new Set(SPEC_ROLES.map(r=>r.group))];
    body.innerHTML = groups.map(g=>{
      const roles = SPEC_ROLES.filter(r=>r.group===g);
      return `<div class="staffCatLabel">${g}</div>` + roles.map(r=>{
        const selected = draftAssign[r.id] || '';
        return `<div class="spec-role">
          <div class="rule-item">
            <b style="min-width:80px;">${r.label}</b>
            <select class="specRoleSel" data-role="${r.id}">
              <option value="">— nessuno —</option>
              ${specList.map(s=>`<option value="${s.id}" ${s.id===selected?'selected':''}>${escapeHtml(s.name)}</option>`).join('')}
            </select>
          </div>
          <details>
            <summary>Personalizza turni di ${r.label}</summary>
            <div class="spec-grid">
              ${DAYS.map((dn,i)=>`<label>${dn.slice(0,3)}<textarea class="specDayTa" data-role="${r.id}" data-day="${i}" spellcheck="false">${escapeHtml(draftDays[r.id][i].join('\n'))}</textarea><select class="specLibSel" data-role="${r.id}" data-day="${i}"><option value="">＋ dalla libreria…</option>${libOptions}</select></label>`).join('')}
            </div>
          </details>
        </div>`;
      }).join('');
    }).join('') || '<p class="hint">Nessuno specializzando in elenco.</p>';
    body.querySelectorAll('.specRoleSel').forEach(sel=>{
      sel.addEventListener('change', ()=>{
        if(sel.value) draftAssign[sel.dataset.role] = sel.value; else delete draftAssign[sel.dataset.role];
      });
    });
    body.querySelectorAll('.specDayTa').forEach(ta=>{
      ta.addEventListener('input', ()=>{
        draftDays[ta.dataset.role][+ta.dataset.day] = ta.value.split('\n').map(x=>x.trim()).filter(Boolean);
      });
    });
    body.querySelectorAll('.specLibSel').forEach(sel=>{
      sel.addEventListener('change', ()=>{
        const text = sel.value; if(!text) return;
        const role = sel.dataset.role, day = +sel.dataset.day;
        if(!draftDays[role][day].includes(text)) draftDays[role][day].push(text);
        sel.closest('label').querySelector('textarea').value = draftDays[role][day].join('\n');
        sel.value = '';
      });
    });
  }
  renderBody();

  document.getElementById('specWeekSel').addEventListener('change', async e=>{
    target = new Date(Number(e.target.value));
    await loadTarget();          // assegnazioni/personalizzazioni già salvate per quella settimana (o schema predefinito)
    refreshApplyLabel();
    renderBody();
  });

  document.getElementById('specResetAll').addEventListener('click', async ()=>{
    if(!(await askConfirm('Ripristinare lo schema originale per tutti i ruoli? (le personalizzazioni di questa finestra e lo schema predefinito salvato verranno scartati)', 'Ripristina'))) return;
    SPEC_ROLES.forEach(r=>{ draftDays[r.id] = defaultRoleDays(r); });
    specTemplate = {};
    saveKey('specTemplate', specTemplate);
    renderBody();
  });

  document.getElementById('applySpecRolesBtn').addEventListener('click', async ()=>{
    const saveDefault = document.getElementById('specSaveDefault').checked;
    ov.remove();
    currentMonday = new Date(target);     // si passa alla settimana scelta
    await loadWeek();
    roleAssignments = Object.assign({}, draftAssign);
    roleSchedules = {};
    SPEC_ROLES.forEach(r=>{ if(draftAssign[r.id]) roleSchedules[r.id] = draftDays[r.id].map(d=>[...d]); });
    if(saveDefault){
      SPEC_ROLES.forEach(r=>{ specTemplate[r.id] = draftDays[r.id].map(d=>[...d]); });
      await saveKey('specTemplate', specTemplate);
    }
    renderWeekNav(); renderPubInfo();
    applySpecRoles();
  });
}
function applySpecRoles(){
  let changed = false;
  SPEC_ROLES.forEach(role=>{
    const staffId = roleAssignments[role.id];
    if(!staffId) return;
    if(!entries[staffId]) entries[staffId] = [[],[],[],[],[],[],[]];
    effectiveRoleDays(role).forEach((texts, day)=>{
      (texts||[]).forEach(text=>{
        if(!text) return;
        const dayLines = entries[staffId][day];
        if(!dayLines.some(l=>lineText(l)===text)){
          dayLines.push(makeLine(text, null));
          changed = true;
        }
      });
    });
  });
  saveWeek(); // salva comunque assegnazioni e personalizzazioni, anche se non ci sono nuovi turni da aggiungere
  renderGrid();
  showStatusMsg(changed ? 'Turni specializzandi applicati alla settimana '+fmtShortDate(currentMonday) : 'Assegnazioni salvate (nessun nuovo turno da aggiungere)');
}


// ===================== ESTENSIONI VERSIONE ONLINE =====================
// Richieste permessi/ferie, app del personale, esportazioni compatibili con la finestra protetta di Claude.
let requests = [];
/* richieste approvate: ogni giorno può essere mostrato o no nella settimana pubblicata (r.hidden = elenco dei giorni nascosti) */
/* voci «derivate» da richieste approvate: riconosciute dall'etichetta r oppure perché coincidono con un giorno di una richiesta approvata di quella persona */
let reqIdxCache = null;
function reqIdx(){
  if(reqIdxCache) return reqIdxCache;
  const m = {};
  requests.forEach(r=>{ if(r.status!=='approved') return; reqItems(r).forEach(it=>{ m[r.staffId+'|'+it.d+'|'+itemText(it).trim().toLowerCase()] = r.id; }); });
  return (reqIdxCache = m);
}
function lineReqId(l, staffId, ds){
  if(l && typeof l==='object' && l.r) return l.r;
  return reqIdx()[staffId+'|'+ds+'|'+lineText(l).trim().toLowerCase()] || null;
}
function reqHiddenOn(id, ds){ const r = requests.find(x=>x.id===id); return !!(r && r.status==='approved' && Array.isArray(r.hidden) && r.hidden.indexOf(ds)>=0); }
function visibleEntries(ent, monday){
  const out = {};
  Object.keys(ent||{}).forEach(id=>{ out[id] = (ent[id]||[]).map((arr,di)=>{ const ds = ymdLocal(addDays(monday,di)); return (arr||[]).filter(l=>{ const rid = lineReqId(l, id, ds); return !(rid && reqHiddenOn(rid, ds)); }); }); });
  return out;
}
async function toggleReqDay(reqId, ds){
  const r = requests.find(x=>x.id===reqId); if(!r || r.status!=='approved') return false;
  const set = new Set(Array.isArray(r.hidden) ? r.hidden : []);
  if(set.has(ds)) set.delete(ds); else set.add(ds);
  hidBusy = true;
  try{
    r.hidden = [...set].sort(); await saveRequests();
    try{ await persistHidden(); showStatusMsg(set.has(ds) ? 'Nascosta dalla settimana pubblicata (resta approvata). Ripubblica la settimana per aggiornarla.' : 'Ora è mostrata nella settimana pubblicata. Ripubblica la settimana per aggiornarla.'); }
    catch(e){ showStatusMsg('Salvato qui, ma non sull\'app del personale: '+(e && e.message || 'errore')); }
  } finally { hidBusy = false; }
  try{ renderGrid(); }catch(e){}
  return true;
}
async function persistHidden(){
  if(!env.putHidden) return;
  const at = await env.putHidden(hidListLocal());
  hidAt = at || new Date().toISOString(); await saveKey('hiddenAt', hidAt);
}
let appSettings = {pass:'', wa:'', em:'', fm:'', dirty:false, lastStaffPublish:null};

function ymdLocal(d){ return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
function parseYmd(s){ const p = String(s).split('-').map(Number); return new Date(p[0], p[1]-1, p[2]); }
function dmyStr(s){ const p = String(s).split('-'); return p[2]+'/'+p[1]+'/'+p[0]; }
// La chiave di una settimana è isoDate(lunedì locale) = data UTC; in fusi orari a est di Greenwich è il giorno PRIMA del lunedì.
// Questa funzione ricava il vero lunedì (data locale) a partire dalla chiave, senza cambiare il formato delle chiavi (storico intatto).
function mondayFromKey(iso){
  const p = String(iso).split('-').map(Number);
  const dt = new Date(Date.UTC(p[0], p[1]-1, p[2]));
  const dow = dt.getUTCDay();
  if(dow===0) dt.setUTCDate(dt.getUTCDate()+1);
  else if(dow!==1) dt.setUTCDate(dt.getUTCDate() + (dow<=3 ? 1-dow : 8-dow));
  return new Date(dt.getUTCFullYear(), dt.getUTCMonth(), dt.getUTCDate());
}
function dayIndexOf(d){ return (d.getDay()+6)%7; }
const KINDS = {"ass": {"s": "Ferie", "l": "Ferie", "t": "Ferie", "cnt": 2}, "per": {"s": "Permesso", "l": "Permesso", "t": "Permesso", "hr": "opt", "cnt": 2}, "lez": {"s": "Lezione", "l": "Lezione", "t": "Lezione", "hr": "opt", "cnt": 1}, "cong": {"s": "Congresso / meeting", "l": "Congresso / meeting", "t": "Congresso", "hr": "opt", "cnt": 1}, "pres": {"s": "Presente", "l": "Presente", "t": "Presente", "hr": "opt"}, "sw": {"s": "Smart working", "l": "Smart working", "t": "Smart-Working", "hr": "opt"}, "abs": {"s": "Assente", "l": "Assente", "t": "Assente", "hr": "opt"}};
const CAT_KINDS = {"chirurghi": ["ass", "per", "lez", "cong"], "specializzandi": ["ass", "per", "lez", "cong"], "datamanager": ["pres", "sw", "abs"]};
function itemText(it){ const k = KINDS[it.k]; return k ? k.t + (it.h ? ' '+it.h : '') : String(it.k); }
// Elenco giorni di una richiesta. Le richieste nel vecchio formato (periodo + tipo) vengono convertite.
function reqItems(r){
  if(Array.isArray(r.items)) return r.items;
  const out = []; let d = parseYmd(r.from); const end = parseYmd(r.to || r.from);
  while(d<=end && out.length<400){
    if(r.weekend || dayIndexOf(d)<5) out.push({d:ymdLocal(d), k: r.type==='ferie' ? 'ass' : 'per', h: r.type==='permesso' ? (r.hours||'') : ''});
    d = addDays(d,1);
  }
  return out;
}
function reqRange(r){ const it = reqItems(r); return it.length ? [it[0].d, it[it.length-1].d] : [r.from||'', r.to||r.from||'']; }
function staffNameById(id){ const s = staff.find(x=>x.id===id); return s ? s.name : id; }

async function loadExt(){
  requests = await loadKey('requests', []); reqIdxCache = null;
  const s = await loadKey('appSettings', null);
  if(s) appSettings = Object.assign(appSettings, s);
}
async function saveRequests(){ reqIdxCache = null; await saveKey('requests', requests); updateReqBadge(); }
async function saveSettings(){ await saveKey('appSettings', appSettings); updateStaffAppBadge(); }
async function markDirty(){ if(!appSettings.dirty){ appSettings.dirty = true; await saveSettings(); } }
function updateReqBadge(){
  const n = requests.filter(r=>r.status==='pending').length;
  const b = document.getElementById('btnRequests');
  if(b) b.innerHTML = 'Richieste' + (n ? ` <span class="reqbadge">${n}</span>` : '');
}
function updateStaffAppBadge(){
  const b = document.getElementById('btnStaffApp');
  if(b) b.innerHTML = 'Personale online' + (appSettings.dirty ? ' <span class="reqbadge" title="Ci sono modifiche non ancora pubblicate al personale">●</span>' : '');
}

// ---- conferma dentro la pagina (confirm() del browser è disattivato nella finestra di Claude)
function askConfirm(message, okLabel){
  return new Promise(resolve=>{
    const ov = document.createElement('div'); ov.className = 'overlay'; ov.style.zIndex = 80;
    ov.innerHTML = `<div class="modal" style="max-width:440px"><p style="margin:0 0 16px;font-size:14.5px;line-height:1.5">${escapeHtml(message)}</p>
      <div style="display:flex;gap:8px;justify-content:flex-end"><button class="btn-small" id="cfNo">Annulla</button><button class="btn-primary" id="cfYes" style="background:var(--accent);color:#fff">${escapeHtml(okLabel||'Conferma')}</button></div></div>`;
    document.body.appendChild(ov);
    const done = v=>{ ov.remove(); resolve(v); };
    ov.querySelector('#cfNo').onclick = ()=>done(false);
    ov.querySelector('#cfYes').onclick = ()=>done(true);
    ov.addEventListener('click', e=>{ if(e.target===ov) done(false); });
  });
}

// ---- inserimento / rimozione automatica nei turni
function applyRulesTo(ent, mon){
  rules.forEach(r=>{
    if(!ruleActive(r.staffId, mon)) return;
    if(!ent[r.staffId]) ent[r.staffId] = [[],[],[],[],[],[],[]];
    const dl = ent[r.staffId][r.day];
    if(!dl.some(l=> lineText(l)===r.text)) dl.push(makeLine(r.text, null));
  });
}
async function mutateWeek(mon, fn){
  if(isoDate(mon)===isoDate(currentMonday)){
    const ch = fn(entries);
    if(ch) saveWeek();
    return ch;
  }
  const key = weekKey(mon);
  const data = await loadKey(key, null);
  let ent, ra = {}, rs = {};
  if(data && data.__v===2){ ent = normalizeEntries(data.entries||{}); ra = data.roleAssignments||{}; rs = data.roleSchedules||{}; }
  else if(data){ ent = normalizeEntries(data); }
  else { ent = {}; staff.forEach(s=>{ if(!s.removed) ent[s.id] = [[],[],[],[],[],[],[]]; }); }   // le regole ricorrenti si applicano solo col pulsante, mai da sole
  const ch = fn(ent);
  if(ch) await saveKey(key, {__v:2, entries:ent, roleAssignments:ra, roleSchedules:rs});
  return ch;
}
async function removeRequestLines(id){
  let touched = 0;
  const strip = ent=>{
    let ch = false;
    Object.keys(ent).forEach(sid=>{
      (ent[sid]||[]).forEach((dl,di)=>{
        const keep = (dl||[]).filter(l=> !(l && typeof l==='object' && l.r===id));
        if(keep.length!==(dl||[]).length){ ent[sid][di] = keep; ch = true; }
      });
    });
    return ch;
  };
  if(strip(entries)){ saveWeek(); touched++; }
  let keys = [];
  try{ const r = await window.storage.list('week:', false); keys = (r && r.keys) || []; }catch(e){}
  for(const k of keys){
    if(k === weekKey(currentMonday)) continue;
    const data = await loadKey(k, null); if(!data) continue;
    const isV2 = data.__v===2;
    const ent = normalizeEntries(isV2 ? (data.entries||{}) : data);
    if(strip(ent)){
      await saveKey(k, isV2 ? Object.assign({}, data, {entries:ent}) : {__v:2, entries:ent, roleAssignments:{}, roleSchedules:{}});
      touched++;
    }
  }
  return touched;
}
async function addRequestLines(r, minD){
  const byWeek = new Map();
  reqItems(r).filter(it=> !minD || it.d>=minD).forEach(it=>{
    const d = parseYmd(it.d); const mon = getMonday(d); const k = isoDate(mon);
    if(!byWeek.has(k)) byWeek.set(k, {mon, list:[]});
    byWeek.get(k).list.push({di: dayIndexOf(d), text: itemText(it)});
  });
  let published = 0, added = 0;
  for(const {mon, list} of byWeek.values()){
    const chg = await mutateWeek(mon, ent=>{
      if(!ent[r.staffId]) ent[r.staffId] = [[],[],[],[],[],[],[]];
      let ch = false;
      list.forEach(({di, text})=>{
        const dl = ent[r.staffId][di];
        if(!dl.some(l=> lineText(l).toLowerCase()===text.toLowerCase())){ dl.push({t:text, c:null, r:r.id}); ch = true; }
      });
      return ch;
    });
    if(chg) added++;
    try{ const h = await loadKey(publishedKey(mon), []); if(h && h.length) published++; }catch(e){}
  }
  return {weeks: byWeek.size, published, added};
}
/* le richieste approvate che mancano nei turni (da questa settimana in poi) vengono rimesse: serve se un'importazione dall'app le aveva tolte */
async function restoreApprovedLines(){
  let n = 0;
  try{
    const minD = isoDate(getMonday(new Date()));
    for(const r of requests){
      if(r.status!=='approved') continue;
      const info = await addRequestLines(r, minD);
      if(info && info.added) n += info.added;
    }
  }catch(e){ console.error('restore', e); }
  return n;
}
async function writeDecision(r){
  if(!env.db) return;
  try{ await env.db.collection('dec').doc(r.id).set({s: r.status==='approved'?'a':r.status==='denied'?'d':'p', n: r.adminNote||''}); }catch(e){ console.error('dec', e); }
}
async function dropRemote(id){
  if(!env.db) return;
  try{ await env.db.collection('dec').doc(id).delete(); }catch(e){}
  try{ await env.db.collection('rq').doc(id).delete(); }catch(e){}
}
const YMD_RE = /^\d{4}-\d{2}-\d{2}$/;
function cleanIncoming(d){
  if(!d || typeof d!=='object') return null;
  const id = String(d.id||''); if(!/^[a-z0-9]{6,40}$/.test(id)) return null;
  if(!staff.some(x=>x.id===d.staffId)) return null;
  const st0 = (d.st==='approved'||d.st==='denied') ? d.st : 'pending';
  const base = {id, staffId:d.staffId, note:String(d.note||'').slice(0,500), status:st0, adminNote:String(d.reply||'').slice(0,500), decidedAt: st0==='pending' ? null : (d.decided||new Date().toISOString()),
    created:(typeof d.created==='string' && d.created) ? d.created : new Date().toISOString(), source:'app'};
  if(Array.isArray(d.items)){
    const items = [];
    for(const it of d.items.slice(0,62)){
      if(!it || !YMD_RE.test(String(it.d||'')) || !KINDS[it.k]) return null;
      items.push({d:it.d, k:it.k, h:String(it.h||'').slice(0,40)});
    }
    if(!items.length) return null;
    items.sort((a,b)=> a.d<b.d?-1:1);
    return Object.assign(base, {items});
  }
  if(d.type!=='ferie' && d.type!=='permesso') return null;
  if(!YMD_RE.test(String(d.from||'')) || !YMD_RE.test(String(d.to||d.from||''))) return null;
  const to = String(d.to||d.from); if(to < d.from) return null;
  return Object.assign(base, {type:d.type, from:d.from, to, hours:String(d.hours||'').slice(0,40), weekend:false});
}
let remoteBusy = false, remoteQueue = null, restoredOnce = false;
async function mergeRemote(snap){
  if(remoteBusy){ remoteQueue = snap; return; }
  remoteBusy = true;
  try{
    const fresh = [], changed = [];
    snap.docs.forEach(d=>{
      const c = cleanIncoming(Object.assign({}, d.data()||{}, {id: d.id}));
      if(!c) return;
      const ex = requests.find(r=>r.id===c.id);
      if(!ex) fresh.push(c);
      else if(ex.status==='pending' && c.status!=='pending') changed.push([ex, c]);   // deciso altrove (es. dal telefono)
    });
    for(const [ex, c] of changed){
      ex.status = c.status; ex.adminNote = c.adminNote; ex.decidedAt = c.decidedAt;
      if(c.status==='approved'){ try{ await addRequestLines(ex); }catch(e){ console.error(e); } }
    }
    if(changed.length){ await saveRequests(); try{ await refreshCounters(); renderGrid(); }catch(e){} const ov0 = document.getElementById('reqRefresh'); if(ov0) ov0.click(); }
    if(fresh.length){
      fresh.forEach(c=> requests.push(c));
      for(const c of fresh){ if(c.status==='approved'){ try{ await addRequestLines(c); }catch(e){ console.error(e); } } }
      await saveRequests();
      try{ await refreshCounters(); renderGrid(); }catch(e){}
      const nPend = fresh.filter(c=>c.status==='pending').length;
      if(nPend) showStatusMsg(nPend===1 ? 'Nuova richiesta da '+staffNameById(fresh.find(c=>c.status==='pending').staffId) : nPend+' nuove richieste dal personale');
      const ov = document.getElementById('reqRefresh'); if(ov) ov.click();
    }
  }catch(e){ console.error('rq', e); }
  if(!restoredOnce){
    restoredOnce = true;
    const rest = await restoreApprovedLines();
    if(rest){ try{ renderGrid(); await refreshCounters(); }catch(e){} showStatusMsg('Rimesse '+rest+' voci di richieste approvate (ferie/permessi) che mancavano nei turni: pubblica le settimane interessate.'); }
  }
  lastTickAt = Date.now(); try{ updateStatusBar(); }catch(e){}
  remoteBusy = false;
  if(remoteQueue){ const q = remoteQueue; remoteQueue = null; mergeRemote(q); }
}

// ---- Sala Op: indicazioni del Master SalaOp (sola lettura: le vede chi prepara i turni)
let orRows = [], orSig = '', orMap = {};
function isoLocal(d){ return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
function orRebuild(){ orMap = {}; orRows.forEach(r=>{ const k = r.person_key+'|'+r.day; (orMap[k] = orMap[k] || []).push(r); }); }
function orWhen(iso){ const d = new Date(iso); return isNaN(d) ? '' : d.toLocaleDateString('it-IT',{day:'2-digit',month:'2-digit'})+' '+d.toLocaleTimeString('it-IT',{hour:'2-digit',minute:'2-digit'}); }
// richieste ancora in sospeso: promemoria tratteggiato nella griglia (non fa parte dei turni, non si stampa); quelle approvate diventano turni normali
function reqPendingTags(td, staffId, dayIdx){
  const ds = isoLocal(addDays(currentMonday, dayIdx));
  requests.forEach(r=>{
    if(r.status!=='pending' || r.staffId!==staffId) return;
    reqItems(r).forEach(it=>{
      if(it.d!==ds || !KINDS[it.k]) return;
      const d = document.createElement('div'); d.className = 'reqTag';
      d.title = 'Richiesta in attesa di decisione: non è ancora un turno';
      d.textContent = itemText(it)+' · in attesa';
      td.insertBefore(d, td.firstChild);
    });
  });
}
window.__orTag = function(td, staffId, dayIdx){
  try{ reqPendingTags(td, staffId, dayIdx); }catch(e){}
  const rows = orMap[staffId+'|'+isoLocal(addDays(currentMonday, dayIdx))]; if(!rows) return;
  rows.slice().reverse().forEach(r=>{
    const d = document.createElement('div'); d.className = 'orTag '+r.role;
    d.title = 'Suggerimento del Master SalaOp — '+r.by+' · '+orWhen(r.at)+(r.note ? ' — '+r.note : '');
    d.innerHTML = '<b>'+escapeHtml(r.room)+'</b> · '+(r.role==='primo' ? '1° operatore' : '2° operatore')+'<span class="by">suggerito da '+escapeHtml(r.by)+'</span>'+(r.note ? '<span class="by">'+escapeHtml(r.note)+'</span>' : '');
    td.insertBefore(d, td.firstChild);
  });
};
function orWeekRows(){ const a = isoLocal(currentMonday), b = isoLocal(addDays(currentMonday,6)); return orRows.filter(r=>r.day>=a && r.day<=b); }
function updateOrBadge(){
  const b = document.getElementById('btnOr'); if(!b) return;
  const n = orWeekRows().length;
  b.innerHTML = 'Suggerimenti sala' + (n ? ` <span class="reqbadge" title="Suggerimenti del Master SalaOp per la settimana in griglia">${n}</span>` : '');
}
window.__orPaint = function(){
  document.querySelectorAll('td.cell').forEach(td=>{
    if(td.classList.contains('editing')) return;
    td.querySelectorAll('.orTag,.reqTag').forEach(x=>x.remove());
    window.__orTag(td, td.dataset.staff, +td.dataset.day);
  });
  updateOrBadge();
};
// ---- due viste della settimana: Programmazione (bozza di lavoro) e Settimana pubblicata (quella che vede il personale, sola lettura)
let viewMode = (()=>{ try{ return localStorage.getItem('turni_console_view')==='pub' ? 'pub' : 'prog'; }catch(e){ return 'prog'; } })();
let pubSnap = {key:'', version:0, at:'', entries:null, sig:''};
let lastTickAt = Date.now();
const textKey = l => lineText(l).trim().toLowerCase();
function snapForWeek(){ return pubSnap.key===publishedKey(currentMonday) ? pubSnap : null; }
function pubSnapSet(key, history){
  const last = (history && history.length) ? history[history.length-1] : null;
  const next = {key, version:last?last.version:0, at:last?last.publishedAt:'', entries:last?(last.entries||{}):null};
  next.sig = key+'|'+next.version+'|'+next.at;
  const changed = next.sig!==pubSnap.sig;
  pubSnap = next;
  if(key!==publishedKey(currentMonday)) return;
  if(viewMode==='pub'){ if(changed || !document.querySelector('.rosterPanel.ro')) renderGrid(); }
  else if(changed || document.querySelector('.rosterPanel')) diffPaintAll();
  updateStatusBar();
}
function diffTag(td, staffId, day){
  td.querySelectorAll('.diffGone').forEach(x=>x.remove());
  td.querySelectorAll('.pill.diffNew').forEach(x=>x.classList.remove('diffNew'));
  if(viewMode!=='prog') return;
  const snap = snapForWeek(); if(!snap || !snap.entries) return;
  const dsD = ymdLocal(addDays(currentMonday, day));
  const pool = ((snap.entries[staffId]||[])[day]||[]).filter(l=> !lineReqId(l, staffId, dsD)).map(l=>[textKey(l), lineText(l)]);
  td.querySelectorAll('.pill').forEach(p=>{
    if(lineReqId({t:p.dataset.text||''}, staffId, dsD) || p.dataset.req) return;   // le voci delle richieste approvate non contano come «modifiche»
    const k = (p.dataset.text||'').trim().toLowerCase(), i = pool.findIndex(x=>x[0]===k);
    if(i>=0) pool.splice(i,1); else p.classList.add('diffNew');
  });
  pool.forEach(x=>{ const d = document.createElement('div'); d.className = 'diffGone'; d.title = 'È nella settimana pubblicata, ma è stato tolto in questa bozza'; d.textContent = x[1]; td.appendChild(d); });
}
function diffPaintAll(){ document.querySelectorAll('td.cell').forEach(td=>{ if(!td.classList.contains('editing')) diffTag(td, td.dataset.staff, +td.dataset.day); }); }
function diffCounts(){
  const snap = snapForWeek(); if(!snap || !snap.entries) return null;
  let nNew = 0, nGone = 0;
  const ids = new Set([...Object.keys(entries||{}), ...Object.keys(snap.entries||{})]);
  ids.forEach(id=>{ for(let d=0; d<7; d++){
    const dsD = ymdLocal(addDays(currentMonday,d));
    const pool = (((snap.entries||{})[id]||[])[d]||[]).filter(l=> !lineReqId(l, id, dsD)).map(textKey);
    (((entries||{})[id]||[])[d]||[]).forEach(l=>{ if(lineReqId(l, id, dsD)) return; const i = pool.indexOf(textKey(l)); if(i>=0) pool.splice(i,1); else nNew++; });
    nGone += pool.length;
  } });
  return {nNew, nGone};
}
function renderCellPub(td, staffId, day, src){
  const lines = (src[staffId] && src[staffId][day]) || [];
  td.innerHTML = lines.map(l=>{ const c = colorForCellLine(l); return `<span class="pill ro" style="background:${c.bg}; color:${c.fg};"><span class="pill-text">${escapeHtml(lineText(l))}</span></span>`; }).join('');
}
function updateStatusBar(){
  const bar = document.getElementById('statusBar'); if(!bar) return;
  const nReq = requests.filter(r=>r.status==='pending').length;
  const nOr = orWeekRows().length, snap = snapForWeek(), dc = diffCounts();
  const hh = new Date(lastTickAt).toLocaleTimeString('it-IT',{hour:'2-digit',minute:'2-digit'});
  let h = '';
  if(viewMode==='pub'){
    h += snap && snap.entries
      ? `<span class="sb sb-info"><b>Settimana pubblicata</b> · v.${snap.version} · ${escapeHtml(new Date(snap.at).toLocaleDateString('it-IT'))} ${escapeHtml(new Date(snap.at).toLocaleTimeString('it-IT',{hour:'2-digit',minute:'2-digit'}))} · è ciò che vede il personale (sola lettura)</span>`
      : `<span class="sb sb-warn"><b>Questa settimana non è ancora stata pubblicata</b>: il personale non la vede.</span>`;
  } else {
    h += snap && snap.entries
      ? `<span class="sb ${dc && (dc.nNew||dc.nGone) ? 'sb-warn' : 'sb-ok'}" title="Confronto con la settimana pubblicata v.${snap.version}">${dc && (dc.nNew||dc.nGone) ? `Bozza diversa dalla pubblicata: <b>${dc.nNew}</b> nuovi · <b>${dc.nGone}</b> tolti` : 'Bozza uguale alla pubblicata'}</span>`
      : `<span class="sb sb-warn"><b>Non ancora pubblicata</b></span>`;
  }
  const confMon = [...syncConflicts].find(m=> isoDate(parseYmd(m))===isoDate(currentMonday));
  if(viewMode!=='pub' && confMon) h += `<button type="button" class="sb sb-btn sb-hot" data-sb="takeapp" title="Qui ci sono modifiche non pubblicate e l'app ha pubblicato una versione diversa">⚠ L'app ha pubblicato questa settimana: usa la versione dell'app</button>`;
  h += `<button type="button" class="sb sb-btn" data-sb="sync" title="Controlla subito se l'app ha pubblicato modifiche">Sincronizza con l'app</button>`;
  h += `<button type="button" class="sb sb-btn ${nReq?'sb-hot':''}" data-sb="req">Richieste in attesa: <b>${nReq}</b></button>`;
  h += `<button type="button" class="sb sb-btn ${nOr?'sb-hot':''}" data-sb="or">Suggerimenti sala (settimana): <b>${nOr}</b></button>`;
  h += `<span class="sb sb-time" title="Si aggiorna da solo ogni 20 secondi">● in diretta · aggiornato alle ${hh}</span>`;
  bar.innerHTML = h;
  bar.querySelectorAll('[data-sb]').forEach(b=>b.onclick = async ()=>{
    const k = b.dataset.sb;
    if(k==='sync'){ b.disabled = true; const got = await syncFromApp(true); b.disabled = false; showStatusMsg(got ? 'Acquisite le modifiche dell\'app' : (syncConflicts.size ? 'Nessuna modifica acquisita: c\'è un conflitto con la tua bozza (vedi l\'avviso arancione)' : 'Già allineato con l\'app')); updateStatusBar(); return; }
    if(k==='takeapp'){
      if(!await askConfirm('La versione pubblicata dall\'app sostituirà la tua bozza di questa settimana (le tue modifiche non pubblicate andranno perse). Continuare?', 'Usa quella dell\'app')) return;
      const m = [...syncConflicts].find(x=> isoDate(parseYmd(x))===isoDate(currentMonday));
      await syncFromApp(true, m); await loadWeek(); renderGrid(); await renderPubInfo(); updateStatusBar(); return;
    }
    const t = document.getElementById(k==='req' ? 'btnRequests' : 'btnOr'); if(t) t.click();
  });
  const bp = document.getElementById('vmProg'), bq = document.getElementById('vmPub');
  if(bp) bp.classList.toggle('active', viewMode==='prog'); if(bq) bq.classList.toggle('active', viewMode==='pub');
  const pb = document.getElementById('btnPublish'); if(pb) pb.disabled = (viewMode==='pub');
}
function setViewMode(m){
  viewMode = m; try{ localStorage.setItem('turni_console_view', m); }catch(e){}
  document.body.classList.toggle('view-pub', m==='pub');
  renderGrid();
}
(function bindViewMode(){
  const a = document.getElementById('vmProg'), b = document.getElementById('vmPub');
  if(a) a.onclick = ()=>setViewMode('prog'); if(b) b.onclick = ()=>setViewMode('pub');
  document.body.classList.toggle('view-pub', viewMode==='pub');
  setInterval(()=>{ if(!document.hidden){ lastTickAt = Date.now(); updateStatusBar(); } }, 20000);
})();
async function refreshOr(){
  if(!env.listOrAssignments) return;
  try{
    const rows = await env.listOrAssignments(isoLocal(addDays(new Date(),-30)), isoLocal(addDays(new Date(),200)));
    const sig = JSON.stringify(rows.map(r=>[r.id,r.room,r.role,r.note,r.person_key,r.by,r.at]));
    if(sig===orSig) return;
    orSig = sig; orRows = rows; orRebuild(); window.__orPaint(); updateStatusBar();
    const ov = document.getElementById('orOverlay'); if(ov && ov.__redraw) ov.__redraw();
  }catch(e){ console.error('sala op', e); }
}
function openOrModal(){
  const ov = document.createElement('div'); ov.className = 'overlay'; ov.id = 'orOverlay';
  ov.innerHTML = `<div class="modal spec-modal" style="max-width:860px">
    <button class="modal-close" id="closeOr">✕</button>
    <h2>Suggerimenti di sala operatoria</h2>
    <p class="hint">Il Master SalaOp indica dall'app, per ogni giorno e sala, il primo e il secondo operatore. Sono solo suggerimenti per te mentre prepari i turni: non vanno accettati, non entrano nei turni, <b>non compaiono nella stampa né nell'app del personale</b>. Li vedi anche, in verde/azzurro tratteggiato, nella cella della persona.</p>
    <div class="reqtabs" id="orTabs"></div>
    <div id="orList"></div></div>`;
  document.body.appendChild(ov);
  ov.querySelector('#closeOr').onclick = ()=> ov.remove();
  ov.addEventListener('click', ev=>{ if(ev.target===ov) ov.remove(); });
  let mode = 'week';
  const DN = ['dom','lun','mar','mer','gio','ven','sab'];
  function draw(){
    const today = isoLocal(new Date());
    const rows = (mode==='week' ? orWeekRows() : orRows.filter(r=>r.day>=today)).slice().sort((a,b)=> a.day===b.day ? (a.room===b.room ? (a.role==='primo' ? -1 : 1) : a.room.localeCompare(b.room,'it')) : (a.day<b.day ? -1 : 1));
    ov.querySelector('#orTabs').innerHTML = `<button class="btn-small ${mode==='week'?'on':''}" data-m="week">Settimana in griglia (${orWeekRows().length})</button> <button class="btn-small ${mode==='all'?'on':''}" data-m="all">Da oggi in poi (${orRows.filter(r=>r.day>=today).length})</button>`;
    ov.querySelectorAll('#orTabs [data-m]').forEach(b=> b.onclick = ()=>{ mode = b.dataset.m; draw(); });
    if(!rows.length){ ov.querySelector('#orList').innerHTML = '<p class="hint">Nessun suggerimento del Master SalaOp per questo periodo.</p>'; return; }
    const inGrid = new Set(staff.filter(s=>!staffGone(s)).map(s=>s.id));
    let h = '<table class="orTable"><thead><tr><th>Giorno</th><th>Sala</th><th>Persona</th><th>Ruolo</th><th>Nota</th><th>Suggerito da</th></tr></thead><tbody>', last = '';
    rows.forEach(r=>{
      const d = new Date(r.day+'T12:00:00'), dl = DN[d.getDay()]+' '+String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0');
      const dup = rows.filter(x=>x.day===r.day && x.room===r.room && x.role==='primo').length>1 && r.role==='primo';
      h += `<tr class="${r.day!==last?'newday':''}"><td>${r.day!==last?escapeHtml(dl):''}</td><td><b>${escapeHtml(r.room)}</b></td><td>${escapeHtml(r.name)}${inGrid.has(r.person_key)?'':' <span class="hint">(non in griglia)</span>'}</td><td><span class="orRole ${r.role}">${r.role==='primo'?'Primo operatore':'Secondo operatore'}</span>${dup?' <span class="orWarn" title="Due primi operatori nella stessa sala">⚠</span>':''}</td><td>${escapeHtml(r.note)}</td><td>${escapeHtml(r.by)}<div class="hint" style="margin:0">${escapeHtml(orWhen(r.at))}</div></td></tr>`;
      last = r.day;
    });
    ov.querySelector('#orList').innerHTML = h + '</tbody></table>';
  }
  ov.__redraw = draw; draw();
}

window.__adminStaffActive = async function(id, active){
  const s = staff.find(x=>x.id===id); const name = s ? s.name : '';
  try{
    const n = env.setAccessActive ? await env.setAccessActive(id, name, active) : 0;
    if(n) showStatusMsg(active ? `Accesso riattivato per ${name}` : `Accesso disattivato per ${name}: non può più entrare, nemmeno dai dispositivi dove era già collegato`);
  }catch(err){ showStatusMsg(`${name}: ${active?'ripristinato':'rimosso'} dai turni, ma NON sono riuscito a ${active?'riattivare':'disattivare'} il suo accesso (${(err && err.message)||'errore'}). Controllalo in Personale online → Accessi.`); }
};
function subscribeRemote(){
  if(!env.db) return;
  try{ env.db.collection('rq').limit(1000).onSnapshot(mergeRemote, e=> console.error('rq snapshot', e)); }catch(e){ console.error(e); }
  refreshOr(); setInterval(()=>{ if(!document.hidden) refreshOr(); }, 20000);
  // libreria turni -> server (solo se cambia): serve alla Programmazione dell'app
  let libSig = '';
  async function syncLib(){
    if(!env.putLibrary || typeof turnoLibrary==='undefined' || !Array.isArray(turnoLibrary) || !turnoLibrary.length) return;
    const lib = turnoLibrary.filter(l=>l && l.text).map(l=>({t:String(l.text).slice(0,60), c:l.bg||'', k:l.categories||[]}));
    const sig = JSON.stringify(lib); if(sig===libSig) return;
    if(await env.putLibrary(lib)) libSig = sig;
  }
  setTimeout(syncLib, 4000); setInterval(()=>{ if(!document.hidden) syncLib(); }, 15000);
  const ob = document.getElementById('btnOr'); if(ob) ob.onclick = openOrModal;
}
async function setRequestStatus(r, status, adminNote){
  const prev = r.status;
  r.status = status; r.adminNote = adminNote || ''; r.decidedAt = status==='pending' ? null : new Date().toISOString();
  let info = null;
  await removeRequestLines(r.id);
  if(status==='approved') info = await addRequestLines(r);
  await saveRequests();
  await writeDecision(r);
  renderGrid();
  return info;
}

// ---- pannello Richieste
function overlapNames(r){
  const mine = new Set(reqItems(r).map(i=>i.d));
  const out = new Set();
  requests.forEach(o=>{
    if(o.id===r.id || o.status!=='approved') return;
    if(reqItems(o).some(i=> mine.has(i.d))) out.add(staffNameById(o.staffId));
  });
  return [...out];
}
function openRequestsModal(){
  const ov = document.createElement('div'); ov.className = 'overlay';
  ov.innerHTML = `<div class="modal spec-modal" style="max-width:820px">
    <button class="modal-close" id="closeReq">✕</button>
    <h2>Richieste di permesso e ferie</h2>
    <p class="hint">Quando approvi una richiesta, le voci (Ferie, Permesso, Lezione, Congresso, Presenza, Smart working) compaiono in automatico nei turni della persona, giorno per giorno, e i contatori degli specializzandi si aggiornano. Se la neghi o la rimetti in sospeso, le voci vengono tolte. Le settimane già pubblicate non cambiano finché non le ripubblichi.</p>
    <div class="reqtabs" id="reqTabs"></div>
    <div id="reqFilt" style="display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end;margin:10px 0 2px"></div><div class="hint" id="reqCount" style="margin:4px 0 8px"></div>
    <details id="reqImport" style="margin:10px 0"><summary><b>Importa richieste ricevute</b> (messaggi WhatsApp)</summary>
      <p class="hint" style="margin:8px 0">Incolla qui uno o più messaggi del personale: ogni messaggio contiene una riga che inizia con <code>#RQ2</code>. Le richieste già importate vengono ignorate.</p>
      <textarea id="reqPaste" rows="4" style="width:100%;font:12px monospace;padding:8px;border:1px solid var(--line);border-radius:8px"></textarea>
      <div style="margin-top:6px;display:flex;gap:10px;flex-wrap:wrap;align-items:center"><button class="btn-small" id="reqDoImport">Importa il testo incollato</button>
        <label class="hint">oppure un file Excel/CSV con i messaggi: <input type="file" id="reqFile" accept=".xlsx,.xls,.csv,.txt"></label> <span class="hint" id="reqImpMsg"></span></div>
    </details>
    <details id="reqNew" style="margin:10px 0"><summary><b>Registra una richiesta a mano</b></summary>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px;align-items:end">
        <label>Persona<br><select id="nrStaff"></select></label>
        <label>Richiesta<br><select id="nrType"></select></label>
        <label>Dal<br><input type="date" id="nrFrom"></label>
        <label>Al<br><input type="date" id="nrTo"></label>
        <label>Orario<br><input type="text" id="nrHours" placeholder="es. 8-12" size="8"></label>
        <label>Note<br><input type="text" id="nrNote" size="22"></label>
        <label class="hint"><input type="checkbox" id="nrWeekend"> includi sab/dom</label>
        <button class="btn-small" id="nrAdd">Aggiungi</button>
      </div></details>
    <div id="reqList"></div>
  </div>`;
  document.body.appendChild(ov);
  const q = id=> ov.querySelector('#'+id);
  q('closeReq').onclick = ()=> ov.remove();
  ov.addEventListener('click', e=>{ if(e.target===ov) ov.remove(); });
  let filt = 'pending', fWho = '', fCat = '', fWk = 'all', fWkTouched = false;
  const ymdL = d=> d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
  const monOfL = y=>{ const d = parseYmd(y); return ymdL(addDays(d, -dayIndexOf(d))); };
  const nextMonL = ()=>{ const t = new Date(); t.setHours(0,0,0,0); return ymdL(addDays(parseYmd(monOfL(ymdL(t))), 7)); };
  const MES = ['gen','feb','mar','apr','mag','giu','lug','ago','set','ott','nov','dic'];
  const wkTxt = m=>{ const a = parseYmd(m), b = addDays(a,6); return a.getDate()+(a.getMonth()!==b.getMonth()?' '+MES[a.getMonth()]:'')+' – '+b.getDate()+' '+MES[b.getMonth()]+' '+b.getFullYear(); };
  const curWk = ()=> fWkTouched ? fWk : (filt==='pending' ? 'all' : nextMonL());
  const reqOk = (r, wk)=>{
    if(fWho && r.staffId!==fWho) return false;
    if(fCat){ const sm = staff.find(x=>x.id===r.staffId); if(!sm || sm.cat!==fCat) return false; }
    if(wk!=='all'){ const e = ymdL(addDays(parseYmd(wk),6)); if(!reqItems(r).some(i=> i.d>=wk && i.d<=e)) return false; }
    return true;
  };
  function renderFilt(){
    const wk = curWk(), tabList = requests.filter(r=> filt==='all' || r.status===filt);
    const cur = monOfL(ymdL(new Date())), nxt = nextMonL();
    let lo = cur, hi = nxt;
    tabList.forEach(r=> reqItems(r).forEach(i=>{ const m = monOfL(i.d); if(m<lo) lo = m; if(m>hi) hi = m; }));
    if(wk!=='all'){ if(wk<lo) lo = wk; if(wk>hi) hi = wk; }
    const weeks = []; for(let d = parseYmd(lo), e = parseYmd(hi); d<=e; d = addDays(d,7)) weeks.push(ymdL(d));
    const st = 'font:inherit;font-weight:600;padding:7px 9px;border:1px solid var(--line);border-radius:8px;min-width:0';
    const people = staff.filter(s=> !fCat || s.cat===fCat).sort((a,b)=> a.name.localeCompare(b.name,'it'));
    q('reqFilt').innerHTML =
      `<label class="hint" style="display:flex;flex-direction:column;gap:3px;flex:1 1 150px">Categoria<select id="rfCat" style="${st}"><option value="">Tutte le categorie</option>${CATS.map(c=>`<option value="${c.id}"${fCat===c.id?' selected':''}>${c.label}</option>`).join('')}</select></label>`+
      `<label class="hint" style="display:flex;flex-direction:column;gap:3px;flex:1 1 170px">Persona<select id="rfWho" style="${st}"><option value="">Tutte le persone</option>${people.map(s=>`<option value="${escapeAttr(s.id)}"${fWho===s.id?' selected':''}>${escapeHtml(s.name)}${s.removed?' (rimosso)':''}</option>`).join('')}</select></label>`+
      `<label class="hint" style="display:flex;flex-direction:column;gap:3px;flex:2 1 260px">Settimana (sui giorni richiesti)<span style="display:flex;gap:6px"><button class="btn-small" id="rfPrev" aria-label="Settimana precedente">‹</button><select id="rfWk" style="${st};flex:1"><option value="all"${wk==='all'?' selected':''}>Tutte le settimane</option>${weeks.map(m=>`<option value="${m}"${wk===m?' selected':''}>${wkTxt(m)}${m===cur?' · questa':m===nxt?' · prossima':''}</option>`).join('')}</select><button class="btn-small" id="rfNext" aria-label="Settimana successiva">›</button></span></label>`;
    q('rfCat').onchange = ()=>{ fCat = q('rfCat').value; if(fWho && fCat){ const sm = staff.find(x=>x.id===fWho); if(!sm || sm.cat!==fCat) fWho = ''; } renderFilt(); renderList(); };
    q('rfWho').onchange = ()=>{ fWho = q('rfWho').value; renderFilt(); renderList(); };
    q('rfWk').onchange = ()=>{ fWkTouched = true; fWk = q('rfWk').value; renderFilt(); renderList(); };
    const step = dir=>{
      const vals = weeks, c = curWk(), i = vals.indexOf(c); fWkTouched = true;
      if(i<0) fWk = nxt; else if(vals[i+dir]) fWk = vals[i+dir]; else fWk = ymdL(addDays(parseYmd(c), 7*dir));
      renderFilt(); renderList();
    };
    q('rfPrev').onclick = ()=> step(-1); q('rfNext').onclick = ()=> step(1);
  }
  q('nrStaff').innerHTML = staff.filter(s=>!s.removed).map(s=>`<option value="${escapeAttr(s.id)}">${escapeHtml(s.name)}</option>`).join('');
  function renderTabs(){
    const cnt = k=> k==='all' ? requests.length : requests.filter(r=>r.status===k).length;
    q('reqTabs').innerHTML = [['pending','In sospeso'],['approved','Approvate'],['denied','Negate'],['all','Tutte']].map(([k,l])=>
      `<button class="btn-small" data-f="${k}" style="${filt===k?'background:var(--accent);color:#fff':''}">${l} (${cnt(k)})</button>`).join(' ');
    q('reqTabs').querySelectorAll('button').forEach(b=> b.onclick = ()=>{ filt = b.dataset.f; renderTabs(); renderFilt(); renderList(); });
  }
  function renderList(){
    const wkSel = curWk(), filtered = (fWho || fCat || wkSel!=='all');
    const list = requests.filter(r=> (filt==='all' || r.status===filt) && reqOk(r, wkSel)).sort((a,b)=> (a.created<b.created?1:-1));
    q('reqCount').innerHTML = `${list.length} ${list.length===1?'richiesta':'richieste'}` + (filtered ? ' con questi filtri · <a href="#" id="rfReset" style="color:var(--accent);font-weight:700">Mostra tutto</a>' : '');
    const rs = q('rfReset'); if(rs) rs.onclick = e=>{ e.preventDefault(); fWho = ''; fCat = ''; fWk = 'all'; fWkTouched = true; renderFilt(); renderList(); };
    if(!list.length){ q('reqList').innerHTML = `<p class="hint" style="padding:14px 0">${filtered ? 'Nessuna richiesta con questi filtri.' : 'Nessuna richiesta in questa lista.'}</p>`; return; }
    q('reqList').innerHTML = list.map(r=>{
      const items = reqItems(r), ov2 = overlapNames(r);
      const legacy = !Array.isArray(r.items);
      const chip = r.status==='approved' ? '<span style="color:#15803d;font-weight:700">Approvata</span>' : r.status==='denied' ? '<span style="color:#b91c1c;font-weight:700">Negata</span>' : '<span style="color:#a35a05;font-weight:700">In sospeso</span>';
      const days = ['Lun','Mar','Mer','Gio','Ven','Sab','Dom'];
      const appr = r.status==='approved', hid = Array.isArray(r.hidden) ? r.hidden : [];
      const lines = items.map(it=> `<div>${appr ? `<label style="display:inline-flex;gap:6px;align-items:center;cursor:pointer"><input type="checkbox" class="shwDay" data-d="${escapeAttr(it.d)}" ${hid.indexOf(it.d)>=0?'':'checked'} title="Mostra questo giorno nella settimana pubblicata"> ` : ''}${days[dayIndexOf(parseYmd(it.d))]} ${dmyStr(it.d)} — <b>${escapeHtml(itemText(it))}</b>${appr ? '</label>' : ''}${KINDS[it.k] && KINDS[it.k].cnt ? ` <span class="hint">(${KINDS[it.k].cnt===1?'conta in Lez/Congr':'conta in Perm/Ferie'})</span>` : ''}</div>`).join('');
      return `<div class="rule-item reqcard" data-id="${escapeAttr(r.id)}" style="flex-direction:column;align-items:stretch;gap:6px">
        <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap"><b>${escapeHtml(staffNameById(r.staffId))}</b>${chip}</div>
        ${appr && items.length ? '<div class="hint">Spunta i giorni da <b>mostrare nella settimana pubblicata</b>; i giorni senza spunta restano in Programmazione, trasparenti.</div>' : ''}
        <div style="font-size:12.5px;line-height:1.55">${lines || '<span class="hint">Nessun giorno</span>'}</div>
        ${r.note?`<div class="hint">Note: ${escapeHtml(r.note)}</div>`:''}
        ${ov2.length?`<div style="color:#a35a05;font-size:12.5px">Attenzione: negli stessi giorni risultano già assenti (approvati): ${escapeHtml(ov2.join(', '))}</div>`:''}
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
          <input type="text" class="admNote" placeholder="Risposta per la persona (facoltativa)" value="${escapeAttr(r.adminNote||'')}" style="flex:1;min-width:180px;padding:6px 8px;border:1px solid var(--line);border-radius:8px">
          ${legacy?`<label class="hint"><input type="checkbox" class="wkEnd" ${r.weekend?'checked':''}> includi sab/dom</label>`:''}
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          <button class="btn-small act" data-a="approved" style="background:#dff3e5">Approva</button>
          <button class="btn-small act" data-a="denied" style="background:#fbe2e2">Nega</button>
          <button class="btn-small act" data-a="pending" style="background:#fdecd0">In sospeso</button>
          <button class="btn-small act" data-a="delete" style="margin-left:auto">Elimina</button>
        </div>
        <div class="hint actMsg"></div></div>`;
    }).join('');
    q('reqList').querySelectorAll('.reqcard').forEach(card=>{
      const r = requests.find(x=>x.id===card.dataset.id);
      card.querySelectorAll('.shwDay').forEach(cb=> cb.onchange = async ()=>{
        const off = [...card.querySelectorAll('.shwDay')].filter(x=>!x.checked).map(x=>x.dataset.d);
        hidBusy = true; r.hidden = off; await saveRequests();
        const msgEl = card.querySelector('.actMsg');
        try{ await persistHidden(); if(msgEl) msgEl.textContent = 'Salvato. '+(off.length?off.length+(off.length===1?' giorno nascosto':' giorni nascosti')+' nella settimana pubblicata. ':'Tutti i giorni sono mostrati. ')+'Ripubblica la settimana per aggiornarla anche qui.'; }
        catch(e){ if(msgEl) msgEl.textContent = 'Salvato qui, ma non sull\'app del personale: '+(e && e.message || 'errore'); }
        hidBusy = false; renderGrid();
      });
      card.querySelectorAll('.act').forEach(btn=> btn.onclick = async ()=>{
        const a = btn.dataset.a;
        if(a==='delete'){
          if(!await askConfirm('Eliminare questa richiesta? Le voci inserite nei turni verranno tolte.', 'Elimina')) return;
          await removeRequestLines(r.id); requests = requests.filter(x=>x.id!==r.id); await saveRequests(); await dropRemote(r.id); await refreshCounters(); renderGrid(); renderTabs(); renderList(); return;
        }
        const wk = card.querySelector('.wkEnd'); if(wk) r.weekend = wk.checked;
        const info = await setRequestStatus(r, a, card.querySelector('.admNote').value.trim());
        await refreshCounters();
        renderTabs(); renderList();
        if(info){
          const msg = `Approvata: inserita nei turni (${info.weeks} ${info.weeks===1?'settimana':'settimane'}) e contatori aggiornati.` + (info.published ? ` ${info.published===1?'Una settimana è già pubblicata':info.published+' settimane sono già pubblicate'}: ripubblicala per mostrarla al personale.` : '');
          showStatusMsg(msg);
        }
      });
    });
  }
  async function importCodes(txt){
    let added = 0, dup = 0, unk = 0, bad = 0;
    const dec = s=>{ try{ return decodeURIComponent(s); }catch(e){ return s; } };
    const push = (c)=>{ requests.push(Object.assign({status:'pending', adminNote:'', created:new Date().toISOString()}, c)); added++; };
    const re2 = /#RQ2\|([a-z0-9]+)\|([^|\s]+)\|([^|\s]*)\|([^|\s]+)/g;
    let m;
    while((m = re2.exec(txt))){
      if(requests.some(r=>r.id===m[1])){ dup++; continue; }
      if(!staff.some(s=>s.id===m[2])){ unk++; continue; }
      const items = [];
      m[4].split(',').forEach(part=>{
        const p = part.split('~');
        if(p.length>=2 && YMD_RE.test(p[0]) && KINDS[p[1]]) items.push({d:p[0], k:p[1], h:dec(p[2]||'')});
      });
      if(!items.length){ bad++; continue; }
      items.sort((a,b)=> a.d<b.d?-1:1);
      push({id:m[1], staffId:m[2], note:dec(m[3]), items, source:'import'});
    }
    const re1 = /#RQ1\|([a-z0-9]+)\|([^|\s]+)\|(ferie|permesso)\|(\d{4}-\d{2}-\d{2})\|(\d{4}-\d{2}-\d{2})\|([^|\s]*)\|([^|\s]*)/g;
    while((m = re1.exec(txt))){
      if(requests.some(r=>r.id===m[1])){ dup++; continue; }
      if(!staff.some(s=>s.id===m[2])){ unk++; continue; }
      push({id:m[1], staffId:m[2], type:m[3], from:m[4], to:m[5], hours:dec(m[6]), note:dec(m[7]), weekend:false, source:'import'});
    }
    if(added) await saveRequests();
    q('reqImpMsg').textContent = `Importate ${added}` + (dup?`, già presenti ${dup}`:'') + (unk?`, persona non riconosciuta ${unk}`:'') + (bad?`, non valide ${bad}`:'') + (!added && !dup && !unk && !bad ? ' — nessun codice #RQ trovato' : '');
    if(added){ q('reqPaste').value=''; filt='pending'; fWho=''; fCat=''; fWkTouched=false; renderTabs(); renderFilt(); renderList(); }
  }
  q('reqDoImport').onclick = ()=> importCodes(q('reqPaste').value);
  q('reqFile').onchange = async ()=>{
    const f = q('reqFile').files[0]; if(!f) return;
    q('reqImpMsg').textContent = 'Lettura del file…';
    try{
      let txt = '';
      if(/\.csv$|\.txt$/i.test(f.name)){ txt = await f.text(); }
      else {
        await loadXlsxLib();
        const wb = XLSX.read(await f.arrayBuffer(), {type:'array'});
        wb.SheetNames.forEach(n=>{ XLSX.utils.sheet_to_json(wb.Sheets[n], {header:1, raw:false, defval:''}).forEach(row=> row.forEach(c=>{ if(typeof c==='string' && c.indexOf('#RQ')>=0) txt += c+'\n'; })); });
      }
      await importCodes(txt);
    }catch(e){ q('reqImpMsg').textContent = 'File non letto: '+(e && e.message); }
    q('reqFile').value = '';
  };
  function fillKinds(){
    const st = staff.find(x=>x.id===q('nrStaff').value); const ks = CAT_KINDS[st ? st.cat : 'chirurghi'] || CAT_KINDS.chirurghi;
    q('nrType').innerHTML = ks.map(k=>`<option value="${k}">${escapeHtml(KINDS[k].l)}</option>`).join('');
  }
  q('nrStaff').onchange = fillKinds; fillKinds();
  q('nrAdd').onclick = async ()=>{
    const from = q('nrFrom').value; if(!from) return;
    const to = q('nrTo').value || from; if(to<from) return;
    const k = q('nrType').value, h = KINDS[k].hr ? q('nrHours').value.trim() : '';
    const items = []; let d = parseYmd(from); const end = parseYmd(to);
    while(d<=end && items.length<62){ if(q('nrWeekend').checked || dayIndexOf(d)<5) items.push({d:ymdLocal(d), k, h}); d = addDays(d,1); }
    if(!items.length) return;
    requests.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6), staffId:q('nrStaff').value, items, note:q('nrNote').value.trim(), status:'pending', adminNote:'', created:new Date().toISOString(), source:'manual'});
    await saveRequests(); filt='pending'; fWho=''; fCat=''; fWkTouched=false; renderTabs(); renderFilt(); renderList();
    q('nrFrom').value=''; q('nrTo').value=''; q('nrHours').value=''; q('nrNote').value='';
  };
  const hid = document.createElement('button'); hid.id = 'reqRefresh'; hid.hidden = true; hid.onclick = ()=>{ renderTabs(); renderList(); }; ov.appendChild(hid);
  renderTabs(); renderFilt(); renderList();
}

// ---- istantanea per l'app del personale
async function buildStaffPayload(){
  const cutoff = addDays(new Date(), -42);
  let keys = [];
  try{ const r = await window.storage.list('published:', false); keys = (r && r.keys) || []; }catch(e){}
  const people = {};
  staff.forEach(s=>{ people[s.id] = {n:s.name, c:s.cat, r:String(s.rot||'').slice(0,40), f:s.from||'', t:s.to||''}; });
  const weeks = [];
  for(const raw of keys){
    const k = typeof raw==='string' ? raw : (raw && raw.key); if(!k) continue;
    const hist = await loadKey(k, []); const last = hist && hist.length ? hist[hist.length-1] : null; if(!last) continue;
    const mon = mondayFromKey(k.slice('published:'.length));
    if(addDays(mon,6) < cutoff) continue;
    const ent = normalizeEntries(last.entries||{});
    const roster = rosterForWeek(mon, ent);
    const days = {};
    roster.forEach(s=>{
      days[s.id] = (ent[s.id] || [[],[],[],[],[],[],[]]).map(arr=> arr.map(l=>{ const c = colorForCellLine(l); const u = (l && typeof l==='object' && l.r && /^[0-9a-f]{32}$/.test(l.r)) ? l.r.replace(/^(.{8})(.{4})(.{4})(.{4})(.{12})$/, '$1-$2-$3-$4-$5') : null; return u ? [lineText(l), c.bg, u] : [lineText(l), c.bg]; }));
    });
    const ra = last.roleAssignments || {};
    const roles = SPEC_ROLES.map(rl=>({label:rl.label, name: ra[rl.id] ? staffNameById(ra[rl.id]) : ''})).filter(x=>x.name);
    weeks.push({mon: ymdLocal(mon), v: last.version, at: last.publishedAt, order: roster.map(s=>s.id), days, roles});
  }
  weeks.sort((a,b)=> a.mon<b.mon?-1:1);
  const rs = {};
  requests.forEach(r=>{ rs[r.id] = [r.status==='approved'?'a':r.status==='denied'?'d':'p', r.adminNote||'']; });
  const used = new Set(); weeks.forEach(w=> w.order.forEach(id=>used.add(id)));
  const peopleOut = {}; staff.forEach(s=>{ if(used.has(s.id) || !s.removed || s.to) peopleOut[s.id] = people[s.id]; });
  return {gen:new Date().toISOString(), cats:CATS, lib:(turnoLibrary||[]).filter(l=>l && l.text).map(l=>({t:String(l.text).slice(0,60), c:l.bg||'', k:l.categories||[]})), people:peopleOut, weeks, rs, wa:(appSettings.wa||'').replace(/\D/g,''), em:appSettings.em||'', fm:/^https:\/\/forms\.(office|cloud\.microsoft)\.[a-z.]+\//i.test(appSettings.fm||'') ? appSettings.fm : ''};
}

// email di una persona appena aggiunta: crea/collega l'accesso online
window.__adminStaffMail = async function(id, name, cat, mailTxt){
  const em = (mailTxt||'').split(/[,;\s]+/).map(x=>x.trim().toLowerCase()).filter(x=>/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(x));
  if(!em.length) return;
  try{ await env.saveAccess([{person_key:id, name, category:cat, emails:em}]); showStatusMsg('Accesso creato per '+name); }
  catch(e){ showStatusMsg('Persona aggiunta, ma email non salvata: '+(e&&e.message||'errore')); }
};

// ---- pubblicazione verso il personale (archivio online)
let pushBusy = false;
async function pushToStaff(auto, force){
  if(pushBusy) return {ok:false, busy:true};
  pushBusy = true;
  try{
    const payload = await buildStaffPayload();
    if(!payload.weeks.length){ if(!auto) showStatusMsg('Nessuna settimana pubblicata (o troppo vecchia): pubblica prima una settimana'); return {ok:false, empty:true}; }
    const res = await env.publishStaff(payload, !!auto, !!force);
    if(res && res.skipped){ appSettings.dirty = true; } else { appSettings.dirty = false; appSettings.lastStaffPublish = new Date().toISOString(); }
    await saveKey('appSettings', appSettings); updateStaffAppBadge();
    const skl = res && res.skipped_mons ? res.skipped_mons.map(m=>{ const p=m.split('-'); return p[2]+'/'+p[1]; }).join(', ') : '';
    showStatusMsg(res && res.skipped
      ? (res.weeks ? `Inviate ${res.weeks} settimane, MA NON quella dal ${skl}: è stata modificata dall'app e resta com'è. ` : `NON inviata la settimana dal ${skl}: è stata modificata dall'app e resta com'è. `) + 'Per sostituirla con la tua versione pubblica da "Personale online".'
      : auto ? 'Inviata anche al personale ✓' : `Pubblicato al personale: ${payload.weeks.length} settimane ✓`);
    return {ok:true, res};
  }catch(e){
    console.error('publish', e);
    appSettings.dirty = true; try{ await saveKey('appSettings', appSettings); }catch(_){} updateStaffAppBadge();
    showStatusMsg('Invio al personale non riuscito: ' + (e && e.message || 'errore') + ' — riprova da "Personale online"');
    return {ok:false, error:e};
  }finally{ pushBusy = false; }
}


// ---- scheda di comando delle notifiche: quando compaiono (ora di Roma)
const NOTIF_DEF = {
  turni_giorno:{on:true, time:'07:45', days:[1,2,3,4,5]},
  desiderata:{on:true, dow:1, time:'20:00', deadline_dow:2, deadline_time:'18:00'},
  sala:{on:true, dow:4, time:'12:00'},
  solventi:{on:true, dom:20, time:'12:00'}
};
const NOTIF_DOW = ['','lunedì','martedì','mercoledì','giovedì','venerdì','sabato','domenica'];
function openNotifModal(){
  const ov = document.createElement('div'); ov.className = 'overlay';
  const dowSel = (id)=> `<select id="${id}" style="padding:6px 8px;border:1px solid var(--line);border-radius:8px">${NOTIF_DOW.slice(1).map((d,i)=>`<option value="${i+1}">${d}</option>`).join('')}</select>`;
  const timeIn = (id)=> `<input type="time" id="${id}" style="padding:6px 8px;border:1px solid var(--line);border-radius:8px">`;
  const dom = `<select id="nSvDom" style="padding:6px 8px;border:1px solid var(--line);border-radius:8px">${Array.from({length:28},(_,i)=>`<option value="${i+1}">${i+1}</option>`).join('')}</select>`;
  const row = 'display:flex;gap:8px;flex-wrap:wrap;align-items:center';
  ov.innerHTML = `<div class="modal" style="max-width:760px">
    <button class="modal-close" id="closeNt">✕</button>
    <h2>Notifiche e promemoria</h2>
    <p class="hint">Qui decidi <b>quando</b> compaiono le notifiche del personale (orari di Roma). Compaiono sempre dentro l'app e, per chi ha attivato le notifiche sul telefono, anche come notifica del telefono. Ogni persona può spegnere dal proprio profilo quelle facoltative; la notifica dei desiderata no.</p>

    <div class="rule-item" style="flex-direction:column;align-items:stretch;gap:8px;background:#fdf3e1">
      <b style="min-width:0">1 · Desiderata — obbligatoria, per tutti</b>
      <span class="hint" style="margin:0">Ricorda di inviare le richieste (ferie, permessi, lezioni, congressi) per la settimana successiva.</span>
      <div style="${row}"><span>Promemoria:</span>${dowSel('nDsDow')}<span>alle</span>${timeIn('nDsTime')}</div>
      <div style="${row}"><span>Scadenza per inviare:</span>${dowSel('nDsDl')}<span>alle</span>${timeIn('nDsDlTime')}</div>
      <span class="hint" style="margin:0">Da quando arriva il promemoria fino alla scadenza nell'app compare un avviso fisso. Non si può disattivare.</span>
    </div>

    <div class="rule-item" style="flex-direction:column;align-items:stretch;gap:8px;margin-top:10px;background:#eef7f0">
      <b style="min-width:0">2 · Turni del giorno — per tutti</b>
      <span class="hint" style="margin:0">Ogni mattina riassume i turni personali della giornata (ferie e permessi approvati compresi). Non arriva a chi quel giorno non ha nulla.</span>
      <label style="${row}"><input type="checkbox" id="nTgOn"> Attiva</label>
      <div style="${row}"><span>Alle</span>${timeIn('nTgTime')}<span>nei giorni:</span>${NOTIF_DOW.slice(1).map((d,i)=>`<label style="display:inline-flex;gap:3px;align-items:center"><input type="checkbox" class="nTgDay" value="${i+1}">${d.slice(0,3)}</label>`).join('')}</div>
    </div>

    <div class="rule-item" style="flex-direction:column;align-items:stretch;gap:8px;margin-top:10px;background:#eef2f8">
      <b style="min-width:0">3 · Sala operatoria — Master SalaOp</b>
      <span class="hint" style="margin:0">“Ricordati di inserire le assegnazioni di sala operatoria per la prossima settimana.” Nell'app l'avviso resta fino a domenica.</span>
      <label style="${row}"><input type="checkbox" id="nSaOn"> Attiva</label>
      <div style="${row}"><span>Ogni</span>${dowSel('nSaDow')}<span>alle</span>${timeIn('nSaTime')}</div>
    </div>

    <div class="rule-item" style="flex-direction:column;align-items:stretch;gap:8px;margin-top:10px;background:#f3eefa">
      <b style="min-width:0">4 · Solventi AG — chi ha il profilo Solventi AG</b>
      <span class="hint" style="margin:0">“Ricordati di inserire le assegnazioni dei pazienti solventi del prossimo mese.” Nell'app l'avviso resta fino a fine mese. Il giorno va da 1 a 28 così esiste in tutti i mesi.</span>
      <label style="${row}"><input type="checkbox" id="nSvOn"> Attiva</label>
      <div style="${row}"><span>Il giorno</span>${dom}<span>di ogni mese, alle</span>${timeIn('nSvTime')}</div>
    </div>

    <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-top:12px"><button class="btn-primary" id="ntSave" style="background:var(--accent);color:#fff">Salva le regole</button><button class="btn-ghost" id="ntDef" style="color:var(--ink,#222);border-color:var(--line)">Ripristina i valori consigliati</button><span class="hint" id="ntMsgR" style="margin:0"></span></div>
    <p class="hint" style="margin-top:8px">Il servizio che invia le notifiche controlla ogni 15 minuti: sul telefono la notifica può arrivare con qualche minuto di ritardo. Le modifiche valgono da subito; nell'app arrivano al prossimo aggiornamento dei dati.</p>
  </div>`;
  document.body.appendChild(ov);
  const q = id=> ov.querySelector('#'+id);
  q('closeNt').onclick = ()=> ov.remove();
  ov.addEventListener('click', e=>{ if(e.target===ov) ov.remove(); });
  function fill(r){
    const d = JSON.parse(JSON.stringify(NOTIF_DEF));
    ['turni_giorno','desiderata','sala','solventi'].forEach(k=>{ if(r && r[k]) Object.assign(d[k], r[k]); });
    q('nDsDow').value = d.desiderata.dow; q('nDsTime').value = d.desiderata.time; q('nDsDl').value = d.desiderata.deadline_dow; q('nDsDlTime').value = d.desiderata.deadline_time;
    q('nTgOn').checked = !!d.turni_giorno.on; q('nTgTime').value = d.turni_giorno.time;
    ov.querySelectorAll('.nTgDay').forEach(c=>{ c.checked = d.turni_giorno.days.map(Number).includes(+c.value); });
    q('nSaOn').checked = !!d.sala.on; q('nSaDow').value = d.sala.dow; q('nSaTime').value = d.sala.time;
    q('nSvOn').checked = !!d.solventi.on; q('nSvDom').value = d.solventi.dom; q('nSvTime').value = d.solventi.time;
  }
  fill(null);
  (async()=>{ try{ fill(await env.getNotifRules()); }catch(e){ q('ntMsgR').textContent = 'Non riesco a leggere le regole attuali: ' + (e && e.message || 'errore'); } })();
  q('ntDef').onclick = ()=>{ fill(null); q('ntMsgR').textContent = 'Valori consigliati inseriti: premi “Salva le regole” per applicarli.'; };
  q('ntSave').onclick = async ()=>{
    const days = [...ov.querySelectorAll('.nTgDay')].filter(c=>c.checked).map(c=>+c.value);
    if(!days.length){ q('ntMsgR').textContent = 'Turni del giorno: scegli almeno un giorno della settimana.'; return; }
    const t = ['nDsTime','nDsDlTime','nTgTime','nSaTime','nSvTime'].map(id=>q(id).value);
    if(t.some(x=>!/^([01]\d|2[0-3]):[0-5]\d$/.test(x))){ q('ntMsgR').textContent = 'Controlla gli orari: servono ore e minuti (per esempio 07:45).'; return; }
    const rules = {
      desiderata:{on:true, dow:+q('nDsDow').value, time:q('nDsTime').value, deadline_dow:+q('nDsDl').value, deadline_time:q('nDsDlTime').value},
      turni_giorno:{on:q('nTgOn').checked, time:q('nTgTime').value, days},
      sala:{on:q('nSaOn').checked, dow:+q('nSaDow').value, time:q('nSaTime').value},
      solventi:{on:q('nSvOn').checked, dom:+q('nSvDom').value, time:q('nSvTime').value}
    };
    q('ntSave').disabled = true; q('ntMsgR').textContent = 'Salvataggio…';
    try{ await env.setNotifRules(rules); q('ntMsgR').textContent = 'Salvato ✓'; }
    catch(e){ q('ntMsgR').textContent = 'Non riuscito: ' + (e && e.message || 'errore'); }
    q('ntSave').disabled = false;
  };
}

// ---- pannello "Personale online": pubblicazione, accessi (email), notifiche, import
function openStaffAppModal(){
  const ov = document.createElement('div'); ov.className = 'overlay';
  const catLabel = id=> (CATS.find(c=>c.id===id)||{label:id==='segreteria'?'Personale di supporto':id}).label;
  ov.innerHTML = `<div class="modal" style="max-width:860px">
    <button class="modal-close" id="closeSA">✕</button>
    <h2>Personale online</h2>
    <p class="hint">Qui gestisci ciò che il personale vede nell'app: la pubblicazione dei turni, chi può entrare (con quale email) e le notifiche per le nuove richieste.</p>

    <div class="rule-item" style="flex-direction:column;align-items:stretch;gap:8px;background:#eef7f0">
      <b style="min-width:0">1 · Pubblicazione dei turni</b>
      <span class="hint" style="margin:0">Quando premi <b>Pubblica settimana</b> i turni vanno in automatico al personale. Se un invio non è riuscito, o vuoi rimandare tutto, usa il pulsante.</span>
      <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center"><button class="btn-primary" id="saPub" style="background:var(--accent);color:#fff">Pubblica ora al personale</button><span class="hint" id="saMsg" style="margin:0"></span></div>
      <div class="hint" id="saInfo" style="margin:0"></div>
    </div>

    <div class="rule-item" style="flex-direction:column;align-items:stretch;gap:6px;margin-top:10px">
      <b style="min-width:0">2 · Accessi: email di ciascuno</b>
      <span class="hint" style="margin:0">Ognuno entra nell'app con la propria email (anche più di una, separate da virgola). Chi non ha email non può accedere.</span>
      <div id="saAcc"><p class="hint">Caricamento…</p></div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center"><button class="btn-primary" id="saAccSave" style="background:var(--accent);color:#fff">Salva accessi</button><span class="hint" id="saAccMsg" style="margin:0"></span></div>
      <div style="border-top:1px solid var(--line);padding-top:8px;margin-top:4px"><b style="font-size:13px">Aggiungi una persona</b> <span class="hint">(chirurgo, specializzando o personale di supporto: compare nel calendario e può accedere all'app)</span>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px"><input id="sgName" placeholder="Nome e cognome" style="flex:1;min-width:140px;padding:6px 8px;border:1px solid var(--line);border-radius:8px"><select id="sgCat" style="padding:6px 8px;border:1px solid var(--line);border-radius:8px">${CATS.map(c=>`<option value="${c.id}">${c.label}</option>`).join('')}</select><input id="sgMail" placeholder="email per l'accesso" style="flex:2;min-width:200px;padding:6px 8px;border:1px solid var(--line);border-radius:8px"></div>
        <div class="stDates stNew" style="margin-top:6px"><label>In servizio dal <input type="date" id="sgFrom"></label> <label>fino al <input type="date" id="sgTo"></label> <button class="btn-small" id="sgAdd">Aggiungi</button>
          <span class="hint" style="margin:0">Le date sono facoltative: puoi cambiarle in qualsiasi momento (anche da «Gestisci personale»). Dopo la data di uscita l'accesso si chiude da solo.</span></div></div>
    </div>

    <div class="rule-item" style="flex-direction:column;align-items:stretch;gap:6px;margin-top:10px;background:#eef2f8">
      <b style="min-width:0">3 · Avviso sul telefono per le nuove richieste</b>
      <span class="hint" style="margin:0">Quando arriva una richiesta il <b>titolare</b> riceve la notifica dell'app sul telefono: basta aver attivato le notifiche (nell'app: tuo nome → Impostazioni notifiche → Attiva). Gli altri amministratori la vedono nella scheda Richieste. Non serve nessun'altra app.</span>
    </div>

    <div class="rule-item" style="flex-direction:column;align-items:stretch;gap:8px;margin-top:10px;background:#fdf3e1">
      <b style="min-width:0">4 · Invia una notifica ora</b>
      <span class="hint" style="margin:0">Arriva come notifica del telefono a chi l'ha attivata (chi non l'ha attivata la vede solo se apre l'app, perché qui non compare nessun avviso). Solo il titolare della programmazione può inviarla.</span>
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><span>A chi:</span>
        <select id="pnAud" style="padding:6px 8px;border:1px solid var(--line);border-radius:8px"><option value="all">Tutto il personale</option><option value="chirurghi">Chirurghi</option><option value="specializzandi">Specializzandi</option><option value="datamanager">Personale di supporto</option><option value="no_requests">Chi non ha ancora inviato richieste da lunedì</option></select>
        <span>Testo:</span>
        <select id="pnPre" style="padding:6px 8px;border:1px solid var(--line);border-radius:8px"><option value="">Scrivo io</option><option value="des">Promemoria desiderata</option><option value="sala">Promemoria sala operatoria</option><option value="agg">Aggiorna l'app</option></select></div>
      <input id="pnTitle" maxlength="80" placeholder="Titolo (breve)" style="padding:6px 8px;border:1px solid var(--line);border-radius:8px">
      <textarea id="pnText" maxlength="240" rows="2" placeholder="Testo del messaggio" style="padding:6px 8px;border:1px solid var(--line);border-radius:8px;font:inherit"></textarea>
      <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center"><button class="btn-small" id="pnDry">Vedi a chi arriva</button><button class="btn-primary" id="pnSend" style="background:var(--accent);color:#fff">Invia ora</button><span class="hint" id="pnMsg" style="margin:0"></span></div>
    </div>

    <div class="rule-item" style="flex-direction:column;align-items:stretch;gap:6px;margin-top:10px;background:#eef2f8">
      <b style="min-width:0">5 · Chi usa l'app e con quale versione</b>
      <span class="hint" style="margin:0">La versione compare quando la persona apre l'app aggiornata. Chi non ha ancora la versione che registra questo dato (o non apre l'app da tempo) appare come <b>non rilevata</b>: va invitato a riaprire l'app due volte.</span>
      <div id="vrSum" class="hint" style="margin:0">Caricamento…</div>
      <div id="vrTab" style="overflow-x:auto"></div>
      <div><button class="btn-small" id="vrReload">Ricarica</button></div>
    </div>

    <details style="margin-top:10px"><summary><b>Importa i dati dalla versione precedente (file JSON)</b></summary>
      <p class="hint" style="margin:8px 0">Nella vecchia pagina usa "Esporta tutto (JSON)", poi scegli qui il file. Personale, regole, settimane e storico delle pubblicazioni vengono caricati nell'archivio online; i dati con lo stesso nome vengono sostituiti.</p>
      <input type="file" id="saFile" accept=".json,application/json"> <span class="hint" id="saImpMsg"></span></details>
  </div>`;
  document.body.appendChild(ov);
  const q = id=> ov.querySelector('#'+id);
  q('closeSA').onclick = ()=> ov.remove();
  ov.addEventListener('click', e=>{ if(e.target===ov) ov.remove(); });

  function info(){
    q('saInfo').innerHTML = (appSettings.lastStaffPublish ? 'Ultimo invio: ' + new Date(appSettings.lastStaffPublish).toLocaleString('it-IT') : 'Non ancora inviato al personale.') +
      (appSettings.dirty ? ' · <b>ci sono modifiche non ancora inviate</b>' : '');
  }
  info();
  q('saPub').onclick = async ()=>{
    q('saPub').disabled = true; q('saMsg').textContent = 'Invio in corso…';
    const r = await pushToStaff(false);
    q('saMsg').textContent = r.ok ? 'Fatto ✓' : (r.empty ? 'Nessuna settimana pubblicata (o troppo vecchia).' : 'Non riuscito: ' + ((r.error && r.error.message) || 'riprova'));
    q('saPub').disabled = false; info();
  };

  // --- accessi
  let access = [];
  function emailsOf(s){ return (s||'').split(/[,;\s]+/).map(x=>x.trim().toLowerCase()).filter(x=>/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(x)); }
  async function loadAccess(){
    try{ access = await env.listAccess(); }catch(e){ q('saAcc').innerHTML = '<p class="hint">Non riesco a leggere gli accessi: ' + escapeHtml(e && e.message || 'errore') + '</p>'; return; }
    renderAccess();
  }
  function accState(s, a){
    const n = a ? (a.emails||[]).length : 0;
    if(!a || !n) return {cls:'acc-no', txt:'senza email'};
    if(a.active===false) return {cls:'acc-no', txt:'accesso sospeso'};
    if(s && s.to && s.to < todayLocalIso()) return {cls:'acc-no', txt:'accesso scaduto'};
    return {cls:'acc-ok', txt:'può accedere'};
  }
  function accToggle(s, a){
    if(!a || !(a.emails||[]).length) return '';
    if(a.active===false) return ` <button type="button" class="btn-small accTog" data-aid="${escapeAttr(a.id)}" data-on="1">Riattiva accesso</button>`;
    if(s && s.to && s.to < todayLocalIso()) return '';
    if(env.isMe && env.isMe(a.id)) return '';                      // non ci si sospende da soli
    return ` <button type="button" class="btn-small accTog" data-aid="${escapeAttr(a.id)}" data-on="0" title="Il blocco è immediato, anche sui dispositivi dove è già collegato/a">Sospendi accesso</button>`;
  }
  window.__adminStaffRefreshAccess = ()=>{ if(document.body.contains(ov)) loadAccess(); };
  function accessFor(s){
    return access.find(a=>a.person_key===s.id) || access.find(a=>!a.person_key && (a.name||'').trim().toLowerCase()===s.name.trim().toLowerCase());
  }
  function roleBoxes(a){
    if(!a) return '';
    const canAdm = ['chirurghi','datamanager'].includes(a.category), canOr = canAdm;
    return `<div class="accRoles">${canAdm ? `<label class="accRole"><input type="checkbox" class="accAdm" ${a.is_admin?'checked':''}> amministratore</label>` : ''}${canOr ? `<label class="accRole"><input type="checkbox" class="accOr" ${a.is_salaop?'checked':''}> Master SalaOp</label>` : ''}<label class="accRole"><input type="checkbox" class="accSv" ${a.is_solvag?'checked':''}> Solventi AG</label><label class="accRole"><input type="checkbox" class="accPa" ${a.is_pa?'checked':''}> Personal Assistant</label><span class="accPaWrap" style="${a.is_pa?'':'display:none'}">di <select class="accPaFor" style="padding:4px 6px;border:1px solid var(--line);border-radius:8px"><option value="">— scegli chi assiste —</option>${access.filter(x=>x.id!==a.id && x.active!==false && x.category!=='segreteria').map(x=>`<option value="${escapeAttr(x.id)}" ${a.pa_for===x.id?'selected':''}>${escapeHtml(x.name)}</option>`).join('')}</select></span><span class="hint" style="margin:0">i ruoli si sommano</span></div>`;
  }
  function renderAccess(){
    const people = staff.filter(s=>!s.removed);
    const linked = new Set();
    let h = '';
    CATS.forEach(cat=>{
      const rows = people.filter(s=>s.cat===cat.id);
      if(!rows.length) return;
      h += `<div class="staffCatLabel">${escapeHtml(cat.label)}</div>`;
      rows.forEach(s=>{
        const a = accessFor(s); if(a) linked.add(a.id);
        const em = a ? (a.emails||[]).join(', ') : '';
        const st = accState(s, a);
        h += `<div class="acc-row" data-pk="${escapeAttr(s.id)}"><div><b>${escapeHtml(s.name)}</b><div class="hint" style="margin:0">${escapeHtml(windowLabel(s))}</div></div><input class="accMail" value="${escapeAttr(em)}" placeholder="email (più di una: separate da virgola)"><span class="${st.cls}">${st.txt}${accToggle(s, a)}</span>${roleBoxes(a)}</div>`;
      });
    });
    const others = access.filter(a=>!linked.has(a.id));
    if(others.length){
      const free = people.filter(s=>!access.some(a=>a.person_key===s.id));
      h += `<div class="staffCatLabel">Altri accessi</div>`;
      others.forEach(a=>{
        const em = (a.emails||[]).join(', ');
        h += `<div class="acc-row" data-sid="${escapeAttr(a.id)}"><div><b>${escapeHtml(a.name)}</b><div class="hint" style="margin:0">${a.is_admin?'amministratore · ':''}${escapeHtml(catLabel(a.category))}</div></div>
          <div style="display:flex;gap:6px;flex-wrap:wrap"><input class="accMail" value="${escapeAttr(em)}" placeholder="email" style="flex:2;min-width:160px">
          ${false ? '' : `<select class="accLink" style="flex:1;min-width:120px;padding:6px;border:1px solid var(--line);border-radius:8px"><option value="">collega a una persona del calendario…</option>${free.map(s=>`<option value="${escapeAttr(s.id)}">${escapeHtml(s.name)}</option>`).join('')}</select>`}</div>
          <span class="${em?'acc-ok':'acc-no'}">${em?'può accedere':'senza email'}</span>${roleBoxes(a)}</div>`;
      });
    }
    q('saAcc').innerHTML = h || '<p class="hint">Nessuna persona in elenco.</p>';
  }
  function roleVals(row, a){
    const ad = row.querySelector('.accAdm'), or = row.querySelector('.accOr'), sv = row.querySelector('.accSv'), pa = row.querySelector('.accPa'), pf = row.querySelector('.accPaFor');
    return a ? {is_admin: ad ? ad.checked : undefined, is_salaop: or ? or.checked : undefined, is_solvag: sv ? sv.checked : undefined, is_pa: pa ? pa.checked : undefined, pa_for: pf && pf.value ? pf.value : null} : {};
  }
  q('saAcc').addEventListener('click', async e=>{
    const b = e.target.closest && e.target.closest('.accTog'); if(!b) return;
    const on = b.dataset.on==='1', a = access.find(x=>x.id===b.dataset.aid); if(!a) return;
    if(!on && !await askConfirm(`Sospendere l'accesso di ${a.name}? Non potrà più entrare nell'app, nemmeno dai dispositivi dove è già collegato/a. Resta nel calendario e potrai riattivarlo in qualsiasi momento.`, 'Sospendi')) return;
    b.disabled = true;
    try{ await env.setAccessActiveRow(a.id, on); q('saAccMsg').textContent = on ? `Accesso riattivato per ${a.name} ✓` : `Accesso sospeso per ${a.name} ✓`; await loadAccess(); }
    catch(err){ q('saAccMsg').textContent = 'Non riuscito: ' + (err && err.message || 'errore'); b.disabled = false; }
  });
  q('saAcc').addEventListener('change', e=>{ if(e.target.classList.contains('accPa')){ const w = e.target.closest('.accRoles').querySelector('.accPaWrap'); if(w) w.style.display = e.target.checked ? '' : 'none'; } });
  q('saAccSave').onclick = async ()=>{
    q('saAccMsg').textContent = 'Salvataggio…'; q('saAccSave').disabled = true;
    try{
      const upserts = [];
      q('saAcc').querySelectorAll('.acc-row[data-pk]').forEach(row=>{
        const s = staff.find(x=>x.id===row.dataset.pk); if(!s) return;
        const a = accessFor(s); const em = emailsOf(row.querySelector('.accMail').value);
        if(!a && !em.length) return;                                   // niente email e niente riga: non creo nulla
        upserts.push({id: a && a.id, person_key: s.id, name: s.name, category: s.cat, emails: em, ...roleVals(row, a)});
      });
      q('saAcc').querySelectorAll('.acc-row[data-sid]').forEach(row=>{
        const a = access.find(x=>x.id===row.dataset.sid); if(!a) return;
        const em = emailsOf(row.querySelector('.accMail').value);
        const lk = row.querySelector('.accLink'); const key = lk && lk.value ? lk.value : null;
        const s = key ? staff.find(x=>x.id===key) : null;
        upserts.push({id: a.id, person_key: key || a.person_key || null, name: a.name, category: s ? s.cat : a.category, emails: em, keepName: true, ...roleVals(row, a)});
      });
      await env.saveAccess(upserts);
      await loadAccess();
      q('saAccMsg').textContent = 'Salvato ✓';
    }catch(e){ q('saAccMsg').textContent = 'Non riuscito: ' + (e && e.message || 'errore'); }
    q('saAccSave').disabled = false;
  };
  q('sgAdd').onclick = async ()=>{
    const name = q('sgName').value.trim(), em = emailsOf(q('sgMail').value), from = q('sgFrom').value || '', to = q('sgTo').value || '';
    if(!name){ q('saAccMsg').textContent = 'Scrivi nome e cognome.'; return; }
    if(!em.length && !await askConfirm(`${name} non ha un'email: comparirà nel calendario ma non potrà accedere all'app finché non la aggiungi. Continuare?`, 'Aggiungi')) return;
    if(from && to && to < from){ q('saAccMsg').textContent = 'La data di uscita non può precedere quella di entrata.'; return; }
    q('sgAdd').disabled = true;
    try{
      await addStaffPerson({name, cat:q('sgCat').value, mail:q('sgMail').value, from, to});
      q('sgName').value = ''; q('sgMail').value = ''; q('sgFrom').value = ''; q('sgTo').value = '';
      await loadAccess(); renderGrid();
      q('saAccMsg').textContent = `${name} aggiunto/a ✓` + (from ? ` (dal ${from.slice(8,10)}/${from.slice(5,7)}/${from.slice(0,4)})` : '') + ' — ricordati di pubblicare la settimana per mostrarla nell\'app.';
    }catch(e){ q('saAccMsg').textContent = 'Non riuscito: ' + (e && e.message || 'errore'); }
    q('sgAdd').disabled = false;
  };
  loadAccess();

  // --- notifiche
  // --- notifica manuale
  const PN_PRE = {
    des:{t:'Desiderata per la prossima settimana', x:'Ricordati di inviare le tue richieste (ferie, permessi, lezioni, congressi) dalla scheda Permessi.'},
    sala:{t:'Sala operatoria', x:'Ricordati di inserire le assegnazioni di sala operatoria per la prossima settimana.'},
    agg:{t:'Aggiorna l\'app Turni', x:'Chiudi e riapri l\'app due volte per scaricare l\'ultima versione.'}
  };
  q('pnPre').onchange = ()=>{ const p = PN_PRE[q('pnPre').value]; if(p){ q('pnTitle').value = p.t; q('pnText').value = p.x; } };
  const pnBody = (dry)=>({manual:true, dry, audience:q('pnAud').value, title:q('pnTitle').value.trim(), text:q('pnText').value.trim(), tab: q('pnPre').value==='sala' ? 'sala' : q('pnPre').value==='des' ? 'perm' : 'cal'});
  const pnSummary = r=> `${r.persone} person${r.persone===1?'a':'e'} nel gruppo, ${r.con_notifiche} con notifiche attive sul telefono` + (r.senza_notifiche && r.senza_notifiche.length ? `; senza notifiche: ${r.senza_notifiche.slice(0,12).join(', ')}${r.senza_notifiche.length>12?'…':''}` : '');
  q('pnDry').onclick = async ()=>{
    q('pnMsg').textContent = 'Controllo…';
    try{ const r = await env.pushSend(pnBody(true)); q('pnMsg').textContent = pnSummary(r); }
    catch(e){ q('pnMsg').textContent = 'Non riuscito: ' + (e && e.message || 'errore'); }
  };
  q('pnSend').onclick = async ()=>{
    if(!q('pnTitle').value.trim() || !q('pnText').value.trim()){ q('pnMsg').textContent = 'Scrivi titolo e testo.'; return; }
    q('pnSend').disabled = true; q('pnMsg').textContent = 'Controllo i destinatari…';
    try{
      const d = await env.pushSend(pnBody(true));
      if(!d.con_notifiche){ q('pnMsg').textContent = 'Nessuno nel gruppo ha attivato le notifiche sul telefono: non invio nulla. ' + pnSummary(d); q('pnSend').disabled = false; return; }
      if(!await askConfirm(`Inviare «${q('pnTitle').value.trim()}» a ${d.con_notifiche} person${d.con_notifiche===1?'a':'e'} (${d.persone} nel gruppo)? Non si può annullare.`, 'Invia')){ q('pnMsg').textContent = ''; q('pnSend').disabled = false; return; }
      const r = await env.pushSend(pnBody(false));
      q('pnMsg').textContent = `Inviata a ${r.con_notifiche} person${r.con_notifiche===1?'a':'e'} (${r.inviati} telefoni)` + (r.falliti ? `, ${r.falliti} non riusciti` : '') + '.';
    }catch(e){ q('pnMsg').textContent = 'Non riuscito: ' + (e && e.message || 'errore'); }
    q('pnSend').disabled = false;
  };

  // --- versioni dell'app
  const vNum = v=>{ v = String(v||'').trim(); let m = /^(\d{4})\.(\d{1,2})\.(\d{1,2})$/.exec(v);   // vecchia numerazione a data (2026.11.27) = v2.27
    if(m) return [2, parseInt(m[3],10)];
    m = /^v?(\d+)\.(\d+)/i.exec(v); return m ? [parseInt(m[1],10), parseInt(m[2],10)] : [0,0]; };
  const vCmp = (a,b)=>{ const x=vNum(a), y=vNum(b); for(let i=0;i<Math.max(x.length,y.length);i++){ const d=(x[i]||0)-(y[i]||0); if(d) return d<0?-1:1; } return 0; };
  async function loadVersions(){
    q('vrSum').textContent = 'Caricamento…'; q('vrTab').innerHTML = '';
    try{
      const rows = (await env.staffAppStatus()).filter(r=>r.active);
      let latest = await env.latestAppVersion();
      rows.forEach(r=>{ if(r.app_version && vCmp(r.app_version, latest)>0) latest = r.app_version; });
      const ok = rows.filter(r=>r.app_version && vCmp(r.app_version, latest)>=0).length, withPush = rows.filter(r=>r.n_push>0).length;
      q('vrSum').innerHTML = `Ultima versione: <b>${latest||'—'}</b> · aggiornati: <b>${ok}</b> su ${rows.length} · con notifiche sul telefono: <b>${withPush}</b> su ${rows.length}`;
      const fmt = d=> d ? new Date(d).toLocaleString('it-IT', {day:'2-digit', month:'2-digit', hour:'2-digit', minute:'2-digit'}) : '—';
      let h = '<table class="orTable"><thead><tr><th>Persona</th><th>Versione</th><th>Ultimo accesso</th><th>Notifiche</th></tr></thead><tbody>';
      rows.sort((x,y)=> (x.app_version?1:0)-(y.app_version?1:0) || vCmp(x.app_version,y.app_version) || String(x.name).localeCompare(y.name));
      rows.forEach(r=>{
        const cur = r.app_version && vCmp(r.app_version, latest)>=0;
        h += `<tr><td>${escapeHtml(r.name||'')}</td><td style="color:${cur?'#166534':'#9a3412'};font-weight:600">${r.app_version ? escapeHtml(r.app_version) + (cur?' ✓':' · vecchia') : 'non rilevata'}</td><td>${fmt(r.app_seen)}</td><td>${r.n_push>0 ? '✓' : '—'}</td></tr>`;
      });
      q('vrTab').innerHTML = h + '</tbody></table>';
    }catch(e){ q('vrSum').textContent = 'Non riuscito: ' + (e && e.message || 'errore') + ' — hai eseguito lo script SQL aggiornato?'; }
  }
  q('vrReload').onclick = loadVersions;
  loadVersions();

  // --- import da file della versione precedente
  q('saFile').onchange = async ()=>{
    const f = q('saFile').files[0]; if(!f) return;
    try{
      const j = JSON.parse(await f.text());
      if(!j || j.format!=='turni-cds-export' || !j.data) throw new Error('File non riconosciuto');
      const keys = Object.keys(j.data);
      if(!await askConfirm(`Importare ${keys.length} elementi dal file? I dati attuali con gli stessi nomi verranno sostituiti.`, 'Importa')) return;
      q('saImpMsg').textContent = 'Importazione…';
      for(const k of keys){ await window.storage.set(k, j.data[k]); }
      if(window.storage.whenSaved) await window.storage.whenSaved();
      q('saImpMsg').textContent = `Importati ${keys.length} elementi.`;
      await init(); await loadExt(); updateReqBadge(); updateStaffAppBadge();
      markDirty(); renderAccess();
    }catch(e){ q('saImpMsg').textContent = 'Importazione non riuscita: '+(e && e.message); }
  };
}

function loadXlsxLib(){
  return new Promise((resolve, reject)=>{
    if(typeof XLSX!=='undefined') return resolve();
    const s = document.createElement('script');
    s.src = 'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js';
    s.onload = ()=>resolve(); s.onerror = ()=>reject(new Error('Libreria Excel non raggiungibile'));
    document.head.appendChild(s);
  });
}
async function saveBlobLike(filename, data){
  try{ await env.saveFile(filename, data); return true; }
  catch(e){ if(!e || e.code!=='declined') showStatusMsg('Salvataggio non riuscito'); return false; }
}

document.getElementById('btnRequests').addEventListener('click', openRequestsModal);
document.getElementById('btnStaffApp').addEventListener('click', openStaffAppModal);
document.getElementById('btnNotif').addEventListener('click', openNotifModal);
await loadExt(); updateReqBadge(); updateStaffAppBadge();
document.addEventListener('click', ev=>{ document.querySelectorAll('details.amenu[open]').forEach(d=>{ if(!d.contains(ev.target) || ev.target.closest('.amenu-pop button')) d.removeAttribute('open'); }); });
await init();
syncFromApp(true);

/* versione: console (sempre dalla rete) e app installata su questo computer (copia nella memoria del browser) */
async function installedAppVersion(){
  try{
    if(!window.caches) return null;
    const dir = location.pathname.replace(/[^\/]*$/,'');
    const ks = await caches.keys();
    for(const k of ks){
      if(!/^turni-/.test(k)) continue;
      const c = await caches.open(k);
      const rq = (await c.keys()).find(x=>{ try{ const u = new URL(x.url); return u.pathname===dir+'app.js'; }catch(e){ return false; } });
      if(rq){ const t = await (await c.match(rq)).text(); const m = /APP_VERSION\s*=\s*'([^']+)'/.exec(t); return m ? m[1] : ''; }
    }
    return '';
  }catch(e){ return null; }
}
async function resetLocalAppCopy(){
  try{ const rg = await navigator.serviceWorker.getRegistrations(); for(const r of rg){ await r.unregister(); } }catch(e){}
  try{ const ks = await caches.keys(); for(const k of ks){ if(/^turni-/.test(k)) await caches.delete(k); } }catch(e){}
}
async function refreshVerChip(){
  const el = document.getElementById('verChip'); if(!el) return;
  const online = await env.latestAppVersion();
  const inst = await installedAppVersion();
  let h = `<span>Versione online (console): <b>${online||'—'}</b></span>`;
  if(inst===null) h += `<span>App su questo computer: non rilevabile da qui</span>`;
  else if(inst==='') h += `<span>App su questo computer: <b>non ancora aperta qui</b></span>`;
  else if(online && inst!==online) h += `<span class="vc-warn">App su questo computer: ${inst} (da aggiornare)</span><button type="button" id="verFix" title="Cancella la copia vecchia dell'app su questo computer: alla prossima apertura scarica l'ultima versione. Non ti fa uscire dall'account.">Aggiorna l'app su questo PC</button>`;
  else h += `<span>App su questo computer: <b>${inst}</b> ✓</span>`;
  el.innerHTML = h;
  const b = document.getElementById('verFix');
  if(b) b.onclick = async ()=>{ b.disabled = true; b.textContent = 'Aggiorno…'; await resetLocalAppCopy(); el.innerHTML = `<span class="vc-warn">Fatto: chiudi tutte le finestre dell'app e riaprila. Si scaricherà la ${online||'nuova versione'}.</span>`; };
}
refreshVerChip();
setInterval(()=>{ if(!document.hidden) refreshVerChip(); }, 120000);
setInterval(()=>{ if(!document.hidden && ![...document.querySelectorAll('.overlay')].some(o=>getComputedStyle(o).display!=='none')) syncFromApp(); }, 20000);
const goToday = async ()=>{ currentMonday = getMonday(new Date()); await loadWeek(); renderWeekNav(); renderPubInfo(); renderGrid(); window.scrollTo(0,0); };
document.getElementById('btnToday').addEventListener('click', goToday);
{ let hiddenAt = 0, lastDay = new Date().toDateString();
  document.addEventListener('visibilitychange', ()=>{
    if(document.hidden){ hiddenAt = Date.now(); return; }
    const modalOpen = [...document.querySelectorAll('.overlay')].some(o=>getComputedStyle(o).display!=='none');
    syncFromApp(true);
    const newDay = new Date().toDateString()!==lastDay;
    if(!modalOpen && (newDay || (hiddenAt && Date.now()-hiddenAt>10*60*1000))){ lastDay = new Date().toDateString(); goToday(); }
  }); }
if(env.setStaffGetter) env.setStaffGetter(()=>staff);
subscribeRemote();

};
