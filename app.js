const APPLICAZIONI = [
  {
    id: 1,
    nome: "Marco Ferretti",
    email: "m.ferretti@email.it",
    telefono: "340 1234567",
    tipo: "preventivo",
    stato: "nuovo",
    data: "2026-05-15",
    note: "Ristrutturazione soggiorno e cucina. Superficie circa 45 mq. Budget indicativo 15.000€.",
    oggetto: "Ristrutturazione soggiorno e cucina"
  },
  {
    id: 2,
    nome: "Giulia Russo",
    email: "giulia.russo@gmail.com",
    telefono: "345 9876543",
    tipo: "consulenza",
    stato: "in_lavorazione",
    data: "2026-05-12",
    note: "Cerca consulenza per arredo camera da letto e studio. Stile minimalista.",
    oggetto: "Arredo camera e studio – stile minimalista"
  },
  {
    id: 3,
    nome: "Falegnameria Bianchi Srl",
    email: "info@falegnameriabianchi.it",
    telefono: "02 45678900",
    tipo: "fornitore",
    stato: "completato",
    data: "2026-05-08",
    note: "Proposta di fornitura legno massello. Listino prezzi allegato. Accordo quadro approvato.",
    oggetto: "Fornitura legno massello e compensato pregiato"
  },
  {
    id: 4,
    nome: "Luca De Martino",
    email: "l.demartino@outlook.com",
    telefono: "333 2222111",
    tipo: "lavoro",
    stato: "nuovo",
    data: "2026-05-14",
    note: "Candidatura per posizione di designer d'interni. 5 anni di esperienza. Portfolio allegato.",
    oggetto: "Candidatura Designer d'Interni"
  },
  {
    id: 5,
    nome: "Silvia Conti",
    email: "silvia.conti@libero.it",
    telefono: "348 5554443",
    tipo: "preventivo",
    stato: "in_lavorazione",
    data: "2026-05-10",
    note: "Preventivo per cucina su misura. Materiali: legno di noce e acciaio. Colori neutri.",
    oggetto: "Cucina su misura in noce e acciaio"
  },
  {
    id: 6,
    nome: "Roberto Marini",
    email: "r.marini@business.com",
    telefono: "02 98765432",
    tipo: "consulenza",
    stato: "completato",
    data: "2026-04-28",
    note: "Consulenza completata per ufficio direzionale. Progetto approvato e inviato al cliente.",
    oggetto: "Ufficio direzionale – 80 mq"
  },
  {
    id: 7,
    nome: "Tessuti Moretti Spa",
    email: "vendite@tessutimoretti.it",
    telefono: "055 1234567",
    tipo: "fornitore",
    stato: "archiviato",
    data: "2026-04-15",
    note: "Campionario tessuti per tappezzerie. Non selezionato per questa stagione.",
    oggetto: "Fornitura tessuti tappezzeria"
  },
  {
    id: 8,
    nome: "Francesca Neri",
    email: "fneri@hotmail.com",
    telefono: "366 7778889",
    tipo: "lavoro",
    stato: "in_lavorazione",
    data: "2026-05-11",
    note: "Candidatura per posizione di artigiano restauratore. Specializzata in mobili antichi.",
    oggetto: "Candidatura Artigiana Restauratrice"
  },
  {
    id: 9,
    nome: "Antonio Esposito",
    email: "antonio.e@gmail.com",
    telefono: "349 1119990",
    tipo: "preventivo",
    stato: "completato",
    data: "2026-04-30",
    note: "Preventivo per bagno principale e secondo bagno. Progetto chiuso e lavori avviati.",
    oggetto: "Ristrutturazione due bagni"
  },
  {
    id: 10,
    nome: "Laura Gatti",
    email: "l.gatti@email.it",
    telefono: "342 3334445",
    tipo: "consulenza",
    stato: "nuovo",
    data: "2026-05-17",
    note: "Richiesta consulenza per allestimento showroom commerciale. Zona Milano centro.",
    oggetto: "Allestimento showroom – Milano"
  },
];

const ICONE = {
  preventivo: "📋",
  consulenza: "💡",
  fornitore:  "🏭",
  lavoro:     "👤",
};

const TIPO_LABEL = {
  preventivo: "Preventivo",
  consulenza: "Consulenza",
  fornitore:  "Fornitore",
  lavoro:     "Candidatura Lavoro",
};

const STATO_LABEL = {
  nuovo:          "Nuovo",
  in_lavorazione: "In lavorazione",
  completato:     "Completato",
  archiviato:     "Archiviato",
};

function formatData(iso) {
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}

function renderCard(app) {
  const card = document.createElement("div");
  card.className = "card";
  card.dataset.id = app.id;

  card.innerHTML = `
    <div class="card-icon icon-${app.tipo}">${ICONE[app.tipo]}</div>
    <div class="card-body">
      <div class="card-top">
        <span class="card-name">${app.nome}</span>
        <span class="badge badge-${app.stato}">${STATO_LABEL[app.stato]}</span>
        <span class="badge" style="background:#f0ede8;color:#666;">${TIPO_LABEL[app.tipo]}</span>
      </div>
      <div class="card-meta">${app.oggetto}</div>
    </div>
    <span class="card-date">${formatData(app.data)}</span>
  `;

  card.addEventListener("click", () => openModal(app));
  return card;
}

function openModal(app) {
  const modal   = document.getElementById("modal");
  const content = document.getElementById("modalContent");

  content.innerHTML = `
    <h2>${app.oggetto}</h2>
    <div class="detail-grid">
      <span class="detail-label">Nome</span>
      <span class="detail-value">${app.nome}</span>

      <span class="detail-label">Email</span>
      <span class="detail-value"><a href="mailto:${app.email}">${app.email}</a></span>

      <span class="detail-label">Telefono</span>
      <span class="detail-value">${app.telefono}</span>

      <span class="detail-label">Tipo</span>
      <span class="detail-value">${TIPO_LABEL[app.tipo]}</span>

      <span class="detail-label">Stato</span>
      <span class="detail-value"><span class="badge badge-${app.stato}">${STATO_LABEL[app.stato]}</span></span>

      <span class="detail-label">Data</span>
      <span class="detail-value">${formatData(app.data)}</span>

      <span class="detail-label">Note</span>
      <div class="detail-notes">${app.note}</div>
    </div>
  `;

  modal.style.display = "flex";
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}

function getFiltered() {
  const query = document.getElementById("searchInput").value.toLowerCase().trim();
  const tipo  = document.getElementById("filterTipo").value;
  const stato = document.getElementById("filterStato").value;
  const sort  = document.getElementById("sortBy").value;

  let results = APPLICAZIONI.filter(app => {
    const matchQuery = !query ||
      app.nome.toLowerCase().includes(query) ||
      app.oggetto.toLowerCase().includes(query) ||
      app.email.toLowerCase().includes(query) ||
      TIPO_LABEL[app.tipo].toLowerCase().includes(query) ||
      STATO_LABEL[app.stato].toLowerCase().includes(query);

    const matchTipo  = !tipo  || app.tipo  === tipo;
    const matchStato = !stato || app.stato === stato;

    return matchQuery && matchTipo && matchStato;
  });

  results.sort((a, b) => {
    if (sort === "data_desc") return b.data.localeCompare(a.data);
    if (sort === "data_asc")  return a.data.localeCompare(b.data);
    if (sort === "nome_asc")  return a.nome.localeCompare(b.nome, "it");
    if (sort === "nome_desc") return b.nome.localeCompare(a.nome, "it");
    return 0;
  });

  return results;
}

function render() {
  const list   = document.getElementById("resultsList");
  const empty  = document.getElementById("emptyState");
  const count  = document.getElementById("resultsCount");
  const results = getFiltered();

  list.innerHTML = "";

  if (results.length === 0) {
    empty.style.display = "block";
    count.textContent = "0 risultati";
  } else {
    empty.style.display = "none";
    count.textContent = `${results.length} risultat${results.length === 1 ? "o" : "i"}`;
    results.forEach(app => list.appendChild(renderCard(app)));
  }
}

// Events
document.getElementById("searchInput").addEventListener("input", render);
document.getElementById("filterTipo").addEventListener("change", render);
document.getElementById("filterStato").addEventListener("change", render);
document.getElementById("sortBy").addEventListener("change", render);

document.getElementById("clearBtn").addEventListener("click", () => {
  document.getElementById("searchInput").value = "";
  render();
});

document.getElementById("modalClose").addEventListener("click", closeModal);
document.getElementById("modalOverlay").addEventListener("click", closeModal);
document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeModal();
});

// Init
render();
