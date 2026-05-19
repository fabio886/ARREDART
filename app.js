// ── Dati di esempio ──────────────────────────────────────────────────────────
const SAMPLE_APPLICAZIONI = [
  { id:"a1",  nome:"Marco Ferretti",      email:"m.ferretti@email.it",        telefono:"340 1234567", tipo:"preventivo", stato:"nuovo",          data:"2026-05-15", oggetto:"Ristrutturazione soggiorno e cucina",        note:"Superficie circa 45 mq. Budget indicativo 15.000€." },
  { id:"a2",  nome:"Giulia Russo",         email:"giulia.russo@gmail.com",      telefono:"345 9876543", tipo:"consulenza", stato:"in_lavorazione", data:"2026-05-12", oggetto:"Arredo camera e studio – stile minimalista",  note:"Stile minimalista. Preferenza colori naturali." },
  { id:"a3",  nome:"Falegnameria Bianchi", email:"info@falegnameriabianchi.it", telefono:"02 45678900", tipo:"fornitore",  stato:"completato",     data:"2026-05-08", oggetto:"Fornitura legno massello e compensato",       note:"Accordo quadro approvato. Listino prezzi allegato." },
  { id:"a4",  nome:"Luca De Martino",      email:"l.demartino@outlook.com",     telefono:"333 2222111", tipo:"lavoro",     stato:"nuovo",          data:"2026-05-14", oggetto:"Candidatura Designer d'Interni",              note:"5 anni di esperienza. Portfolio allegato." },
  { id:"a5",  nome:"Silvia Conti",         email:"silvia.conti@libero.it",      telefono:"348 5554443", tipo:"preventivo", stato:"in_lavorazione", data:"2026-05-10", oggetto:"Cucina su misura in noce e acciaio",          note:"Materiali: legno di noce e acciaio. Colori neutri." },
  { id:"a6",  nome:"Roberto Marini",       email:"r.marini@business.com",       telefono:"02 98765432", tipo:"consulenza", stato:"completato",     data:"2026-04-28", oggetto:"Ufficio direzionale – 80 mq",                 note:"Progetto approvato e inviato al cliente." },
  { id:"a7",  nome:"Tessuti Moretti Spa",  email:"vendite@tessutimoretti.it",   telefono:"055 1234567", tipo:"fornitore",  stato:"archiviato",     data:"2026-04-15", oggetto:"Fornitura tessuti tappezzeria",               note:"Non selezionato per questa stagione." },
  { id:"a8",  nome:"Francesca Neri",       email:"fneri@hotmail.com",           telefono:"366 7778889", tipo:"lavoro",     stato:"in_lavorazione", data:"2026-05-11", oggetto:"Candidatura Artigiana Restauratrice",         note:"Specializzata in mobili antichi." },
  { id:"a9",  nome:"Antonio Esposito",     email:"antonio.e@gmail.com",         telefono:"349 1119990", tipo:"preventivo", stato:"completato",     data:"2026-04-30", oggetto:"Ristrutturazione due bagni",                  note:"Progetto chiuso e lavori avviati." },
  { id:"a10", nome:"Laura Gatti",          email:"l.gatti@email.it",            telefono:"342 3334445", tipo:"consulenza", stato:"nuovo",          data:"2026-05-17", oggetto:"Allestimento showroom – Milano",              note:"Zona Milano centro. Showroom commerciale." },
];

const SAMPLE_ESPOSITORI = [
  { id:"e1",  nome:"Casa & Design Milano",   citta:"Milano",  indirizzo:"Via Tortona 12",       telefono:"02 1234567",  email:"info@casadesignmi.it",       categoria:"mobili",        stato:"attivo",   prodotti:"Divani, tavoli, librerie di design contemporaneo",       note:"Partner principale per la zona Nord." },
  { id:"e2",  nome:"Luce Totale",            citta:"Torino",  indirizzo:"Corso Francia 88",     telefono:"011 9876543", email:"contatti@lucetotale.it",     categoria:"illuminazione", stato:"attivo",   prodotti:"Lampade a sospensione, faretti LED, strip led",          note:"Specializzato in illuminazione di design e domotica luce." },
  { id:"e3",  nome:"Tessile Arte Roma",       citta:"Roma",    indirizzo:"Via del Corso 210",    telefono:"06 5556677",  email:"info@tessilearte.it",        categoria:"tessili",       stato:"attivo",   prodotti:"Tendaggi, tappeti, rivestimenti su misura",             note:"Fornitore storico per tappezzerie." },
  { id:"e4",  nome:"Cucine Expo Firenze",    citta:"Firenze", indirizzo:"Viale Gramsci 45",     telefono:"055 3334445", email:"vendite@cucineexpofirenze.it",categoria:"cucine",        stato:"attivo",   prodotti:"Cucine su misura in legno, laccate, in acciaio inox",   note:"Showroom da 600 mq aperto al pubblico." },
  { id:"e5",  nome:"Accessori Home Bologna", citta:"Bologna", indirizzo:"Via Indipendenza 72",  telefono:"051 7778889", email:"info@accessorihome.it",      categoria:"accessori",     stato:"attivo",   prodotti:"Specchi, oggettistica, complementi d'arredo",           note:"Sconti dedicati per ordini ARREDART." },
  { id:"e6",  nome:"Mobili Classici Napoli", citta:"Napoli",  indirizzo:"Via Toledo 130",       telefono:"081 2223334", email:"mobiliclassici@gmail.com",   categoria:"mobili",        stato:"sospeso",  prodotti:"Arredi classici, intagliati, stile barocco napoletano", note:"Riapertura prevista ottobre 2026." },
  { id:"e7",  nome:"Illumina Milano",        citta:"Milano",  indirizzo:"Corso Como 5",         telefono:"02 8889990",  email:"hello@illumina.it",          categoria:"illuminazione", stato:"attivo",   prodotti:"Design lighting, lampade da tavolo, outdoor lighting",  note:"Collaborazione attiva per progetti contract." },
  { id:"e8",  nome:"Studio Tessile Firenze", citta:"Firenze", indirizzo:"Lungarno Corsini 20",  telefono:"055 6667778", email:"studio@tessile-fi.it",       categoria:"tessili",       stato:"inattivo", prodotti:"Stoffe pregiate, broccati, velluti",                    note:"Rapporto commerciale chiuso a gennaio 2026." },
  { id:"e9",  nome:"Cucina Viva Torino",     citta:"Torino",  indirizzo:"Via Garibaldi 34",     telefono:"011 4445556", email:"info@cucinaviva.it",         categoria:"cucine",        stato:"attivo",   prodotti:"Cucine moderne, isole attrezzate, elettrodomestici",    note:"Espositore certificato ARREDART dal 2022." },
  { id:"e10", nome:"Roma Arredi",             citta:"Roma",    indirizzo:"Via Appia Nuova 540",  telefono:"06 9990011",  email:"info@romaarredi.com",        categoria:"mobili",        stato:"attivo",   prodotti:"Arredi moderni e contemporanei, living system",          note:"Showroom recentemente rinnovato." },
  { id:"e11", nome:"Design&Light Bologna",   citta:"Bologna", indirizzo:"Via Rizzoli 8",        telefono:"051 1112223", email:"dl@designlight.it",          categoria:"illuminazione", stato:"attivo",   prodotti:"Lampade artigianali, installazioni artistiche, LED smart",note:"Partner per installazioni luminose retail." },
  { id:"e12", nome:"Arredo Completo Milano", citta:"Milano",  indirizzo:"Viale Monza 200",      telefono:"02 6667778",  email:"info@arredocompleto.it",     categoria:"accessori",     stato:"sospeso",  prodotti:"Complementi d'arredo, finiture, maniglieria di design",  note:"In attesa di rinnovo accordo commerciale." },
];

// ── Costanti label ────────────────────────────────────────────────────────────
const TIPO_LABEL      = { preventivo:"Preventivo", consulenza:"Consulenza", fornitore:"Fornitore", lavoro:"Candidatura Lavoro" };
const STATO_LABEL     = { nuovo:"Nuovo", in_lavorazione:"In lavorazione", completato:"Completato", archiviato:"Archiviato" };
const STATO_EXP_LABEL = { attivo:"Attivo", sospeso:"Sospeso", inattivo:"Inattivo" };
const CAT_LABEL       = { mobili:"Mobili", illuminazione:"Illuminazione", tessili:"Tessili", cucine:"Cucine", accessori:"Accessori" };
const APP_ICON        = { preventivo:"📋", consulenza:"💡", fornitore:"🏭", lavoro:"👤" };
const CAT_ICON        = { mobili:"🪑", illuminazione:"💡", tessili:"🧵", cucine:"🍳", accessori:"🖼️" };

// ── State ─────────────────────────────────────────────────────────────────────
let state = { applicazioni: [], espositori: [] };
let currentSorgente = "tutti";
let activeItem = null; // item currently shown in detail modal

// ── Persistenza localStorage ──────────────────────────────────────────────────
const LS_KEY = "arredart_v1";

function loadData() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) { state = JSON.parse(raw); return; }
  } catch (_) {}
  state = {
    applicazioni: JSON.parse(JSON.stringify(SAMPLE_APPLICAZIONI)),
    espositori:   JSON.parse(JSON.stringify(SAMPLE_ESPOSITORI)),
  };
}

function saveData() {
  localStorage.setItem(LS_KEY, JSON.stringify(state));
}

function resetData() {
  state = {
    applicazioni: JSON.parse(JSON.stringify(SAMPLE_APPLICAZIONI)),
    espositori:   JSON.parse(JSON.stringify(SAMPLE_ESPOSITORI)),
  };
  saveData();
}

// ── ID generator ──────────────────────────────────────────────────────────────
function genId(prefix) {
  return prefix + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
}

// ── Utilities ─────────────────────────────────────────────────────────────────
function formatData(iso) {
  if (!iso) return "—";
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}

function esc(str) {
  return String(str ?? "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
}

// ── Toast ─────────────────────────────────────────────────────────────────────
let toastTimer;
function showToast(msg, type = "ok") {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.className = `toast toast--${type} toast--show`;
  el.style.display = "block";
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.classList.remove("toast--show");
    setTimeout(() => { el.style.display = "none"; }, 300);
  }, 3000);
}

// ── Modal helpers ─────────────────────────────────────────────────────────────
function openModal(id) { document.getElementById(id).style.display = "flex"; }
function closeModal(id) { document.getElementById(id).style.display = "none"; }

document.addEventListener("click", e => {
  const closeTarget = e.target.closest("[data-close]");
  if (closeTarget) closeModal(closeTarget.dataset.close);
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    ["modalForm","modalConfirm","modalDetail"].forEach(closeModal);
  }
});

// ── Render card applicazione ──────────────────────────────────────────────────
function renderCardApp(app) {
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
    <div class="card-icon icon-${esc(app.tipo)}">${APP_ICON[app.tipo] ?? "📄"}</div>
    <div class="card-body">
      <div class="card-top">
        <span class="card-name">${esc(app.nome)}</span>
        <span class="badge badge-${esc(app.stato)}">${esc(STATO_LABEL[app.stato] ?? app.stato)}</span>
        <span class="badge badge-tipo">${esc(TIPO_LABEL[app.tipo] ?? app.tipo)}</span>
      </div>
      <div class="card-meta">${esc(app.oggetto)}</div>
    </div>
    <span class="card-date">${formatData(app.data)}</span>
  `;
  card.addEventListener("click", () => openDetailApp(app));
  return card;
}

function openDetailApp(app) {
  activeItem = { type: "app", data: app };
  document.getElementById("detailContent").innerHTML = `
    <h2>${esc(app.oggetto)}</h2>
    <div class="detail-grid">
      <span class="detail-label">Nome</span>     <span class="detail-value">${esc(app.nome)}</span>
      <span class="detail-label">Email</span>    <span class="detail-value"><a href="mailto:${esc(app.email)}">${esc(app.email)}</a></span>
      <span class="detail-label">Telefono</span> <span class="detail-value">${esc(app.telefono)}</span>
      <span class="detail-label">Tipo</span>     <span class="detail-value">${esc(TIPO_LABEL[app.tipo] ?? app.tipo)}</span>
      <span class="detail-label">Stato</span>    <span class="detail-value"><span class="badge badge-${esc(app.stato)}">${esc(STATO_LABEL[app.stato] ?? app.stato)}</span></span>
      <span class="detail-label">Data</span>     <span class="detail-value">${formatData(app.data)}</span>
      <span class="detail-label">Note</span>     <div class="detail-notes">${esc(app.note)}</div>
    </div>
  `;
  openModal("modalDetail");
}

// ── Render card espositore ────────────────────────────────────────────────────
function renderCardExp(esp) {
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
    <div class="card-icon icon-exp-${esc(esp.categoria)}">${CAT_ICON[esp.categoria] ?? "🏪"}</div>
    <div class="card-body">
      <div class="card-top">
        <span class="card-name">${esc(esp.nome)}</span>
        <span class="badge badge-exp-${esc(esp.stato)}">${esc(STATO_EXP_LABEL[esp.stato] ?? esp.stato)}</span>
        <span class="badge badge-tipo">${esc(CAT_LABEL[esp.categoria] ?? esp.categoria)}</span>
      </div>
      <div class="card-meta">📍 ${esc(esp.citta)} · ${esc(esp.indirizzo)}</div>
    </div>
  `;
  card.addEventListener("click", () => openDetailExp(esp));
  return card;
}

function openDetailExp(esp) {
  activeItem = { type: "esp", data: esp };
  document.getElementById("detailContent").innerHTML = `
    <h2>${esc(esp.nome)}</h2>
    <div class="detail-grid">
      <span class="detail-label">Categoria</span> <span class="detail-value">${esc(CAT_LABEL[esp.categoria] ?? esp.categoria)}</span>
      <span class="detail-label">Stato</span>     <span class="detail-value"><span class="badge badge-exp-${esc(esp.stato)}">${esc(STATO_EXP_LABEL[esp.stato] ?? esp.stato)}</span></span>
      <span class="detail-label">Città</span>     <span class="detail-value">${esc(esp.citta)}</span>
      <span class="detail-label">Indirizzo</span> <span class="detail-value">${esc(esp.indirizzo)}</span>
      <span class="detail-label">Telefono</span>  <span class="detail-value">${esc(esp.telefono)}</span>
      <span class="detail-label">Email</span>     <span class="detail-value"><a href="mailto:${esc(esp.email)}">${esc(esp.email)}</a></span>
      <span class="detail-label">Prodotti</span>  <span class="detail-value">${esc(esp.prodotti)}</span>
      <span class="detail-label">Note</span>      <div class="detail-notes">${esc(esp.note)}</div>
    </div>
  `;
  openModal("modalDetail");
}

// ── Form: campi per tipo ──────────────────────────────────────────────────────
function buildFormApp(data = {}) {
  return `
    <div class="form-grid">
      <div class="field field--full">
        <label>Oggetto / Titolo *<input name="oggetto" type="text" value="${esc(data.oggetto??'')}" required /></label>
      </div>
      <div class="field">
        <label>Nome completo *<input name="nome" type="text" value="${esc(data.nome??'')}" required /></label>
      </div>
      <div class="field">
        <label>Email *<input name="email" type="email" value="${esc(data.email??'')}" required /></label>
      </div>
      <div class="field">
        <label>Telefono<input name="telefono" type="tel" value="${esc(data.telefono??'')}" /></label>
      </div>
      <div class="field">
        <label>Data *<input name="data" type="date" value="${esc(data.data??new Date().toISOString().slice(0,10))}" required /></label>
      </div>
      <div class="field">
        <label>Tipo *
          <select name="tipo" required>
            ${Object.entries(TIPO_LABEL).map(([v,l]) => `<option value="${v}"${data.tipo===v?" selected":""}>${l}</option>`).join("")}
          </select>
        </label>
      </div>
      <div class="field">
        <label>Stato *
          <select name="stato" required>
            ${Object.entries(STATO_LABEL).map(([v,l]) => `<option value="${v}"${data.stato===v?" selected":""}>${l}</option>`).join("")}
          </select>
        </label>
      </div>
      <div class="field field--full">
        <label>Note<textarea name="note" rows="3">${esc(data.note??'')}</textarea></label>
      </div>
    </div>
  `;
}

function buildFormExp(data = {}) {
  return `
    <div class="form-grid">
      <div class="field field--full">
        <label>Nome espositore *<input name="nome" type="text" value="${esc(data.nome??'')}" required /></label>
      </div>
      <div class="field">
        <label>Categoria *
          <select name="categoria" required>
            ${Object.entries(CAT_LABEL).map(([v,l]) => `<option value="${v}"${data.categoria===v?" selected":""}>${l}</option>`).join("")}
          </select>
        </label>
      </div>
      <div class="field">
        <label>Stato *
          <select name="stato" required>
            ${Object.entries(STATO_EXP_LABEL).map(([v,l]) => `<option value="${v}"${data.stato===v?" selected":""}>${l}</option>`).join("")}
          </select>
        </label>
      </div>
      <div class="field">
        <label>Città *
          <select name="citta" required>
            <option value="">Seleziona…</option>
            ${["Milano","Roma","Torino","Firenze","Bologna","Napoli"].map(c => `<option value="${c}"${data.citta===c?" selected":""}>${c}</option>`).join("")}
          </select>
        </label>
      </div>
      <div class="field">
        <label>Indirizzo<input name="indirizzo" type="text" value="${esc(data.indirizzo??'')}" /></label>
      </div>
      <div class="field">
        <label>Telefono<input name="telefono" type="tel" value="${esc(data.telefono??'')}" /></label>
      </div>
      <div class="field">
        <label>Email<input name="email" type="email" value="${esc(data.email??'')}" /></label>
      </div>
      <div class="field field--full">
        <label>Prodotti / Specializzazioni<input name="prodotti" type="text" value="${esc(data.prodotti??'')}" /></label>
      </div>
      <div class="field field--full">
        <label>Note<textarea name="note" rows="3">${esc(data.note??'')}</textarea></label>
      </div>
    </div>
  `;
}

// ── Apri form (crea o modifica) ───────────────────────────────────────────────
function openFormCreate(type) {
  const isApp = type === "app";
  document.getElementById("formTitle").textContent = isApp ? "Nuova Applicazione" : "Nuovo Espositore";
  document.getElementById("formFields").innerHTML = isApp ? buildFormApp() : buildFormExp();
  document.getElementById("mainForm").dataset.mode = "create";
  document.getElementById("mainForm").dataset.type = type;
  delete document.getElementById("mainForm").dataset.id;
  openModal("modalForm");
}

function openFormEdit() {
  if (!activeItem) return;
  closeModal("modalDetail");
  const isApp = activeItem.type === "app";
  const d = activeItem.data;
  document.getElementById("formTitle").textContent = isApp ? "Modifica Applicazione" : "Modifica Espositore";
  document.getElementById("formFields").innerHTML = isApp ? buildFormApp(d) : buildFormExp(d);
  document.getElementById("mainForm").dataset.mode = "edit";
  document.getElementById("mainForm").dataset.type = activeItem.type;
  document.getElementById("mainForm").dataset.id = d.id;
  openModal("modalForm");
}

// ── Salva form ────────────────────────────────────────────────────────────────
document.getElementById("mainForm").addEventListener("submit", e => {
  e.preventDefault();
  const form = e.target;
  const fd   = new FormData(form);
  const obj  = Object.fromEntries(fd.entries());
  const mode = form.dataset.mode;
  const type = form.dataset.type;
  const id   = form.dataset.id;

  // Basic validation
  const required = form.querySelectorAll("[required]");
  let valid = true;
  required.forEach(el => {
    el.classList.remove("input--error");
    if (!el.value.trim()) { el.classList.add("input--error"); valid = false; }
  });
  if (!valid) { showToast("Compila i campi obbligatori.", "error"); return; }

  if (mode === "create") {
    obj.id = genId(type === "app" ? "a" : "e");
    if (type === "app") state.applicazioni.unshift(obj);
    else                state.espositori.unshift(obj);
    showToast(type === "app" ? "Applicazione aggiunta." : "Espositore aggiunto.");
  } else {
    if (type === "app") {
      const i = state.applicazioni.findIndex(x => x.id === id);
      if (i !== -1) { obj.id = id; state.applicazioni[i] = obj; }
    } else {
      const i = state.espositori.findIndex(x => x.id === id);
      if (i !== -1) { obj.id = id; state.espositori[i] = obj; }
    }
    showToast("Modifiche salvate.");
  }

  saveData();
  closeModal("modalForm");
  render();
});

// ── Elimina ───────────────────────────────────────────────────────────────────
document.getElementById("btnDelete").addEventListener("click", () => {
  if (!activeItem) return;
  const name = activeItem.type === "app"
    ? activeItem.data.nome
    : activeItem.data.nome;
  document.getElementById("confirmMsg").textContent =
    `Sei sicuro di voler eliminare "${name}"? L'operazione non è reversibile.`;
  openModal("modalConfirm");
});

document.getElementById("btnConfirmDelete").addEventListener("click", () => {
  if (!activeItem) return;
  if (activeItem.type === "app") {
    state.applicazioni = state.applicazioni.filter(x => x.id !== activeItem.data.id);
  } else {
    state.espositori = state.espositori.filter(x => x.id !== activeItem.data.id);
  }
  saveData();
  closeModal("modalConfirm");
  closeModal("modalDetail");
  activeItem = null;
  showToast("Voce eliminata.", "warn");
  render();
});

document.getElementById("btnEdit").addEventListener("click", openFormEdit);

// ── Bottone Aggiungi ──────────────────────────────────────────────────────────
document.getElementById("btnAdd").addEventListener("click", () => {
  const type = currentSorgente === "espositori" ? "esp" : "app";
  openFormCreate(type);
});

// ── Export JSON ───────────────────────────────────────────────────────────────
document.getElementById("btnExport").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `arredart_export_${new Date().toISOString().slice(0,10)}.json`;
  a.click();
  showToast("Dati esportati.");
});

// ── Reset dati ────────────────────────────────────────────────────────────────
document.getElementById("btnReset").addEventListener("click", () => {
  if (!confirm("Ripristinare i dati di esempio? Tutti i cambiamenti andranno persi.")) return;
  resetData();
  render();
  showToast("Dati di esempio ripristinati.");
});

// ── Filtri & Render ───────────────────────────────────────────────────────────
function getFilteredApp() {
  const q    = document.getElementById("searchInput").value.toLowerCase().trim();
  const tipo = document.getElementById("filterTipo").value;
  const stato= document.getElementById("filterStato").value;
  const sort = document.getElementById("sortApp").value;

  let r = state.applicazioni.filter(a => {
    const match = !q ||
      a.nome?.toLowerCase().includes(q) ||
      a.oggetto?.toLowerCase().includes(q) ||
      a.email?.toLowerCase().includes(q) ||
      (TIPO_LABEL[a.tipo]??a.tipo).toLowerCase().includes(q) ||
      (STATO_LABEL[a.stato]??a.stato).toLowerCase().includes(q) ||
      a.note?.toLowerCase().includes(q);
    return match && (!tipo || a.tipo === tipo) && (!stato || a.stato === stato);
  });

  r.sort((a, b) => {
    if (sort === "data_desc") return (b.data??'').localeCompare(a.data??'');
    if (sort === "data_asc")  return (a.data??'').localeCompare(b.data??'');
    if (sort === "nome_asc")  return (a.nome??'').localeCompare(b.nome??'', "it");
    if (sort === "nome_desc") return (b.nome??'').localeCompare(a.nome??'', "it");
    return 0;
  });
  return r;
}

function getFilteredExp() {
  const q    = document.getElementById("searchInput").value.toLowerCase().trim();
  const cat  = document.getElementById("filterCategoria").value;
  const citta= document.getElementById("filterCitta").value;
  const stato= document.getElementById("filterStatoExp").value;
  const sort = document.getElementById("sortExp").value;

  let r = state.espositori.filter(e => {
    const match = !q ||
      e.nome?.toLowerCase().includes(q) ||
      e.citta?.toLowerCase().includes(q) ||
      e.indirizzo?.toLowerCase().includes(q) ||
      e.prodotti?.toLowerCase().includes(q) ||
      (CAT_LABEL[e.categoria]??e.categoria).toLowerCase().includes(q) ||
      (STATO_EXP_LABEL[e.stato]??e.stato).toLowerCase().includes(q) ||
      e.note?.toLowerCase().includes(q);
    return match && (!cat || e.categoria === cat) && (!citta || e.citta === citta) && (!stato || e.stato === stato);
  });

  r.sort((a, b) => {
    if (sort === "nome_asc")  return (a.nome??'').localeCompare(b.nome??'', "it");
    if (sort === "nome_desc") return (b.nome??'').localeCompare(a.nome??'', "it");
    if (sort === "citta_asc") return (a.citta??'').localeCompare(b.citta??'', "it");
    return 0;
  });
  return r;
}

function appendGroup(title, items, renderFn, list) {
  if (items.length === 0) return;
  const h = document.createElement("div");
  h.className = "group-header";
  h.textContent = `${title} (${items.length})`;
  list.appendChild(h);
  items.forEach(item => list.appendChild(renderFn(item)));
}

function render() {
  const list  = document.getElementById("resultsList");
  const empty = document.getElementById("emptyState");
  const count = document.getElementById("resultsCount");
  const btnAdd= document.getElementById("btnAdd");
  list.innerHTML = "";

  const apps = currentSorgente !== "espositori"  ? getFilteredApp() : [];
  const exps = currentSorgente !== "applicazioni" ? getFilteredExp() : [];
  const total = apps.length + exps.length;

  btnAdd.textContent = currentSorgente === "espositori" ? "+ Aggiungi espositore" : "+ Aggiungi applicazione";

  if (total === 0) {
    empty.style.display = "block";
    count.textContent = "0 risultati";
    return;
  }
  empty.style.display = "none";
  count.textContent = `${total} risultat${total === 1 ? "o" : "i"}`;

  if (currentSorgente === "tutti") {
    appendGroup("Applicazioni compilate", apps, renderCardApp, list);
    appendGroup("Espositori collegati",   exps, renderCardExp,  list);
  } else if (currentSorgente === "applicazioni") {
    apps.forEach(a => list.appendChild(renderCardApp(a)));
  } else {
    exps.forEach(e => list.appendChild(renderCardExp(e)));
  }
}

// ── Tab switching ─────────────────────────────────────────────────────────────
document.getElementById("tabs").addEventListener("click", e => {
  const btn = e.target.closest(".tab");
  if (!btn) return;
  document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
  btn.classList.add("active");
  currentSorgente = btn.dataset.sorgente;

  const fApp = document.getElementById("filtersApp");
  const fExp = document.getElementById("filtersExp");
  fApp.style.display = currentSorgente === "applicazioni" ? "flex" : "none";
  fExp.style.display = currentSorgente === "espositori"   ? "flex" : "none";
  render();
});

// ── Input listeners ───────────────────────────────────────────────────────────
["searchInput","filterTipo","filterStato","sortApp",
 "filterCategoria","filterCitta","filterStatoExp","sortExp"]
  .forEach(id => document.getElementById(id).addEventListener("input", render));

document.getElementById("clearBtn").addEventListener("click", () => {
  document.getElementById("searchInput").value = "";
  render();
});

// ── Init ──────────────────────────────────────────────────────────────────────
loadData();
render();
