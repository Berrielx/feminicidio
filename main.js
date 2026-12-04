'use strict';
const select=document.getElementById('select-estado'); const nomes={MG:'Minas Gerais',SP:'São Paulo',RJ:'Rio de Janeiro'};select?.addEventListener('change',()=>{const nome=nomes[select.value];document.getElementById('regiao-output-box').classList.toggle('hidden',!nome);document.getElementById('uf-titulo').textContent=nome||'';document.getElementById('uf-texto').textContent=nome?'Ligue 180 para localizar a rede de atendimento e a delegacia especializada mais próxima. Em emergência, ligue 190. Endereços locais ainda não foram verificados.':'';});
    });
const ESTADOS = { MG: "Minas Gerais", SP: "São Paulo", RJ: "Rio de Janeiro", ES: "Espírito Santo" };

// Formato: DELEGACIAS[UF][Cidade] = { nome, end, tel }
const DELEGACIAS = {
  ES: {
    "Vitória":  { nome: "DEAM Vitória", end: "Rua Cândido Portinari, s/nº – Santa Luíza", tel: "(27) 3137-9115" },
    "Vila Velha": { nome: "DEAM Vila Velha", end: "Rua Luciano das Neves, 430 – Prainha", tel: "(27) 3388-2481" },
    "Cariacica": { nome: "DEAM Cariacica", end: "BR 262, Km 03 – Vera Cruz", tel: "(27) 3136-3118" },
    "Serra": { nome: "DEAM Serra", end: "Rua Sebastião Miranda, 49 – Boa Vista II", tel: "(27) 3255-1171 / 3255-3095" },
    "Colatina": { nome: "DEAM Colatina", end: "Rua Benjamin Constant, 110 – Marista", tel: "(27) 3177-7121" },
    "Guarapari": { nome: "DEAM Guarapari", end: "Rua Santo Antônio, 313 – Muquiçaba", tel: "(27) 3262-7022" },
    "Aracruz": { nome: "DEAM Aracruz", end: "Rua Padre Luiz Parenze, 1.333 – Centro", tel: "(27) 3256-8186" },
    "Cachoeiro de Itapemirim": { nome: "DEAM Cachoeiro de Itapemirim", end: "Rua Coelho Melo, 01 – Ibitiquara", tel: "(28) 3155-5080" },
    "São Mateus": { nome: "DEAM São Mateus", end: "Rua Eurico Sales, 1.221 – Boa Vista", tel: "(27) 3767-8135" },
    "Linhares": { nome: "DEAM Linhares", end: "", tel: "(27) 3752-6108" }
  },
  MG: { /* seus dados atuais */ },
  SP: { /* seus dados atuais */ },
  RJ: { /* seus dados atuais */ }
};

const $ = (id) => document.getElementById(id);
const norm = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const mapaUrl = (cidade, uf) =>
  "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(`Delegacia da Mulher ${cidade} ${uf}`);

function cardDelegacia(cidade, d, uf) {
  return `<div class="card">
    <strong>${esc(d.nome)}</strong> <small>(${esc(cidade)}/${uf})</small>
    ${d.end ? `<p>${esc(d.end)}</p>` : ""}
    ${d.tel ? `<p>Tel.: <a href="tel:${d.tel.replace(/\D/g, "")}">${esc(d.tel)}</a></p>` : ""}
    <a href="${mapaUrl(cidade, uf)}" target="_blank" rel="noopener noreferrer">Abrir no mapa</a>
  </div>`;
}

function mostrarEstado(uf) {
  const cidades = DELEGACIAS[uf] || {};
  $("cidades-lista").innerHTML = Object.keys(cidades).map((c) => `<option value="${esc(c)}">`).join("");
  $("canais-resultado").innerHTML = Object.entries(cidades)
    .map(([c, d]) => cardDelegacia(c, d, uf)).join("");
}


 (() => {
  const ESTADOS = { MG: "Minas Gerais", SP: "São Paulo", RJ: "Rio de Janeiro", ES: "Espírito Santo" };

  // O PRIMEIRO item de cada lista é a delegacia principal (aparece automaticamente)
  const DELEGACIAS = {
    ES: [
      { nome: "DEAM Vitória", cidade: "Vitória", end: "Rua Cândido Portinari, s/nº – Santa Luíza", tel: "(27) 3137-9115" },
      { nome: "Plantão Especializado da Mulher (24h – Grande Vitória)", cidade: "Vitória", end: "Rua Hermes Curry Carneiro, 350 – Ilha de Santa Maria", tel: "(27) 3323-4045" },
      { nome: "DEAM Vila Velha", cidade: "Vila Velha", end: "Rua Luciano das Neves, 430 – Prainha", tel: "(27) 3388-2481" },
      { nome: "DEAM Cariacica", cidade: "Cariacica", end: "BR 262, Km 03 – Vera Cruz", tel: "(27) 3136-3118" },
      { nome: "DEAM Serra", cidade: "Serra", end: "Rua Sebastião Miranda, 49 – Boa Vista II", tel: "(27) 3255-1171 / 3255-3095" },
      { nome: "DEAM Colatina", cidade: "Colatina", end: "Rua Benjamin Constant, 110 – Marista", tel: "(27) 3177-7121" },
      { nome: "DEAM Guarapari", cidade: "Guarapari", end: "Rua Santo Antônio, 313 – Muquiçaba", tel: "(27) 3262-7022" },
      { nome: "DEAM Aracruz", cidade: "Aracruz", end: "Rua Padre Luiz Parenze, 1.333 – Centro", tel: "(27) 3256-8186" },
      { nome: "DEAM Cachoeiro de Itapemirim", cidade: "Cachoeiro de Itapemirim", end: "Rua Coelho Melo, 01 – Ibitiquara", tel: "(28) 3155-5080" },
      { nome: "DEAM São Mateus", cidade: "São Mateus", end: "Rua Eurico Sales, 1.221 – Boa Vista", tel: "(27) 3767-8135" },
      { nome: "DEAM Linhares", cidade: "Linhares", end: "", tel: "(27) 3752-6108" }
    ],
    MG: [
      { nome: "Casa da Mulher Mineira (Delegacia de Mulheres)", cidade: "Belo Horizonte", end: "Av. Augusto de Lima, 1845 – Centro", tel: "(31) 3330-1758" }
      // acrescente aqui os outros dados de MG que você já tinha
    ],
    SP: [
      // cole aqui os seus dados atuais de SP (o primeiro será o principal)
    ],
    RJ: [
      // cole aqui os seus dados atuais de RJ (o primeiro será o principal)
    ]
  };

  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const mapaUrl = (cidade, uf) =>
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(`Delegacia da Mulher ${cidade} ${ESTADOS[uf]}`);

  function card(d, uf, destaque) {
    return `<div class="card${destaque ? " card-principal" : ""}">
      <strong>${esc(d.nome)}</strong> <small>(${esc(d.cidade)}/${uf})</small>
      ${d.end ? `<p>${esc(d.end)}</p>` : ""}
      ${d.tel ? `<p>Tel.: <a href="tel:${d.tel.replace(/[^\d]/g, "")}">${esc(d.tel)}</a></p>` : ""}
      <a href="${mapaUrl(d.cidade, uf)}" target="_blank" rel="noopener noreferrer">Abrir no mapa</a>
    </div>`;
  }

  function mostrarEstado(uf) {
    const out = $("canais-resultado");
    if (!uf) { out.innerHTML = ""; return; }

    const lista = DELEGACIAS[uf] || [];
    if (!lista.length) {
      out.innerHTML = `<div class="card">
        <p><a href="${mapaUrl(ESTADOS[uf], uf)}" target="_blank" rel="noopener noreferrer">Buscar Delegacias da Mulher em ${ESTADOS[uf]} no mapa</a></p>
        <p>Em perigo agora: <a href="tel:190">190</a>. Orientação e denúncia: <a href="tel:180">Ligue 180</a>.</p>
      </div>`;
      return;
    }

    const [principal, ...outras] = lista;
    out.innerHTML =
      card(principal, uf, true) +
      (outras.length
        ? `<details><summary>Outras delegacias em ${ESTADOS[uf]} (${outras.length})</summary>${outras.map((d) => card(d, uf, false)).join("")}</details>`
        : "") +
      `<p>Em perigo agora: <a href="tel:190">190</a>. Orientação e denúncia: <a href="tel:180">Ligue 180</a>.</p>`;
  }

  $("estado-select").addEventListener("change", (e) => mostrarEstado(e.target.value));
})();
  // 3) não achou em lugar nenhum: mapa
  const ufMapa = uf || "";
  out.innerHTML = `<div class="card">
    <p>Não temos o endereço cadastrado para <strong>${esc(texto)}</strong>.</p>
    <p><a href="${mapaUrl(texto, ufMapa)}" target="_blank" rel="noopener noreferrer">Buscar a Delegacia da Mulher mais próxima no mapa</a></p>
    <p>Em perigo agora: <a href="tel:190">190</a>. Orientação e denúncia: <a href="tel:180">Ligue 180</a>.</p>
  </div>`;
}
  }
}

$("estado-select").addEventListener("change", (e) => { $("cidade-input").value = ""; mostrarEstado(e.target.value); });
$("cidade-buscar").addEventListener("click", buscarCidade);
$("cidade-input").addEventListener("keydown", (e) => { if (e.key === "Enter") buscarCidade(); });
});
