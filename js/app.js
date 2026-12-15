// ============================================================
// PERÍODO DO FORMULÁRIO — 13h de 10/12/2026 às 15h de 14/12/2026 (horário de Brasília, UTC-3)
// ============================================================
var FORM_INICIO = Date.UTC(2026, 11, 10, 16, 0, 0); // 10/12/2026 13:00 BRT
var FORM_FIM    = Date.UTC(2026, 11, 14, 18, 0, 0); // 14/12/2026 15:00 BRT
// A hora vem do servidor do site (cabeçalho HTTP "Date"), não do relógio do computador.
var horaServidorDiff = null; // diferença (ms) entre a hora do servidor e o relógio local
function sincronizarHoraServidor() {
  var t0 = Date.now();
  return fetch(location.href.split('#')[0], { method: 'HEAD', cache: 'no-store' })
    .then(function (r) {
      var d = Date.parse(r.headers.get('Date'));
      if (!isNaN(d)) {
        var t1 = Date.now();
        horaServidorDiff = d - (t0 + t1) / 2;
      }
    })
    .catch(function () {});
}
function agoraServidor() {
  return horaServidorDiff === null ? null : Date.now() + horaServidorDiff;
}
function formularioAberto() {
  var agora = agoraServidor();
  if (agora === null) return false; // sem hora confiável, mantém fechado
  return agora >= FORM_INICIO && agora < FORM_FIM;
}
function atualizarPeriodoFormulario() {
  var aberto = formularioAberto();
  document.getElementById('formAberto').style.display = aberto ? '' : 'none';
  document.getElementById('formFechado').style.display = aberto ? 'none' : '';
}
atualizarPeriodoFormulario();
sincronizarHoraServidor().then(atualizarPeriodoFormulario);
setInterval(atualizarPeriodoFormulario, 30000);
setInterval(function () { sincronizarHoraServidor().then(atualizarPeriodoFormulario); }, 5 * 60000);

// ============================================================

// Preencher selects ao carregar
(function init() {
  var selDisc = document.getElementById("fDisciplina");
  var discs = {};
  ESCOLAS.forEach(function(e) {
    e.vagas.forEach(function(v) { discs[v.disciplina] = true; });
  });
  Object.keys(discs).sort().forEach(function(d) {
    var opt = document.createElement("option");
    opt.value = d; opt.textContent = d;
    selDisc.appendChild(opt);
  });

  var selEsc = document.getElementById("fEscola");
  ESCOLAS_LOTACAO.forEach(function(e) {
    var opt = document.createElement("option");
    opt.value = e; opt.textContent = e;
    selEsc.appendChild(opt);
  });
})();

document.getElementById("fSituacao").addEventListener("change", function() {
  var div = document.getElementById("divChDesejada");
  div.style.display = this.value === "ampliar" ? "block" : "none";
  if (this.value !== "ampliar") document.getElementById("fChDesejada").value = "";
});

document.querySelectorAll(".form-input").forEach(function(el) {
  el.addEventListener("input", function() { this.classList.remove("campo-erro"); });
  el.addEventListener("change", function() { this.classList.remove("campo-erro"); });
});

function consultarVagas() {
  if (!formularioAberto()) { atualizarPeriodoFormulario(); alert('O Formulário de Intenção de Vagas está disponível apenas das 13h do dia 10/12 às 13h do dia 14/12.'); return; }
  var nome = document.getElementById("fNome").value.trim();
  var cpf = document.getElementById("fCpf").value.trim();
  var matricula = document.getElementById("fMatricula").value.trim();
  var situacao = document.getElementById("fSituacao").value;
  var jornada = document.getElementById("fJornada").value;
  var aulasAtuais = parseInt(document.getElementById("fAulasAtuais").value) || 0;
  var aulasManha = document.getElementById("fAulasManha").value;
  var aulasTarde = document.getElementById("fAulasTarde").value;
  var aulasNoite = document.getElementById("fAulasNoite").value;
  var disciplina = document.getElementById("fDisciplina").value;
  var escola = document.getElementById("fEscola").value;
  var chDesejada = document.getElementById("fChDesejada").value;
  var tempoRede = document.getElementById("fTempoRede").value;
  var telefone = document.getElementById("fTelefone").value.trim();
  var email = document.getElementById("fEmail").value.trim();

  var res = document.getElementById("resultado");
  var erro = document.getElementById("msgErro");
  var erroTxt = document.getElementById("msgErroTexto");
  var eleg = document.getElementById("msgElegivel");
  var elegTxt = document.getElementById("msgElegivelTexto");
  var listaDiv = document.getElementById("listaVagas");
  var semVagas = document.getElementById("semVagas");

  res.style.display = "none";
  erro.style.display = "none";
  eleg.style.display = "none";
  semVagas.style.display = "none";
  listaDiv.innerHTML = "";

  // Limpar bordas vermelhas anteriores
  document.querySelectorAll(".campo-erro").forEach(function(el) { el.classList.remove("campo-erro"); });

  // Validar campos obrigatórios
  var campos = [
    {id: "fNome", val: nome}, {id: "fCpf", val: cpf}, {id: "fMatricula", val: matricula},
    {id: "fSituacao", val: situacao}, {id: "fJornada", val: jornada},
    {id: "fAulasAtuais", val: document.getElementById("fAulasAtuais").value},
    {id: "fAulasManha", val: aulasManha}, {id: "fAulasTarde", val: aulasTarde}, {id: "fAulasNoite", val: aulasNoite},
    {id: "fDisciplina", val: disciplina}, {id: "fEscola", val: escola},
    {id: "fTempoRede", val: tempoRede}, {id: "fTelefone", val: telefone}, {id: "fEmail", val: email}
  ];
  if (situacao === "ampliar") campos.push({id: "fChDesejada", val: chDesejada});

  var faltando = [];
  campos.forEach(function(c) {
    if (c.val === "" || c.val === null || c.val === undefined) {
      document.getElementById(c.id).classList.add("campo-erro");
      faltando.push(c.id);
    }
  });
  if (faltando.length > 0) {
    res.style.display = "block";
    erro.style.display = "flex";
    erroTxt.innerHTML = "<strong>Preencha todos os campos obrigatórios</strong> (destacados em vermelho).";
    document.getElementById(faltando[0]).focus();
    return;
  }

  // Validar CPF (apenas números, 11 dígitos)
  if (!/^\d{11}$/.test(cpf)) {
    res.style.display = "block";
    erro.style.display = "flex";
    document.getElementById("fCpf").classList.add("campo-erro");
    erroTxt.innerHTML = "<strong>CPF inválido.</strong> Informe apenas números (11 dígitos).";
    document.getElementById("fCpf").focus();
    return;
  }

  // Validar matrícula (apenas números, 5 a 10 dígitos)
  if (!/^\d{5,10}$/.test(matricula)) {
    res.style.display = "block";
    erro.style.display = "flex";
    document.getElementById("fMatricula").classList.add("campo-erro");
    erroTxt.innerHTML = "<strong>Matrícula inválida.</strong> Informe apenas números (5 a 10 dígitos).";
    document.getElementById("fMatricula").focus();
    return;
  }

  // Validar CH desejada para Ampliar
  if (situacao === "ampliar" && parseInt(chDesejada) <= parseInt(jornada)) {
    res.style.display = "block";
    erro.style.display = "flex";
    document.getElementById("fChDesejada").classList.add("campo-erro");
    erroTxt.innerHTML = "<strong>A carga horária desejada deve ser maior</strong> que a carga horária atual (" + jornada + "h).";
    document.getElementById("fChDesejada").focus();
    return;
  }

  res.style.display = "block";

  var lim = LIMITES[jornada];

  // Buscar vagas na disciplina (todas as escolas, incluindo a de lotação)
  var vagasEncontradas = [];
  ESCOLAS.forEach(function(esc) {
    var vagasEsc = esc.vagas.filter(function(v) {
      return v.disciplina === disciplina;
    });
    if (vagasEsc.length > 0) {
      vagasEncontradas.push({ escola: esc, vagas: vagasEsc });
    }
  });

  eleg.style.display = "block";
  var objLabel = {completar: "Completar carga horária", ampliar: "Ampliar carga horária", complementar: "Aulas complementares"};
  elegTxt.innerHTML = "<strong>" + nome + "</strong> — " + (objLabel[situacao] || situacao) + ". Disciplina: <strong>" + disciplina + "</strong>.";

  if (vagasEncontradas.length === 0) {
    semVagas.style.display = "flex";
    return;
  }

  vagasEncontradas.forEach(function(item, idx) {
    var card = document.createElement("div");
    card.className = "card";
    var totalAulas = item.vagas.reduce(function(s, v) { return s + v.aulas; }, 0);
    var html = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.75rem;">';
    html += '<span class="tag tag-green">' + item.vagas.length + ' vaga(s) — ' + totalAulas + ' aulas</span>';
    html += '<span style="font-size:0.75rem;color:var(--slate-400);">SISGESC ' + item.escola.codigo + '</span>';
    html += '</div>';
    html += '<h4>' + item.escola.nome + '</h4>';
    html += '<p style="font-size:0.82rem;color:var(--slate-500);margin-bottom:0.75rem;">' + item.escola.municipio + '</p>';
    html += '<div class="table-wrapper"><table><thead><tr><th style="width:2.5rem;text-align:center;"></th><th>Vaga</th><th>Disciplina</th><th>Aulas</th><th>Prioridade</th><th>Observação</th></tr></thead><tbody>';
    item.vagas.forEach(function(v, vi) {
      html += '<tr><td style="text-align:center;"><input type="checkbox" class="vaga-check" data-cod="' + v.cod + '" data-escola="' + item.escola.nome.replace(/"/g, '&quot;') + '" data-disciplina="' + v.disciplina.replace(/"/g, '&quot;') + '" data-aulas="' + v.aulas + '" data-obs="' + v.obs.replace(/"/g, '&quot;') + '" style="width:1rem;height:1rem;accent-color:var(--green-600);cursor:pointer;"></td>';
      html += '<td><strong>' + v.cod + '</strong></td><td style="font-size:0.78rem;">' + v.disciplina + '</td><td><strong>' + v.aulas + ' h/a</strong></td>';
      html += '<td style="text-align:center;"><select class="vaga-prioridade form-input" data-cod="' + v.cod + '" style="width:auto;min-width:3.5rem;padding:0.3rem 0.4rem;font-size:0.8rem;"><option value="">—</option><option value="1">1ª</option><option value="2">2ª</option><option value="3">3ª</option><option value="4">4ª</option></select></td>';
      html += '<td style="font-size:0.78rem;">' + v.obs + '</td></tr>';
    });
    html += '</tbody></table></div>';
    card.innerHTML = html;
    listaDiv.appendChild(card);
  });

  // Contador de horas selecionadas
  var contadorDiv = document.createElement("div");
  contadorDiv.id = "contadorHoras";
  contadorDiv.style.cssText = "margin-top:1rem;padding:0.75rem 1rem;background:var(--green-50);border:1px solid var(--green-100);border-radius:0.5rem;font-size:0.9rem;color:var(--green-800);text-align:center;";
  contadorDiv.innerHTML = 'Aulas selecionadas: <strong>0 h/a</strong>';
  listaDiv.appendChild(contadorDiv);

  // Controlar seleção de checkboxes pelo limite
  function atualizarSelecao() {
    var checks = document.querySelectorAll(".vaga-check");
    var totalSel = 0;
    checks.forEach(function(c) {
      if (c.checked) totalSel += parseInt(c.dataset.aulas);
    });
    var contador = document.getElementById("contadorHoras");
    contador.innerHTML = 'Aulas selecionadas: <strong>' + totalSel + ' h/a</strong>';
  }

  document.querySelectorAll(".vaga-check").forEach(function(c) {
    c.addEventListener("change", atualizarSelecao);
  });

  // Botão de envio
  var btnEnvio = document.getElementById("btnEnviar");
  if (btnEnvio) btnEnvio.remove();
  var divBtn = document.createElement("div");
  divBtn.id = "btnEnviar";
  divBtn.style.cssText = "margin-top:1.5rem;text-align:center;";
  divBtn.innerHTML = '<button onclick="enviarSolicitacao()" class="btn btn-red" style="width:100%;justify-content:center;padding:1rem;font-size:1rem;">&#128232; Enviar Solicitação</button>' +
    '<p style="font-size:0.78rem;color:var(--slate-400);margin-top:0.5rem;">Marque as vagas desejadas acima e clique para enviar sua solicitação ao setor DH.</p>';
  listaDiv.parentNode.appendChild(divBtn);
}

// ============================================================
// URL DO GOOGLE APPS SCRIPT — cole aqui após implantar
// ============================================================
var GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxo5O9nGhK6M5x91isrzkTfzZ8kQaZfV6safV4QveLkBuTcqEbTUfwCmtB_RwhMS7hyuw/exec";

function enviarSolicitacao() {
  if (!formularioAberto()) { atualizarPeriodoFormulario(); alert('O Formulário de Intenção de Vagas está disponível apenas das 13h do dia 10/12 às 13h do dia 14/12.'); return; }
  // Honeypot: se preenchido, é bot
  if (document.getElementById("fWebsite").value) return;

  var checks = document.querySelectorAll(".vaga-check:checked");
  if (checks.length === 0) {
    alert("Selecione ao menos uma vaga para enviar a solicitação.");
    return;
  }

  // Validar prioridade das vagas selecionadas
  var semPrioridade = false;
  checks.forEach(function(c) {
    var prio = document.querySelector('.vaga-prioridade[data-cod="' + c.dataset.cod + '"]');
    if (!prio || !prio.value) {
      semPrioridade = true;
      if (prio) prio.classList.add("campo-erro");
    }
  });
  if (semPrioridade) {
    alert("Selecione a prioridade para todas as vagas marcadas.");
    return;
  }

  // Validar matrícula (somente números, 5 a 10 dígitos)
  var matricula = document.getElementById("fMatricula").value.trim();
  if (!/^\d{5,10}$/.test(matricula)) {
    alert("Matrícula inválida. Informe apenas números (5 a 10 dígitos).");
    document.getElementById("fMatricula").focus();
    return;
  }

  var vagas = [];
  checks.forEach(function(c) {
    var prioridadeSelect = document.querySelector('.vaga-prioridade[data-cod="' + c.dataset.cod + '"]');
    vagas.push({
      codigoVaga: c.dataset.cod,
      escolaVaga: c.dataset.escola,
      disciplinaVaga: c.dataset.disciplina,
      aulasVaga: c.dataset.aulas,
      obsVaga: c.dataset.obs,
      prioridade: prioridadeSelect ? prioridadeSelect.value : ""
    });
  });

  if (!GOOGLE_SCRIPT_URL) {
    alert("Sistema de envio ainda não configurado. Entre em contato com o setor DH pelo telefone +55 47 3647-0011.");
    return;
  }

  var dados = {
    nome: document.getElementById("fNome").value.trim(),
    cpf: document.getElementById("fCpf").value.trim(),
    matricula: document.getElementById("fMatricula").value.trim(),
    situacao: document.getElementById("fSituacao").value,
    jornada: document.getElementById("fJornada").value,
    chDesejada: document.getElementById("fChDesejada").value || "",
    aulasAtuais: document.getElementById("fAulasAtuais").value,
    aulasManha: document.getElementById("fAulasManha").value,
    aulasTarde: document.getElementById("fAulasTarde").value,
    aulasNoite: document.getElementById("fAulasNoite").value,
    disciplina: document.getElementById("fDisciplina").value,
    escola: document.getElementById("fEscola").value,
    tempoRede: document.getElementById("fTempoRede").value,
    telefone: document.getElementById("fTelefone").value.trim(),
    email: document.getElementById("fEmail").value.trim(),
    vagas: vagas
  };

  var btn = document.querySelector("#btnEnviar button");
  btn.disabled = true;
  btn.textContent = "Enviando...";

  fetch(GOOGLE_SCRIPT_URL, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain;charset=UTF-8" },
    body: JSON.stringify(dados)
  })
  .then(function() {
    btn.style.background = "var(--green-600)";
    btn.innerHTML = "&#9989; Solicitação enviada com sucesso!";
    btn.disabled = true;
    var msgSucesso = document.createElement("div");
    msgSucesso.style.cssText = "margin-top:0.75rem;padding:1rem;background:var(--green-50);border:1px solid var(--green-100);border-radius:0.5rem;color:var(--green-800);font-size:0.9rem;text-align:center;";
    msgSucesso.innerHTML = "<strong>Sua intenção foi registrada, aguarde o resultado da escolha.</strong><br>Em caso de dúvida, ligue para <strong>(47) 3647-0034</strong>.<br><br><span style='font-size:0.85rem;'>&#128071; Imprima ou salve o comprovante abaixo para seus registros.</span>";
    btn.parentNode.appendChild(msgSucesso);
    exibirComprovante(dados);
  })
  .catch(function() {
    btn.disabled = false;
    btn.innerHTML = "❌ Erro de conexão. Tente novamente.";
  });
}

function exibirComprovante(dados) {
  var now = new Date();
  var proto = now.getFullYear().toString() +
    String(now.getMonth() + 1).padStart(2, "0") +
    String(now.getDate()).padStart(2, "0") +
    String(now.getHours()).padStart(2, "0") +
    String(now.getMinutes()).padStart(2, "0") +
    String(now.getSeconds()).padStart(2, "0") +
    "-" + dados.matricula;

  var dataHora = String(now.getDate()).padStart(2, "0") + "/" +
    String(now.getMonth() + 1).padStart(2, "0") + "/" +
    now.getFullYear() + " às " +
    String(now.getHours()).padStart(2, "0") + ":" +
    String(now.getMinutes()).padStart(2, "0");

  var objLabel = {completar: "Completar carga horária", ampliar: "Ampliar carga horária", complementar: "Aulas complementares"};

  var vagasHtml = "";
  dados.vagas.forEach(function(v, i) {
    vagasHtml += '<tr><td style="padding:0.5rem 0.75rem;border-bottom:1px solid #e2e8f0;font-size:0.82rem;">' + (i + 1) + '</td>' +
      '<td style="padding:0.5rem 0.75rem;border-bottom:1px solid #e2e8f0;font-size:0.82rem;"><strong>' + v.codigoVaga + '</strong></td>' +
      '<td style="padding:0.5rem 0.75rem;border-bottom:1px solid #e2e8f0;font-size:0.82rem;">' + v.escolaVaga + '</td>' +
      '<td style="padding:0.5rem 0.75rem;border-bottom:1px solid #e2e8f0;font-size:0.82rem;">' + v.disciplinaVaga + '</td>' +
      '<td style="padding:0.5rem 0.75rem;border-bottom:1px solid #e2e8f0;font-size:0.82rem;text-align:center;">' + v.aulasVaga + ' h/a</td>' +
      '<td style="padding:0.5rem 0.75rem;border-bottom:1px solid #e2e8f0;font-size:0.82rem;text-align:center;">' + v.prioridade + 'ª</td></tr>';
  });

  var html = '<div id="comprovante" style="background:#fff;border:2px solid var(--green-600);border-radius:1rem;overflow:hidden;margin-top:1.5rem;">' +

    '<div style="background:var(--green-800);color:#fff;padding:1.25rem 1.5rem;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.75rem;">' +
      '<div>' +
        '<h3 style="font-size:1.1rem;font-weight:800;margin-bottom:0.15rem;">Comprovante de Solicitação</h3>' +
        '<p style="font-size:0.8rem;opacity:0.85;">Escolha de Aulas em Outra Escola — Ano Letivo 2027</p>' +
      '</div>' +
      '<div style="text-align:right;">' +
        '<div style="font-size:0.7rem;opacity:0.7;text-transform:uppercase;letter-spacing:0.05em;">Protocolo</div>' +
        '<div style="font-size:1rem;font-weight:800;font-family:monospace;letter-spacing:0.05em;">' + proto + '</div>' +
      '</div>' +
    '</div>' +

    '<div style="padding:1.5rem;">' +

      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:0.75rem 1.5rem;margin-bottom:1.25rem;">' +
        '<div><span style="font-size:0.72rem;text-transform:uppercase;letter-spacing:0.05em;color:#64748b;">Nome</span><br><strong style="font-size:0.9rem;">' + dados.nome + '</strong></div>' +
        '<div><span style="font-size:0.72rem;text-transform:uppercase;letter-spacing:0.05em;color:#64748b;">CPF</span><br><strong style="font-size:0.9rem;">' + dados.cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4") + '</strong></div>' +
        '<div><span style="font-size:0.72rem;text-transform:uppercase;letter-spacing:0.05em;color:#64748b;">Matrícula</span><br><strong style="font-size:0.9rem;">' + dados.matricula + '</strong></div>' +
        '<div><span style="font-size:0.72rem;text-transform:uppercase;letter-spacing:0.05em;color:#64748b;">Escola de Lotação</span><br><strong style="font-size:0.9rem;">' + dados.escola + '</strong></div>' +
        '<div><span style="font-size:0.72rem;text-transform:uppercase;letter-spacing:0.05em;color:#64748b;">Disciplina</span><br><strong style="font-size:0.9rem;">' + dados.disciplina + '</strong></div>' +
        '<div><span style="font-size:0.72rem;text-transform:uppercase;letter-spacing:0.05em;color:#64748b;">Situação</span><br><strong style="font-size:0.9rem;">' + (objLabel[dados.situacao] || dados.situacao) + '</strong></div>' +
        '<div><span style="font-size:0.72rem;text-transform:uppercase;letter-spacing:0.05em;color:#64748b;">Carga Horária Atual</span><br><strong style="font-size:0.9rem;">' + dados.jornada + 'h (' + dados.aulasAtuais + ' aulas na lotação)</strong></div>' +
        '<div><span style="font-size:0.72rem;text-transform:uppercase;letter-spacing:0.05em;color:#64748b;">Tempo de Serviço</span><br><strong style="font-size:0.9rem;">' + dados.tempoRede + ' ano(s)</strong></div>' +
      '</div>' +

      '<hr style="border:none;height:1px;background:#e2e8f0;margin-bottom:1.25rem;">' +

      '<h4 style="font-size:0.9rem;font-weight:800;color:#1e293b;margin-bottom:0.75rem;">Vagas Solicitadas</h4>' +
      '<div style="overflow-x:auto;border:1px solid #e2e8f0;border-radius:0.5rem;">' +
        '<table style="width:100%;border-collapse:collapse;">' +
          '<thead><tr style="background:#f1f5f9;">' +
            '<th style="padding:0.5rem 0.75rem;text-align:left;font-size:0.72rem;text-transform:uppercase;letter-spacing:0.05em;color:#64748b;">#</th>' +
            '<th style="padding:0.5rem 0.75rem;text-align:left;font-size:0.72rem;text-transform:uppercase;letter-spacing:0.05em;color:#64748b;">Vaga</th>' +
            '<th style="padding:0.5rem 0.75rem;text-align:left;font-size:0.72rem;text-transform:uppercase;letter-spacing:0.05em;color:#64748b;">Escola</th>' +
            '<th style="padding:0.5rem 0.75rem;text-align:left;font-size:0.72rem;text-transform:uppercase;letter-spacing:0.05em;color:#64748b;">Disciplina</th>' +
            '<th style="padding:0.5rem 0.75rem;text-align:center;font-size:0.72rem;text-transform:uppercase;letter-spacing:0.05em;color:#64748b;">Aulas</th>' +
            '<th style="padding:0.5rem 0.75rem;text-align:center;font-size:0.72rem;text-transform:uppercase;letter-spacing:0.05em;color:#64748b;">Prioridade</th>' +
          '</tr></thead>' +
          '<tbody>' + vagasHtml + '</tbody>' +
        '</table>' +
      '</div>' +

      '<div style="margin-top:1.25rem;padding:0.75rem 1rem;background:#ecfdf5;border:1px solid #d1fae5;border-radius:0.5rem;display:flex;align-items:flex-start;gap:0.5rem;">' +
        '<span style="font-size:1.1rem;">&#9989;</span>' +
        '<div style="font-size:0.85rem;color:#065f46;">' +
          '<strong>Solicitação registrada em ' + dataHora + '.</strong><br>' +
          'Guarde este comprovante. O resultado será comunicado pelo telefone ou e-mail informado.' +
        '</div>' +
      '</div>' +

      '<div style="margin-top:1.25rem;display:flex;gap:0.75rem;flex-wrap:wrap;justify-content:center;" class="comprovante-acoes">' +
        '<button onclick="imprimirComprovante()" class="btn btn-green" style="font-size:0.85rem;padding:0.6rem 1.25rem;">&#128424; Imprimir Comprovante</button>' +
        '<button onclick="salvarComprovantePDF()" class="btn btn-outline" style="font-size:0.85rem;padding:0.6rem 1.25rem;">&#128190; Salvar como PDF</button>' +
      '</div>' +

      '<p style="text-align:center;font-size:0.75rem;color:#94a3b8;margin-top:1rem;">CRE Mafra — Coordenadoria Regional de Educação de Mafra | SED/SC</p>' +

    '</div>' +
  '</div>';

  var btnDiv = document.getElementById("btnEnviar");
  btnDiv.innerHTML = html;
  btnDiv.scrollIntoView({ behavior: "smooth", block: "start" });
}

function imprimirComprovante() {
  var comprovante = document.getElementById("comprovante");
  var janela = window.open("", "_blank", "width=800,height=600");
  janela.document.write('<!DOCTYPE html><html><head><title>Comprovante — CRE Mafra</title>');
  janela.document.write('<style>body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif;margin:1rem;color:#1e293b;} table{border-collapse:collapse;width:100%;} .comprovante-acoes{display:none !important;} @media print{.comprovante-acoes{display:none !important;}}</style>');
  janela.document.write('</head><body>');
  janela.document.write(comprovante.outerHTML);
  janela.document.write('</body></html>');
  janela.document.close();
  janela.focus();
  setTimeout(function() { janela.print(); }, 400);
}

function salvarComprovantePDF() {
  var comprovante = document.getElementById("comprovante");
  var janela = window.open("", "_blank", "width=800,height=600");
  janela.document.write('<!DOCTYPE html><html><head><title>Comprovante — CRE Mafra</title>');
  janela.document.write('<style>body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif;margin:1rem;color:#1e293b;} table{border-collapse:collapse;width:100%;} .comprovante-acoes{display:none !important;} @media print{.comprovante-acoes{display:none !important;}}</style>');
  janela.document.write('</head><body>');
  janela.document.write(comprovante.outerHTML);
  janela.document.write('<p style="text-align:center;margin-top:1rem;font-size:0.85rem;color:#64748b;">Para salvar como PDF, selecione <strong>"Salvar como PDF"</strong> na opção de impressora.</p>');
  janela.document.write('</body></html>');
  janela.document.close();
  janela.focus();
  setTimeout(function() { janela.print(); }, 400);
}
