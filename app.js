const EX = window.EXERCICIOS;
const CHAVE = "treino-python-v1";
const TEMPO_LIMITE = 6000;
const VISIVEIS = 3;
const tela = document.getElementById("tela");

let dados = ler();
function ler() {
  try { return Object.assign({ notas: {}, codigo: {} }, JSON.parse(localStorage.getItem(CHAVE))); }
  catch { return { notas: {}, codigo: {} }; }
}
function salvar() {
  try { localStorage.setItem(CHAVE, JSON.stringify(dados)); }
  catch { status("Não consegui salvar o progresso neste navegador."); }
}

// ---------- Python ----------
let worker, pronto, esperando = null, seq = 0, ocupado = false;
function status(t) { document.getElementById("status").textContent = t; }
function iniciarPython() {
  status("Carregando Python…");
  worker = new Worker("worker.js");
  pronto = new Promise((ok, falha) => {
    worker.onmessage = ({ data }) => {
      if (data.tipo === "pronto") { status("Python pronto"); ok(); }
      else if (data.tipo === "falha") { status("Falha ao carregar o Python. Verifique a internet e recarregue."); falha(new Error(data.erro)); }
      else if (esperando && data.n === esperando.n) { esperando.ok(data.resultado); esperando = null; }
    };
    worker.onerror = () => { status("Falha ao carregar o Python. Verifique a internet e recarregue."); falha(new Error("worker")); };
  });
  pronto.catch(() => {});
}
async function chamar(funcao, pedido) {
  await pronto;
  return new Promise((ok) => {
    const n = ++seq;
    const relogio = setTimeout(() => {
      esperando = null;
      worker.terminate();
      iniciarPython();
      ok({ ok: false, saida: "", erro: "Tempo limite excedido (loop infinito?)" });
    }, TEMPO_LIMITE);
    esperando = { n, ok: (r) => { clearTimeout(relogio); ok(r); } };
    worker.postMessage({ n, funcao, pedido });
  });
}

// ---------- utilidades ----------
function el(tag, attrs = {}, ...filhos) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) k.startsWith("on") ? (e[k] = v) : e.setAttribute(k, v);
  e.append(...filhos.filter((f) => f !== null && f !== undefined));
  return e;
}
const fmt = (n) => n.toFixed(1).replace(".", ",");
const ORIGEM = { prof: "★ Professor", leet: "LeetCode", novo: "Extra" };
function cabecalhoGeral() {
  const dez = EX.filter((e) => dados.notas[e.id] === 10).length;
  document.getElementById("geral").textContent = `${dez}/${EX.length} com nota 10`;
}

// ---------- tela inicial ----------
let filtro = { busca: "", nivel: "", origem: "", pendentes: false };
function inicio() {
  const lista = el("div");
  const desenhar = () => {
    lista.replaceChildren();
    const vistos = EX.filter((e) =>
      (!filtro.nivel || e.nivel === filtro.nivel) && (!filtro.origem || e.origem === filtro.origem) &&
      (!filtro.pendentes || dados.notas[e.id] !== 10) &&
      (e.titulo + " " + e.id).toLowerCase().includes(filtro.busca.toLowerCase()));
    for (const mod of [...new Set(vistos.map((e) => e.mod))]) {
      const todos = EX.filter((e) => e.mod === mod);
      const media = todos.reduce((s, e) => s + (dados.notas[e.id] || 0), 0) / todos.length;
      lista.append(el("h2", {}, `${mod} · média ${fmt(media)}`),
        el("div", { class: "barra" }, el("i", { style: `width:${media * 10}%` })),
        el("div", { class: "grade" }, ...vistos.filter((e) => e.mod === mod).map((e) =>
          el("a", { class: "item", href: "#/ex/" + e.id },
            el("b", {}, e.titulo),
            el("span", { class: "etiqueta " + e.nivel }, e.nivel),
            el("span", { class: "etiqueta" }, ORIGEM[e.origem]),
            el("span", { class: "nota" }, e.id in dados.notas ? fmt(dados.notas[e.id]) : "–")))));
    }
    if (!vistos.length) lista.append(el("p", {}, "Nenhum exercício com esses filtros."));
  };
  const escolha = (campo, opcoes) => {
    const s = el("select", { onchange: () => { filtro[campo] = s.value; desenhar(); } },
      ...opcoes.map(([v, t]) => el("option", { value: v }, t)));
    s.value = filtro[campo];
    return s;
  };
  const busca = el("input", { type: "search", placeholder: "Buscar…", oninput: () => { filtro.busca = busca.value; desenhar(); } });
  busca.value = filtro.busca;
  const pend = el("input", { type: "checkbox", onchange: () => { filtro.pendentes = pend.checked; desenhar(); } });
  pend.checked = filtro.pendentes;
  tela.replaceChildren(el("div", { class: "filtros" }, busca,
    escolha("nivel", [["", "Todos os níveis"], ["Fácil", "Fácil"], ["Médio", "Médio"], ["Difícil", "Difícil"]]),
    escolha("origem", [["", "Todas as origens"], ...Object.entries(ORIGEM)]),
    el("label", { class: "botao" }, pend, " Ainda sem 10")), lista);
  desenhar();
}

// ---------- tela do exercício ----------
function criarEditor(caixa, valor, aoMudar, aoTestar) {
  const area = el("textarea", { rows: "18", spellcheck: "false" });
  area.value = valor;
  caixa.append(area);
  if (window.CodeMirror) {
    const cm = CodeMirror.fromTextArea(area, {
      mode: "python", lineNumbers: true, indentUnit: 4,
      extraKeys: { Tab: (c) => c.somethingSelected() ? c.indentSelection("add") : c.replaceSelection("    "), "Shift-Tab": "indentLess", "Ctrl-Enter": aoTestar, "Cmd-Enter": aoTestar },
    });
    cm.on("change", () => aoMudar(cm.getValue()));
    setTimeout(() => cm.refresh());
    return { ler: () => cm.getValue(), por: (v) => cm.setValue(v) };
  }
  area.oninput = () => aoMudar(area.value);
  area.onkeydown = (ev) => {
    if (ev.key === "Tab") { ev.preventDefault(); area.setRangeText("    ", area.selectionStart, area.selectionEnd, "end"); aoMudar(area.value); }
    if (ev.key === "Enter" && (ev.ctrlKey || ev.metaKey)) aoTestar();
  };
  return { ler: () => area.value, por: (v) => { area.value = v; aoMudar(v); } };
}

const bloco = (rotulo, texto) => [el("small", {}, rotulo), el("pre", {}, texto || "(vazio)")];

function exercicio(ex) {
  const i = EX.indexOf(ex);
  const moodle = ex.estilo === "Moodle";
  const melhor = el("p", { class: "placar" });
  const mostrarMelhor = () => melhor.textContent = ex.id in dados.notas ? `Melhor nota: ${fmt(dados.notas[ex.id])}` : "Ainda sem nota";
  mostrarMelhor();

  const enunciado = el("section", { class: "cartao" },
    el("h1", {}, `${ex.titulo}`),
    el("span", { class: "etiqueta " + ex.nivel }, ex.nivel),
    el("span", { class: "etiqueta" }, `${ORIGEM[ex.origem]} · ${moodle ? "Programa" : "Função ou classe"} · ${ex.id}`),
    ...ex.enunciado.split("\n").map((p) => el("p", {}, p)),
    ex.regras.length ? el("div", {}, el("b", {}, "Regras"), el("ul", {}, ...ex.regras.map((r) => el("li", {}, r)))) : null,
    el("b", {}, "Exemplos"),
    ...ex.testes.slice(0, VISIVEIS).flatMap((t) => [el("div", { class: "teste" },
      ...bloco(moodle ? "Entrada" : "Código do teste", moodle ? t.entrada : t.chamada),
      ...bloco("Saída esperada", t.saida.replace(/\n$/, "")))]),
    melhor,
    el("div", { class: "acoes" },
      i > 0 ? el("a", { class: "botao", href: "#/ex/" + EX[i - 1].id }, "← Anterior") : null,
      i < EX.length - 1 ? el("a", { class: "botao", href: "#/ex/" + EX[i + 1].id }, "Próximo →") : null));

  const caixa = el("div", { id: "editor" });
  const minha = el("textarea", { rows: "3", spellcheck: "false" });
  minha.value = moodle ? ex.testes[0].entrada : ex.testes[0].chamada;
  const saida = el("div");
  const botoes = [];
  const travar = (v) => { ocupado = v; botoes.forEach((b) => b.disabled = v); };
  let editor;

  async function executarLivre() {
    if (ocupado) return;
    travar(true); saida.replaceChildren(el("p", {}, "Executando…"));
    try {
      const r = await chamar("rodar", { codigo: editor.ler(), [moodle ? "entrada" : "chamada"]: minha.value });
      saida.replaceChildren(...bloco("Saída", r.saida), ...(r.erro ? bloco("Erro", r.erro) : []));
    } catch { saida.replaceChildren(el("p", {}, "O Python não carregou. Recarregue a página.")); }
    travar(false);
  }

  async function corrigir(todos) {
    if (ocupado) return;
    travar(true);
    const codigo = editor.ler();
    const testes = todos ? ex.testes : ex.testes.slice(0, VISIVEIS);
    const placar = el("p", { class: "placar" }, "Corrigindo…");
    saida.replaceChildren(placar);
    try {
      let certos = 0, estouros = 0;
      for (let k = 0; k < testes.length; k++) {
        const t = testes[k];
        // depois de dois estouros de tempo, não vale a pena esperar o resto
        const r = estouros >= 2 ? { ok: false, saida: "", erro: "Não executado (tempo limite nos anteriores)" }
          : await chamar("corrigir", { codigo, teste: t, opcoes: ex.opcoes });
        if (r.erro && r.erro.startsWith("Tempo limite")) estouros++;
        if (r.ok) certos++;
        const visivel = k < VISIVEIS;
        saida.append(el("div", { class: "teste " + (r.ok ? "ok" : "erro") },
          el("b", {}, `${r.ok ? "✔" : "✘"} Teste ${k + 1}${visivel ? "" : " (oculto)"}`),
          ...(!r.ok && visivel ? [...bloco(moodle ? "Entrada" : "Código do teste", moodle ? t.entrada : t.chamada),
            ...bloco("Esperado", t.saida), ...bloco("Obtido", r.saida)] : []),
          ...(r.erro ? bloco("Erro", r.erro) : [])));
      }
      if (todos) {
        const falhas = await chamar("checar_regras", { codigo, ex });
        let nota = Math.round(certos / testes.length * 100) / 10;
        if (Array.isArray(falhas) && falhas.length) {
          nota = Math.min(nota, 7);
          placar.after(el("p", {}, `Nota limitada a 7,0. Falta cumprir: ${falhas.join("; ")}.`));
        } else if (!Array.isArray(falhas)) throw new Error("regras");
        placar.textContent = `Nota ${fmt(nota)} · ${certos} de ${testes.length} testes`;
        dados.notas[ex.id] = Math.max(nota, dados.notas[ex.id] || 0);
        salvar(); mostrarMelhor(); cabecalhoGeral();
      } else placar.textContent = `${certos} de ${testes.length} exemplos passaram`;
    } catch { placar.textContent = "Não foi possível corrigir. Verifique a internet e recarregue a página."; }
    travar(false);
  }

  const b = (texto, acao, classe) => { const x = el("button", { onclick: acao, class: classe || "" }, texto); botoes.push(x); return x; };
  const direita = el("section", { class: "cartao" }, caixa,
    el("div", { class: "acoes" },
      b("Executar", executarLivre), b("Testar (Ctrl+Enter)", () => corrigir(false)), b("Enviar e dar nota", () => corrigir(true), "primario"),
      el("button", { onclick: () => { if (confirm("Apagar seu código deste exercício?")) editor.por(ex.modelo); } }, "Recomeçar")),
    el("small", {}, moodle ? "Sua entrada (usada pelo botão Executar)" : "Seu código de teste (usado pelo botão Executar)"),
    minha, saida);
  tela.replaceChildren(el("div", { class: "exercicio" }, enunciado, direita));
  editor = criarEditor(caixa, dados.codigo[ex.id] ?? ex.modelo,
    (v) => { dados.codigo[ex.id] = v; salvar(); }, () => corrigir(false));
  if (ocupado) travar(true);
}

// ---------- navegação e progresso ----------
function navegar() {
  const id = location.hash.startsWith("#/ex/") ? decodeURIComponent(location.hash.slice(5)) : null;
  const ex = EX.find((e) => e.id === id);
  ex ? exercicio(ex) : inicio();
  cabecalhoGeral();
  scrollTo(0, 0);
}
document.getElementById("exportar").onclick = () => {
  const a = el("a", { href: URL.createObjectURL(new Blob([JSON.stringify(dados)], { type: "application/json" })), download: "progresso-python.json" });
  a.click();
};
document.getElementById("importar").onchange = async (ev) => {
  try {
    const novo = JSON.parse(await ev.target.files[0].text());
    if (!novo.notas || !novo.codigo) throw new Error();
    dados = novo; salvar(); navegar();
  } catch { alert("Esse arquivo não é um progresso válido."); }
  ev.target.value = "";
};
addEventListener("hashchange", navegar);
iniciarPython();
navegar();
