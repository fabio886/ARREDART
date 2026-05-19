// ── Dati Applicazioni ───────────────────────────────────────────────────────
const APPLICAZIONI = [
  { id:"a1", nome:"Marco Ferretti",       email:"m.ferretti@email.it",       telefono:"340 1234567", tipo:"preventivo", stato:"nuovo",          data:"2026-05-15", oggetto:"Ristrutturazione soggiorno e cucina",       note:"Ristrutturazione soggiorno e cucina. Superficie circa 45 mq. Budget indicativo 15.000€." },
  { id:"a2", nome:"Giulia Russo",          email:"giulia.russo@gmail.com",     telefono:"345 9876543", tipo:"consulenza", stato:"in_lavorazione", data:"2026-05-12", oggetto:"Arredo camera e studio – stile minimalista",  note:"Cerca consulenza per arredo camera da letto e studio. Stile minimalista." },
  { id:"a3", nome:"Falegnameria Bianchi",  email:"info@falegnameriabianchi.it",telefono:"02 45678900", tipo:"fornitore",  stato:"completato",     data:"2026-05-08", oggetto:"Fornitura legno massello e compensato",      note:"Proposta di fornitura legno massello. Accordo quadro approvato." },
  { id:"a4", nome:"Luca De Martino",       email:"l.demartino@outlook.com",    telefono:"333 2222111", tipo:"lavoro",     stato:"nuovo",          data:"2026-05-14", oggetto:"Candidatura Designer d'Interni",             note:"5 anni di esperienza. Portfolio allegato." },
  { id:"a5", nome:"Silvia Conti",          email:"silvia.conti@libero.it",     telefono:"348 5554443", tipo:"preventivo", stato:"in_lavorazione", data:"2026-05-10", oggetto:"Cucina su misura in noce e acciaio",         note:"Materiali: legno di noce e acciaio. Colori neutri." },
  { id:"a6", nome:"Roberto Marini",        email:"r.marini@business.com",      telefono:"02 98765432", tipo:"consulenza", stato:"completato",     data:"2026-04-28", oggetto:"Ufficio direzionale – 80 mq",               note:"Consulenza completata. Progetto approvato e inviato al cliente." },
  { id:"a7", nome:"Tessuti Moretti Spa",   email:"vendite@tessutimoretti.it",  telefono:"055 1234567", tipo:"fornitore",  stato:"archiviato",     data:"2026-04-15", oggetto:"Fornitura tessuti tappezzeria",              note:"Campionario tessuti. Non selezionato per questa stagione." },
  { id:"a8", nome:"Francesca Neri",        email:"fneri@hotmail.com",          telefono:"366 7778889", tipo:"lavoro",     stato:"in_lavorazione", data:"2026-05-11", oggetto:"Candidatura Artigiana Restauratrice",        note:"Specializzata in mobili antichi." },
  { id:"a9", nome:"Antonio Esposito",      email:"antonio.e@gmail.com",        telefono:"349 1119990", tipo:"preventivo", stato:"completato",     data:"2026-04-30", oggetto:"Ristrutturazione due bagni",                 note:"Preventivo chiuso. Lavori avviati." },
  { id:"a10",nome:"Laura Gatti",           email:"l.gatti@email.it",           telefono:"342 3334445", tipo:"consulenza", stato:"nuovo",          data:"2026-05-17", oggetto:"Allestimento showroom – Milano",             note:"Zona Milano centro. Richiesta consulenza per showroom commerciale." },
];

// ── Dati Espositori collegati ────────────────────────────────────────────────
const ESPOSITORI = [
  { id:"e1",  nome:"Casa & Design Milano",        citta:"Milano",  indirizzo:"Via Tortona 12",          telefono:"02 1234567",  email:"info@casadesignmi.it",     categoria:"mobili",       stato:"attivo",   prodotti:"Divani, tavoli, librerie di design contemporaneo", note:"Partner principale per la zona Nord. Accordo commerciale rinnovato 2026." },
  { id:"e2",  nome:"Luce Totale",                 citta:"Torino",  indirizzo:"Corso Francia 88",        telefono:"011 9876543", email:"contatti@lucetotale.it",    categoria:"illuminazione",stato:"attivo",   prodotti:"Lampade a sospensione, faretti LED, strip led", note:"Specializzato in illuminazione di design e domotica luce." },
  { id:"e3",  nome:"Tessile Arte Roma",            citta:"Roma",    indirizzo:"Via del Corso 210",       telefono:"06 5556677",  email:"info@tessilearte.it",       categoria:"tessili",      stato:"attivo",   prodotti:"Tendaggi, tappeti, rivestimenti su misura", note:"Fornitore storico per tappezzerie. Campionario stagionale disponibile." },
  { id:"e4",  nome:"Cucine Expo Firenze",         citta:"Firenze", indirizzo:"Viale Gramsci 45",        telefono:"055 3334445", email:"vendite@cucineexpofirenze.it",categoria:"cucine",      stato:"attivo",   prodotti:"Cucine su misura in legno, laccate, in acciaio inox", note:"Espositore certificato. Showroom da 600 mq aperto al pubblico." },
  { id:"e5",  nome:"Accessori Home Bologna",      citta:"Bologna", indirizzo:"Via Indipendenza 72",     telefono:"051 7778889", email:"info@accessorihome.it",     categoria:"accessori",    stato:"attivo",   prodotti:"Specchi, oggettistica, complementi d'arredo", note:"Partner per accessori premium. Sconti dedicati per ordini ARREDART." },
  { id:"e6",  nome:"Mobili Classici Napoli",      citta:"Napoli",  indirizzo:"Via Toledo 130",          telefono:"081 2223334", email:"mobiliclassici@gmail.com",  categoria:"mobili",       stato:"sospeso",  prodotti:"Arredi classici, intagliati, stile barocco napoletano", note:"Temporaneamente sospeso causa ristrutturazione showroom. Riapertura prevista ottobre 2026." },
  { id:"e7",  nome:"Illumina Milano",             citta:"Milano",  indirizzo:"Corso Como 5",            telefono:"02 8889990", email:"hello@illumina.it",          categoria:"illuminazione",stato:"attivo",   prodotti:"Design lighting, lampade da tavolo, outdoor lighting", note:"Collaborazione attiva per progetti contract e residenziale." },
  { id:"e8",  nome:"Studio Tessile Firenze",      citta:"Firenze", indirizzo:"Lungarno Corsini 20",     telefono:"055 6667778", email:"studio@tessile-fi.it",      categoria:"tessili",      stato:"inattivo", prodotti:"Stoffe pregiate, broccati, velluti", note:"Non rinnovato. Rapporto commerciale chiuso a gennaio 2026." },
  { id:"e9",  nome:"Cucina Viva Torino",          citta:"Torino",  indirizzo:"Via Garibaldi 34",        telefono:"011 4445556", email:"info@cucinaviva.it",        categoria:"cucine",       stato:"attivo",   prodotti:"Cucine moderne, isole attrezzate, elettrodomestici integrati", note:"Espositore certificato ARREDART dal 2022. Ottimi feedback clienti." },
  { id:"e10", nome:"Roma Arredi",                  citta:"Roma",    indirizzo:"Via Appia Nuova 540",     telefono:"06 9990011",  email:"info@romaarredi.com",       categoria:"mobili",       stato:"attivo",   prodotti:"Arredi moderni e contemporanei, living system", note:"Showroom recentemente rinnovato. Ampia selezione living e notte." },
  { id:"e11", nome:"Design&Light Bologna",        citta:"Bologna", indirizzo:"Via Rizzoli 8",           telefono:"051 1112223", email:"dl@designlight.it",        categoria:"illuminazione",stato:"attivo",   prodotti:"Lampade artigianali, installazioni artistiche, LED smart", note:"Partner per installazioni luminose in ambienti retail e contract." },
  { id:"e12", nome:"Arredo Completo Milano",      citta:"Milano",  indirizzo:"Viale Monza 200",         telefono:"02 6667778",  email:"info@arredocompleto.it",    categoria:"accessori",    stato:"sospeso",  prodotti:"Complementi d'arredo, finiture, maniglieria di design", note:"In attesa di rinnovo accordo commerciale. Da ricontattare entro giugno." },
];

// ── Lookup label ─────────────────────────────────────────────────────────────
const TIPO_LABEL  = { preventivo:"Preventivo", consulenza:"Consulenza", fornitore:"Fornitore", lavoro:"Candidatura Lavoro" };
const STATO_LABEL = { nuovo:"Nuovo", in_lavorazione:"In lavorazione", completato:"Completato", archiviato:"Archiviato" };
const STATO_EXP_LABEL = { attivo:"Attivo", sospeso:"Sospeso", inattivo:"Inattivo" };
const CAT_LABEL   = { mobili:"Mobili", illuminazione:"Illuminazione", tessili:"Tessili", cucine:"Cucine", accessori:"Accessori" };
const APP_ICON    = { preventivo:"📋", consulenza:"💡", fornitore:"🏭", lavoro:"👤" };
const CAT_ICON    = { mobili:"🪑", illuminazione:"💡", tessili:"🧵", cucine:"🍳", accessori:"🖼️" };

let currentSorgente = "tutti";

function formatData(iso) {
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}

// ── Card Applicazione ─────────────────────────────────────────────────────────
function renderCardApp(app) {
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
    <div class="card-icon icon-${app.tipo}">${APP_ICON[app.tipo]}</div>
    <div class="card-body">
      <div class="card-top">
        <span class="card-name">${app.nome}</span>
        <span class="badge badge-${app.stato}">${STATO_LABEL[app.stato]}</span>
        <span class="badge badge-tipo">${TIPO_LABEL[app.tipo]}</span>
      </div>
      <div class="card-meta">${app.oggetto}</div>
    </div>
    <span class="card-date">${formatData(app.data)}</span>
  `;
  card.addEventListener("click", () => openModalApp(app));
  return card;
}

function openModalApp(app) {
  document.getElementById("modalContent").innerHTML = `
    <h2>${app.oggetto}</h2>
    <div class="detail-grid">
      <span class="detail-label">Nome</span>       <span class="detail-value">${app.nome}</span>
      <span class="detail-label">Email</span>      <span class="detail-value"><a href="mailto:${app.email}">${app.email}</a></span>
      <span class="detail-label">Telefono</span>   <span class="detail-value">${app.telefono}</span>
      <span class="detail-label">Tipo</span>       <span class="detail-value">${TIPO_LABEL[app.tipo]}</span>
      <span class="detail-label">Stato</span>      <span class="detail-value"><span class="badge badge-${app.stato}">${STATO_LABEL[app.stato]}</span></span>
      <span class="detail-label">Data</span>       <span class="detail-value">${formatData(app.data)}</span>
      <span class="detail-label">Note</span>       <div class="detail-notes">${app.note}</div>
    </div>
  `;
  document.getElementById("modal").style.display = "flex";
}

// ── Card Espositore ────────────────────────────────────────────────────────────
function renderCardExp(esp) {
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
    <div class="card-icon icon-exp-${esp.categoria}">${CAT_ICON[esp.categoria]}</div>
    <div class="card-body">
      <div class="card-top">
        <span class="card-name">${esp.nome}</span>
        <span class="badge badge-exp-${esp.stato}">${STATO_EXP_LABEL[esp.stato]}</span>
        <span class="badge badge-tipo">${CAT_LABEL[esp.categoria]}</span>
      </div>
      <div class="card-meta">📍 ${esp.citta} · ${esp.indirizzo}</div>
    </div>
  `;
  card.addEventListener("click", () => openModalExp(esp));
  return card;
}

function openModalExp(esp) {
  document.getElementById("modalContent").innerHTML = `
    <h2>${esp.nome}</h2>
    <div class="detail-grid">
      <span class="detail-label">Categoria</span>  <span class="detail-value">${CAT_LABEL[esp.categoria]}</span>
      <span class="detail-label">Stato</span>       <span class="detail-value"><span class="badge badge-exp-${esp.stato}">${STATO_EXP_LABEL[esp.stato]}</span></span>
      <span class="detail-label">Città</span>       <span class="detail-value">${esp.citta}</span>
      <span class="detail-label">Indirizzo</span>   <span class="detail-value">${esp.indirizzo}</span>
      <span class="detail-label">Telefono</span>    <span class="detail-value">${esp.telefono}</span>
      <span class="detail-label">Email</span>       <span class="detail-value"><a href="mailto:${esp.email}">${esp.email}</a></span>
      <span class="detail-label">Prodotti</span>    <span class="detail-value">${esp.prodotti}</span>
      <span class="detail-label">Note</span>        <div class="detail-notes">${esp.note}</div>
    </div>
  `;
  document.getElementById("modal").style.display = "flex";
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}

// ── Filtro & Render ────────────────────────────────────────────────────────────
function getFilteredApp() {
  const query = document.getElementById("searchInput").value.toLowerCase().trim();
  const tipo  = document.getElementById("filterTipo").value;
  const stato = document.getElementById("filterStato").value;
  const sort  = document.getElementById("sortApp").value;

  let r = APPLICAZIONI.filter(a => {
    const q = !query ||
      a.nome.toLowerCase().includes(query) ||
      a.oggetto.toLowerCase().includes(query) ||
      a.email.toLowerCase().includes(query) ||
      TIPO_LABEL[a.tipo].toLowerCase().includes(query) ||
      STATO_LABEL[a.stato].toLowerCase().includes(query) ||
      a.note.toLowerCase().includes(query);
    return q && (!tipo || a.tipo === tipo) && (!stato || a.stato === stato);
  });

  r.sort((a, b) => {
    if (sort === "data_desc") return b.data.localeCompare(a.data);
    if (sort === "data_asc")  return a.data.localeCompare(b.data);
    if (sort === "nome_asc")  return a.nome.localeCompare(b.nome, "it");
    if (sort === "nome_desc") return b.nome.localeCompare(a.nome, "it");
    return 0;
  });
  return r;
}

function getFilteredExp() {
  const query = document.getElementById("searchInput").value.toLowerCase().trim();
  const cat   = document.getElementById("filterCategoria").value;
  const citta = document.getElementById("filterCitta").value;
  const stato = document.getElementById("filterStatoExp").value;
  const sort  = document.getElementById("sortExp").value;

  let r = ESPOSITORI.filter(e => {
    const q = !query ||
      e.nome.toLowerCase().includes(query) ||
      e.citta.toLowerCase().includes(query) ||
      e.indirizzo.toLowerCase().includes(query) ||
      e.prodotti.toLowerCase().includes(query) ||
      CAT_LABEL[e.categoria].toLowerCase().includes(query) ||
      STATO_EXP_LABEL[e.stato].toLowerCase().includes(query) ||
      e.note.toLowerCase().includes(query);
    return q && (!cat || e.categoria === cat) && (!citta || e.citta === citta) && (!stato || e.stato === stato);
  });

  r.sort((a, b) => {
    if (sort === "nome_asc")  return a.nome.localeCompare(b.nome, "it");
    if (sort === "nome_desc") return b.nome.localeCompare(a.nome, "it");
    if (sort === "citta_asc") return a.citta.localeCompare(b.citta, "it");
    return 0;
  });
  return r;
}

function renderGroup(title, items, renderFn, list) {
  if (items.length === 0) return;
  const header = document.createElement("div");
  header.className = "group-header";
  header.textContent = `${title} (${items.length})`;
  list.appendChild(header);
  items.forEach(item => list.appendChild(renderFn(item)));
}

function render() {
  const list  = document.getElementById("resultsList");
  const empty = document.getElementById("emptyState");
  const count = document.getElementById("resultsCount");
  list.innerHTML = "";

  const apps = (currentSorgente !== "espositori") ? getFilteredApp() : [];
  const exps = (currentSorgente !== "applicazioni") ? getFilteredExp() : [];
  const total = apps.length + exps.length;

  if (total === 0) {
    empty.style.display = "block";
    count.textContent = "0 risultati";
    return;
  }

  empty.style.display = "none";
  count.textContent = `${total} risultat${total === 1 ? "o" : "i"}`;

  if (currentSorgente === "tutti") {
    renderGroup("Applicazioni compilate", apps, renderCardApp, list);
    renderGroup("Espositori collegati",   exps, renderCardExp,  list);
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

  const filtersApp = document.getElementById("filtersApp");
  const filtersExp = document.getElementById("filtersExp");

  if (currentSorgente === "applicazioni") {
    filtersApp.style.display = "flex";
    filtersExp.style.display = "none";
  } else if (currentSorgente === "espositori") {
    filtersApp.style.display = "none";
    filtersExp.style.display = "flex";
  } else {
    filtersApp.style.display = "none";
    filtersExp.style.display = "none";
  }

  render();
});

// ── Event listeners ───────────────────────────────────────────────────────────
["searchInput","filterTipo","filterStato","sortApp",
 "filterCategoria","filterCitta","filterStatoExp","sortExp"]
  .forEach(id => document.getElementById(id).addEventListener("input", render));

document.getElementById("clearBtn").addEventListener("click", () => {
  document.getElementById("searchInput").value = "";
  render();
});

document.getElementById("modalClose").addEventListener("click", closeModal);
document.getElementById("modalOverlay").addEventListener("click", closeModal);
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

// Init
render();
