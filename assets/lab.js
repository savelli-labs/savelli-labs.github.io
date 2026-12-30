"use strict";
(() => {
  const fmt = (n) => n.toLocaleString("pt-BR", { maximumFractionDigits: 2 });
  const money = (n) =>
    n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  function bar(label, n, total, unit = "") {
    return `<div class="metric"><span>${label}</span><b>${fmt(n)} ${unit}</b></div><div class="track"><i style="width:${total ? (100 * n) / total : 0}%"></i></div>`;
  }
  function choices(id, items, select) {
    const el = $(id);
    el.innerHTML = items.map((name) => `<button>${name}</button>`).join("");
    function activate(i) {
      Array.from(el.children).forEach((btn, j) =>
        btn.setAttribute("aria-pressed", i === j),
      );
      select(i);
    }
    Array.from(el.children).forEach(
      (btn, i) => (btn.onclick = () => activate(i)),
    );
    activate(0);
  }
  const panel = $("#sandbox");
  const report = (text) => ($("#feedback").textContent = text);
  function operations() {
    const jobs = [
      "Conferir recebimentos",
      "Separar pedidos",
      "Treinamento de segurança",
    ];
    panel.innerHTML =
      `<div id="progress"></div>` +
      jobs
        .map(
          (job, i) =>
            `<div class="item"><label><input type="checkbox" ${i === 0 ? "checked" : ""}> ${job}</label><select aria-label="Responsável por ${job}"><option>Ana</option><option ${i === 1 ? "selected" : ""}>Caio</option></select></div>`,
        )
        .join("");
    function update() {
      const open = $$("#sandbox .item").filter(
        (row) => !row.querySelector("input").checked,
      );
      const ana = open.filter(
        (row) => row.querySelector("select").value === "Ana",
      ).length;
      $("#progress").innerHTML = bar(
        "Atividades concluídas",
        3 - open.length,
        3,
        "de 3",
      );
      report(`Pendências por pessoa · Ana ${ana} · Caio ${open.length - ana}`);
    }
    panel.onchange = update;
    update();
  }
  function flow() {
    panel.innerHTML = `<div class="metric"><strong>Compra #042</strong><b>Materiais</b></div><label>Valor da compra <select><option value="480">R$ 480</option><option value="3200">R$ 3.200</option></select></label><p>Até R$ 1.000, a coordenação decide. Acima disso, a diretoria também precisa aprovar.</p><ol id="log"></ol><div class="choices"><button id="approve">Aprovar</button><button id="deny">Recusar</button></div>`;
    const amount = panel.querySelector("select");
    let step = 0;
    function decide(ok) {
      amount.disabled = true;
      const role = step ? "Diretoria" : "Coordenação";
      $("#log").insertAdjacentHTML(
        "beforeend",
        `<li>${role} · ${ok ? "aprovada" : "recusada"}</li>`,
      );
      if (ok && +amount.value > 1000 && !step) {
        step++;
        report("Encaminhada à diretoria para segunda aprovação.");
        return;
      }
      $("#approve").disabled = $("#deny").disabled = true;
      report(
        ok ? "Pedido liberado para compras." : "Processo encerrado sem compra.",
      );
    }
    $("#approve").onclick = () => decide(true);
    $("#deny").onclick = () => decide(false);
    report("Aguardando decisão da coordenação.");
  }
  function analytics() {
    panel.innerHTML =
      '<div id="period" class="choices"></div><div id="chart"></div>';
    choices("#period", ["Hoje", "7 dias", "30 dias"], (i) => {
      const values = [
        [23, 31, 16],
        [165, 140, 132],
        [720, 689, 672],
      ][i];
      const late = [4, 18, 39][i],
        total = values.reduce((a, b) => a + b);
      $("#chart").innerHTML =
        `<h3>${fmt(total)} entregas</h3>` +
        values
          .map((v, j) =>
            bar(["Norte", "Centro", "Sul"][j], v, Math.max(...values)),
          )
          .join("");
      report(
        `${fmt((100 * (total - late)) / total)}% no prazo · ${late} atrasos · Maior volume na região ${["Norte", "Centro", "Sul"][values.indexOf(Math.max(...values))]}.`,
      );
    });
  }
  function assist() {
    panel.innerHTML = `<p>Simulação local de IA por palavras-chave. Consulte o manual fictício sobre férias, reembolso ou acesso.</p><form><label>Pergunta<input maxlength="120" placeholder="Como pedir reembolso?" required></label><button>Consultar manual</button></form><p id="answer" role="status"></p>`;
    panel.querySelector("form").onsubmit = (e) => {
      e.preventDefault();
      const q = panel.querySelector("input").value;
      const entry = [
        [
          /f[eé]rias|folga/i,
          "Pessoas · § 2",
          "Selecione as datas no portal e solicite aprovação da liderança com 30 dias de antecedência.",
        ],
        [
          /reembolso|despesa/i,
          "Financeiro · § 4",
          "Anexe o comprovante e indique o centro de custo em até cinco dias úteis.",
        ],
        [
          /acesso|senha/i,
          "TI · § 1",
          "Abra um chamado em Acessos e indique o sistema. Nunca compartilhe sua senha.",
        ],
      ].find(([match]) => match.test(q));
      $("#answer").textContent = entry
        ? entry[2]
        : "Não encontrei esse assunto. Consulte a equipe responsável.";
      report(
        entry ? "Fonte fictícia · " + entry[1] : "Sem referência no manual.",
      );
    };
  }
  function connect() {
    const tickets = [
      ["Cobrança duplicada", "Financeiro"],
      ["Falha no acesso", "Suporte"],
      ["Pedido atrasado", "Logística"],
    ];
    panel.innerHTML =
      '<button id="route">Distribuir automaticamente</button>' +
      tickets
        .map(
          ([title], i) =>
            `<div class="item"><div>${title}<small>Na fila</small></div><button disabled>Resolver</button></div>`,
        )
        .join("");
    let left = tickets.length;
    $("#route").onclick = () => {
      $("#route").disabled = true;
      report("3 solicitações encaminhadas por assunto.");
      $$("#sandbox .item").forEach((row, i) => {
        const status = row.querySelector("small"),
          btn = row.querySelector("button");
        status.textContent = tickets[i][1];
        btn.disabled = false;
        btn.onclick = () => {
          btn.disabled = true;
          status.textContent += " · Resolvida";
          report(`Pendentes: ${--left} de 3`);
        };
      });
    };
  }
  const products = [
    [
      "Operations",
      "Equipe e treinamentos",
      "Distribua atividades entre responsáveis e marque conclusões para equilibrar a carga da equipe.",
      operations,
    ],
    [
      "Flow",
      "Aprovações de compras",
      "Teste duas faixas de valor e veja como regras de aprovação evitam encaminhamentos manuais.",
      flow,
    ],
    [
      "Analytics",
      "Entregas por região",
      "Filtre períodos e acompanhe volume e pontualidade para priorizar a revisão de rotas.",
      analytics,
    ],
    [
      "Assist",
      "Assistente corporativo",
      "Experimente como um assistente de IA poderia orientar a equipe com respostas baseadas em políticas internas.",
      assist,
    ],
    [
      "Connect",
      "Central de atendimento",
      "Distribua solicitações por assunto e resolva chamados para acompanhar a fila de atendimento.",
      connect,
    ],
  ];
  choices(
    "#products",
    products.map((p) => p[0]),
    (i) => {
      const [name, title, benefit, start] = products[i];
      $("#product-name").textContent = $("#product-link").dataset.service =
        "Savelli " + name;
      $("#screen").textContent = title;
      $("#benefit").textContent = benefit;
      function reset() {
        panel.onchange = null;
        report("");
        start();
      }
      $("#reset").onclick = reset;
      reset();
    },
  );
  const steps = [
    ["Importar os dados do pedido", 8, 1],
    ["Conferir o orçamento", 6, 2],
    ["Encaminhar ao gestor", 4, 0],
  ];
  $("#switches").innerHTML = steps
    .map(
      ([name], i) =>
        `<label class="item"><input type="checkbox" ${i === 0 ? "checked" : ""}>${name}</label>`,
    )
    .join("");
  function compare() {
    const after = steps.reduce(
      (sum, [, before, auto], i) =>
        sum + ($$("#switches input")[i].checked ? auto : before),
      5,
    );
    $("#comparison").innerHTML =
      bar("Antes", 23, 23, "min") +
      bar("Depois", after, 23, "min") +
      "<strong>" +
      (23 - after) +
      " min recuperados por pedido</strong>";
  }
  $("#switches").onchange = compare;
  compare();
  function calculate() {
    const inputs = $$("#inputs input");
    const [people, hours, cost, days, rate] = inputs.map(
      (el) => el.valueAsNumber,
    );
    $("#percent").textContent = rate + "%";
    const bad = inputs.find((el) => !el.validity.valid);
    if (bad) {
      $("#estimate").textContent =
        bad.labels[0].firstChild.textContent + " · " + bad.validationMessage;
      return;
    }
    const total = people * hours * days;
    const saved = (total * rate) / 100;
    $("#estimate").innerHTML =
      `<h3>${money(saved * cost)} / mês</h3><strong>${money(saved * cost * 12)} / ano</strong>` +
      bar("Recuperadas por mês", saved, total, "h") +
      bar("Manuais restantes por mês", total - saved, total, "h") +
      `<strong>${fmt(saved * 12)} h recuperáveis por ano</strong>`;
  }
  $("#inputs").oninput = calculate;
  calculate();
  const sectors = [
    [
      "Transportadoras",
      "Entregas em risco",
      "Cruze previsões de chegada com janelas de descarga e avise a expedição quando houver risco de atraso.",
      "Entregas no prazo",
      "Analytics",
    ],
    [
      "Logística",
      "Separação de pedidos",
      "Agrupe pedidos por zona de estoque e distribua as filas entre os operadores disponíveis.",
      "Tempo de separação",
      "Operations",
    ],
    [
      "Indústrias",
      "Paradas de linha",
      "Abra uma ordem de manutenção quando um equipamento parar e encaminhe a liberação ao supervisor.",
      "Tempo parado por linha",
      "Flow",
    ],
    [
      "Comércios",
      "Reposição de estoque",
      "Compare vendas com o estoque mínimo e encaminhe sugestões de compra para aprovação.",
      "Itens em risco de ruptura",
      "Flow",
    ],
    [
      "Prestadores de serviços",
      "Prazos de atendimento",
      "Classifique chamados por contrato e alerte a equipe sobre solicitações próximas do vencimento.",
      "Chamados dentro do prazo",
      "Connect",
    ],
  ];
  choices(
    "#sectors",
    sectors.map((s) => s[0]),
    (i) => {
      const [sector, title, desc, kpi, product] = sectors[i];
      $("#sector-detail").innerHTML =
        `<p class="eyebrow dark">${sector}</p><h3>${title}</h3><p>${desc}</p><p><b>Indicador</b> · ${kpi}</p><p>Conceito Savelli ${product}</p>`;
      $("#sector-link").dataset.service = "Savelli " + product;
      $("#sector-link").dataset.context = sector + " · " + title;
    },
  );
  for (const id of ["portfolio", "comparativo", "economia", "segmentos"])
    $("#" + id).hidden = false;
})();

const requestedDemo = new URLSearchParams(location.search).get("demo");
if (requestedDemo) {
  $$("#products button")
    .find((button) => button.textContent === requestedDemo)
    ?.click();
}
