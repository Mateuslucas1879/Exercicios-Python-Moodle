const EX = window.EXERCICIOS;
const CHAVE = "treino-python-v1";
const TEMPO_LIMITE = 6000;
const VISIVEIS = 3;
const tela = document.getElementById("tela");

let dados = ler();
let linguagemAtual = "python";
function ler() {
  try { return Object.assign({ notas: {}, codigo: {}, linguagem: {} }, JSON.parse(localStorage.getItem(CHAVE))); }
  catch { return { notas: {}, codigo: {} }; }
}
function salvar() {
  try { localStorage.setItem(CHAVE, JSON.stringify(dados)); }
  catch { status("Não consegui salvar o progresso neste navegador."); }
}

// ---------- Python ----------
let worker, pronto, esperando = null, seq = 0, ocupado = false;
let filaPython = Promise.resolve();
function status(t) { document.getElementById("status").textContent = t; }
function iniciarPython() {
  status("Carregando Python e C++…");
  worker = new Worker("worker.js");
  pronto = new Promise((ok, falha) => {
    worker.onmessage = ({ data }) => {
      if (data.tipo === "pronto") { status("Python e C++ prontos"); ok(); }
      else if (data.tipo === "falha") { status("Falha ao carregar os runtimes. Verifique a internet e recarregue."); falha(new Error(data.erro)); }
      else if (esperando && data.n === esperando.n) { esperando.ok(data.resultado); esperando = null; }
    };
    worker.onerror = () => { status("Falha ao carregar o Python. Verifique a internet e recarregue."); falha(new Error("worker")); };
  });
  pronto.catch(() => {});
}
function chamar(funcao, pedido) {
  pedido = { ...pedido, linguagem: linguagemAtual };
  const tarefa = filaPython.then(() => chamarAgora(funcao, pedido));
  filaPython = tarefa.catch(() => {});
  return tarefa;
}
async function chamarAgora(funcao, pedido) {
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
const DICAS_MODULO = {
  "Fundamentos": "Anote como cada variável muda durante o cálculo. Se usar um laço, confirme que a condição termina e que o valor acumulado começa correto.",
  "Funções": "Separe os argumentos, o processamento e o valor retornado. Confira se a chamada de exemplo usa a mesma assinatura.",
  "Strings": "Percorra os caracteres e decida exatamente quais devem ser mantidos, ignorados ou contados. Normalize apenas o que o enunciado pede.",
  "Listas e tuplas": "Defina se o resultado deve preservar a ordem ou as repetições. Acompanhe os índices e teste listas curtas.",
  "Dicionários e sets": "Escolha o que será chave e o que será acumulado. Verifique como tratar valores repetidos e se a ordem original importa.",
  "Matrizes": "Confirme número de linhas e colunas antes de percorrer. Não suponha que a matriz é quadrada se o enunciado não disser isso.",
  "Recursão": "Defina primeiro o caso base; depois, garanta que cada chamada trabalhe com um problema menor e combine o resultado.",
  "Busca e ordenação": "Escolha uma condição que continue verdadeira a cada passo. Confira limites, empates e se é permitido alterar a lista original.",
  "POO": "Liste os dados que cada objeto precisa guardar e o resultado esperado de cada método. Verifique também o estado do objeto após operações inválidas.",
  "Métodos numéricos": "Identifique a fórmula, o intervalo e o número de passos. Confira divisões por zero e quando arredondar os resultados.",
};
const DICAS_TECNICA = {
  for: "Identifique o intervalo ou coleção que deve ser percorrido e atualize o resultado uma vez por elemento.",
  while: "Escreva a condição de parada e atualize em cada volta o estado que permite atingir essa condição.",
  recursao: "Separe o caso base da chamada recursiva e confirme que o argumento fica menor a cada chamada.",
  yield: "Pense em produzir um valor por vez; um gerador pode continuar de onde parou sem montar toda a sequência.",
  try: "Isole a operação que pode falhar e decida qual exceção o enunciado pede para tratar.",
  classe: "Separe o estado inicial do objeto dos comportamentos que devem ser implementados nos métodos.",
};
const EXPLICACOES_ERRO = {
  SyntaxError: "Revise a linha indicada: confira parênteses, aspas, dois-pontos e a escrita da instrução.",
  IndentationError: "Confira se o bloco está indentado de forma consistente. Use quatro espaços por nível.",
  NameError: "O nome usado não está definido nesse ponto. Confira a grafia e se a variável ou função foi criada.",
  UnboundLocalError: "A variável local foi lida antes de receber um valor em todos os caminhos da função.",
  TypeError: "Confira os tipos dos valores usados juntos e os argumentos enviados à função.",
  IndexError: "Confira se a lista tem elementos antes de acessar o índice e se o índice está dentro dos limites.",
  KeyError: "Confira se a chave existe no dicionário antes de acessá-la.",
  ValueError: "O valor recebido não pode ser convertido ou usado nessa operação. Confira o formato da entrada.",
  ZeroDivisionError: "O divisor ficou igual a zero. Trate esse caso conforme o enunciado.",
  RecursionError: "Confira o caso base e se cada chamada recursiva realmente reduz o problema.",
  EOFError: "O programa pediu mais entradas do que o teste forneceu. Confira quantas vezes input() é chamado.",
};
function dicasDoExercicio(ex) {
  const orientacao = ex.estilo === "Moodle"
    ? "Comece identificando cada entrada, sua ordem e a saída pedida. Em seguida, organize o processamento em uma função e chame-a no programa."
    : "Leia a chamada de teste para identificar o nome, os argumentos e o tipo de retorno que sua função ou classe precisa oferecer.";
  const tecnica = (ex.exige || []).map((r) => DICAS_TECNICA[r]).find(Boolean);
  return [
    orientacao,
    tecnica || DICAS_MODULO[ex.mod] || "Divida a tarefa em passos pequenos e resolva cada parte antes de juntar a solução.",
    "Simule um caso permitido à mão e depois confira os limites citados no enunciado, como zero, repetição, empate ou estrutura vazia quando aplicável.",
  ];
}
function explicarErro(tipo) {
  return EXPLICACOES_ERRO[tipo] || "Compare a mensagem e o traceback com a operação feita na linha indicada.";
}
function cabecalhoGeral() {
  const dez = EX.filter((e) => dados.notas[e.id] === 10).length;
  document.getElementById("geral").textContent = `${dez}/${EX.length} com nota 10`;
}

// ---------- tela inicial ----------
let filtro = { busca: "", nivel: "", origem: "", pendentes: false };
function inicio() {
  const lista = el("div");
  const avaliados = EX.filter((e) => Number.isFinite(dados.notas[e.id]));
  const iniciados = EX.filter((e) =>
    e.id === dados.ultimoExercicio || Number.isFinite(dados.notas[e.id]) ||
    (typeof dados.codigo[e.id] === "string" && dados.codigo[e.id].trim())).length;
  const dominados = EX.filter((e) => dados.notas[e.id] === 10).length;
  const media = avaliados.length
    ? avaliados.reduce((s, e) => s + dados.notas[e.id], 0) / avaliados.length
    : 0;
  const ultimo = EX.find((e) => e.id === dados.ultimoExercicio);
  const recomendado = ultimo && dados.notas[ultimo.id] !== 10
    ? ultimo
    : EX.find((e) => dados.notas[e.id] !== 10) || ultimo || EX[0];
  const dashboard = el("section", { class: "progresso-dashboard", "aria-label": "Resumo do progresso" },
    el("div", { class: "progresso-cabecalho" },
      el("div", {}, el("h2", {}, "Seu progresso"), el("p", {}, `${dominados} de ${EX.length} exercícios com nota 10`)),
      recomendado ? el("a", { class: "botao", href: `#/ex/${recomendado.id}` },
        `${dados.notas[recomendado.id] === 10 ? "Revisar" : "Continuar"}: ${recomendado.titulo} →`) : null),
    el("div", { class: "barra progresso-barra", role: "progressbar", "aria-label": "Exercícios com nota 10",
      "aria-valuemin": "0", "aria-valuemax": String(EX.length), "aria-valuenow": String(dominados) },
    el("i", { style: `width:${dominados / EX.length * 100}%` })),
    el("div", { class: "resumo-cartoes" },
      el("div", { class: "resumo-cartao" }, el("b", {}, String(iniciados)), el("span", {}, "explorados")),
      el("div", { class: "resumo-cartao" }, el("b", {}, String(dominados)), el("span", {}, "com nota 10")),
      el("div", { class: "resumo-cartao" }, el("b", {}, avaliados.length ? fmt(media) : "–"), el("span", {}, "média das notas avaliadas"))));
  const desenhar = () => {
    lista.replaceChildren();
    const vistos = EX.filter((e) =>
      (!filtro.nivel || e.nivel === filtro.nivel) && (!filtro.origem || e.origem === filtro.origem) &&
      (!filtro.pendentes || dados.notas[e.id] !== 10) &&
      (e.titulo + " " + e.id).toLowerCase().includes(filtro.busca.toLowerCase()));
    for (const mod of [...new Set(vistos.map((e) => e.mod))]) {
      const todos = EX.filter((e) => e.mod === mod);
      const media = todos.reduce((s, e) => s + (dados.notas[e.id] || 0), 0) / todos.length;
      const concluidos = todos.filter((e) => dados.notas[e.id] === 10).length;
      lista.append(el("h2", {}, `${mod} · ${concluidos}/${todos.length} com nota 10 · média ${fmt(media)}`),
        el("div", { class: "barra", role: "progressbar", "aria-label": `${mod}: exercícios com nota 10`,
          "aria-valuemin": "0", "aria-valuemax": String(todos.length), "aria-valuenow": String(concluidos) },
        el("i", { style: `width:${concluidos / todos.length * 100}%` })),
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
  const busca = el("input", { type: "search", placeholder: "Buscar…", "aria-label": "Buscar exercícios", oninput: () => { filtro.busca = busca.value; desenhar(); } });
  busca.value = filtro.busca;
  const pend = el("input", { type: "checkbox", onchange: () => { filtro.pendentes = pend.checked; desenhar(); } });
  pend.checked = filtro.pendentes;
  tela.replaceChildren(dashboard, el("div", { class: "filtros" }, busca,
    escolha("nivel", [["", "Todos os níveis"], ["Fácil", "Fácil"], ["Médio", "Médio"], ["Difícil", "Difícil"]]),
    escolha("origem", [["", "Todas as origens"], ...Object.entries(ORIGEM)]),
    el("label", { class: "botao" }, pend, " Ainda sem 10")), lista);
  desenhar();
}

// ---------- tela do exercício ----------
function criarEditor(caixa, valor, aoMudar, aoTestar, linguagem = "python") {
  const area = el("textarea", { rows: "18", spellcheck: "false", "aria-label": `Editor de código ${linguagem === "cpp" ? "C++" : "Python"}` });
  area.value = valor;
  caixa.append(area);
  if (window.CodeMirror) {
    const cm = CodeMirror.fromTextArea(area, {
      mode: linguagem === "cpp" ? "text/x-c++src" : "python",
      lineNumbers: true,
      indentUnit: 4,
      tabSize: 4,
      indentWithTabs: false,
      smartIndent: true,
      electricChars: true,
      autoCloseBrackets: true,
      matchBrackets: true,
      styleActiveLine: true,
      gutters: ["CodeMirror-linenumbers", "erros"],
      extraKeys: {
        Enter: "newlineAndIndent",
        Tab: (c) => c.somethingSelected() ? c.indentSelection("add") : c.replaceSelection("    "),
        "Shift-Tab": "indentLess",
        "Ctrl-/": "toggleComment",
        "Cmd-/": "toggleComment",
        "Ctrl-]": "indentMore",
        "Ctrl-[": "indentLess",
        "Ctrl-Enter": aoTestar,
        "Cmd-Enter": aoTestar,
      },
    });
    cm.getInputField().setAttribute("aria-label", `Editor de código ${linguagem === "cpp" ? "C++" : "Python"}`);
    cm.on("change", () => aoMudar(cm.getValue()));
    setTimeout(() => cm.refresh());
    const linhasErro = new Set();
    const limparErro = () => {
      cm.clearGutter("erros");
      for (const linha of linhasErro) cm.removeLineClass(linha, "background", "cm-linha-erro");
      linhasErro.clear();
    };
    return {
      ler: () => cm.getValue(),
      por: (v) => cm.setValue(v),
      linguagem: (v) => cm.setOption("mode", v === "cpp" ? "text/x-c++src" : "python"),
      limparErro,
      marcarErros: (diagnosticos) => {
        limparErro();
        let primeiraLinha = null;
        for (const diagnostico of diagnosticos) {
          const linha = Number(diagnostico?.linha);
          if (!Number.isInteger(linha) || linha < 1 || linha > cm.lineCount()) continue;
          const indice = linha - 1;
          if (linhasErro.has(indice)) continue;
          linhasErro.add(indice);
          if (primeiraLinha === null) primeiraLinha = indice;
          cm.addLineClass(indice, "background", "cm-linha-erro");
          const marcador = document.createElement("span");
          marcador.className = "cm-erro-marcador";
          marcador.textContent = "●";
          marcador.title = `${diagnostico.tipo} na linha ${linha}`;
          cm.setGutterMarker(indice, "erros", marcador);
        }
        if (primeiraLinha !== null) cm.scrollIntoView({ line: primeiraLinha, ch: 0 }, 80);
      },
      irParaLinha: (linha, coluna = 1) => {
        if (!Number.isInteger(Number(linha)) || Number(linha) < 1 || Number(linha) > cm.lineCount()) return;
        cm.focus();
        cm.setCursor({ line: Number(linha) - 1, ch: Math.max(Number(coluna) - 1, 0) });
        cm.scrollIntoView({ line: Number(linha) - 1, ch: 0 }, 80);
      },
    };
  }
  area.oninput = () => aoMudar(area.value);
  area.onkeydown = (ev) => {
    if (ev.key === "Tab") {
      ev.preventDefault();
      if (ev.shiftKey) {
        const inicioLinha = area.value.lastIndexOf("\n", area.selectionStart - 1) + 1;
        const espacos = area.value.slice(inicioLinha).match(/^ {1,4}/)?.[0] || "";
        if (espacos) area.setRangeText("", inicioLinha, inicioLinha + espacos.length, "end");
        aoMudar(area.value);
        return;
      }
      area.setRangeText("    ", area.selectionStart, area.selectionEnd, "end");
      aoMudar(area.value);
    }
    if (ev.key === "Enter" && (ev.ctrlKey || ev.metaKey)) {
      ev.preventDefault();
      aoTestar();
      return;
    }
    if (ev.key === "Enter") {
      const inicio = area.selectionStart;
      const antes = area.value.slice(0, inicio);
      const linha = antes.slice(antes.lastIndexOf("\n") + 1);
      const indentacao = linha.match(/^[ \t]*/)[0].replace(/\t/g, "    ");
      const extra = /:\s*(?:#.*)?$/.test(linha.trimEnd()) ? "    " : "";
      ev.preventDefault();
      area.setRangeText(`\n${indentacao}${extra}`, inicio, area.selectionEnd, "end");
      aoMudar(area.value);
    }
  };
  return {
    ler: () => area.value,
    por: (v) => { area.value = v; aoMudar(v); },
    linguagem: () => {},
    limparErro: () => {},
    marcarErros: () => {},
    irParaLinha: (linha) => {
      const inicio = area.value.split("\n").slice(0, Number(linha) - 1).join("\n").length + (Number(linha) > 1 ? 1 : 0);
      area.focus();
      area.setSelectionRange(inicio, inicio);
    },
  };
}

const bloco = (rotulo, texto) => [el("small", {}, rotulo), el("pre", {}, texto || "(vazio)")];

function criarPainelTerminal(titulo, stdout, stderr, tipoErro) {
  const linha = (rotulo, texto, classe = "") => el("div", { class: "terminal-bloco" },
    el("small", {}, rotulo),
    el("pre", { class: "terminal-texto " + classe }, texto || "(vazio)"));
  return el("section", { class: "terminal", "aria-live": "polite" },
    el("div", { class: "terminal-cabecalho" }, el("b", {}, titulo), el("small", {}, linguagemAtual === "cpp" ? "C++" : "Python")),
    linha("stdout", stdout),
    stderr ? linha("stderr", stderr, "terminal-erro") : null,
    stderr && tipoErro ? el("p", { class: "terminal-explicacao" }, explicarErro(tipoErro)) : null);
}

function textoDiferenca(d) {
  if (!d) return "A saída obtida não corresponde à esperada.";
  const esperado = d.esperado === null ? "<fim da saída>" : JSON.stringify(d.esperado);
  const obtido = d.obtido === null ? "<fim da saída>" : JSON.stringify(d.obtido);
  let texto = `Linha ${d.linha}: esperado ${esperado}, obtido ${obtido}.`;
  if (d.total_esperado !== d.total_obtido)
    texto += ` Total de linhas: esperado ${d.total_esperado}, obtido ${d.total_obtido}.`;
  return texto;
}

function exercicio(ex) {
  const i = EX.indexOf(ex);
  const moodle = ex.estilo === "Moodle";
  linguagemAtual = dados.linguagem?.[ex.id] || "python";
  const codigoPorLing = (linguagem) => {
    const codigo = dados.codigo[ex.id];
    if (codigo && typeof codigo === "object") return codigo[linguagem];
    return linguagem === "python" ? (typeof codigo === "string" ? codigo : ex.modelo) : null;
  };
  const modeloCpp = "#include <iostream>\nusing namespace std;\n\nint main() {\n    \n    return 0;\n}";
  const salvarCodigoLing = (codigo) => {
    const atual = dados.codigo[ex.id];
    const porLing = atual && typeof atual === "object" ? atual : { python: typeof atual === "string" ? atual : ex.modelo };
    porLing[linguagemAtual] = codigo;
    dados.codigo[ex.id] = porLing;
    salvar();
  };
  const dicas = dicasDoExercicio(ex);
  const orientacoes = moodle ? [
    "Leia os dados com input(), na ordem e no formato descritos. Não use os valores dos exemplos como respostas fixas.",
    "Organize o processamento em pelo menos uma função escrita por você e chame essa função para produzir a resposta.",
    "Imprima somente o resultado pedido, respeitando a ordem, os espaços e a precisão mostrados nos exemplos.",
    "Use os exemplos para conferir a solução; Testar todos também verifica casos extras.",
  ] : [
    "Implemente a função ou classe pedida no enunciado e use os nomes e argumentos mostrados nas chamadas de teste.",
    "Retorne o valor no tipo e formato esperados; não use print() no lugar do retorno.",
    "Considere os limites indicados no enunciado e confira os exemplos e os casos extras em Testar todos.",
  ];
  const melhor = el("p", { class: "placar" });
  const mostrarMelhor = () => melhor.textContent = ex.id in dados.notas ? `Melhor nota: ${fmt(dados.notas[ex.id])}` : "Ainda sem nota";
  mostrarMelhor();
  let dicasReveladas = 0;
  const listaDicas = el("ol", { class: "dicas-lista", "aria-live": "polite" });
  const botaoDica = el("button", { type: "button", class: "botao", onclick: () => {
    listaDicas.append(el("li", {}, dicas[dicasReveladas]));
    dicasReveladas++;
    if (dicasReveladas === dicas.length) {
      botaoDica.textContent = "Todas as dicas foram mostradas";
      botaoDica.disabled = true;
    } else botaoDica.textContent = `Mostrar dica ${dicasReveladas + 1} de ${dicas.length}`;
  } }, `Mostrar dica 1 de ${dicas.length}`);

  const enunciado = el("section", { class: "cartao" },
    el("h1", {}, `${ex.titulo}`),
    el("span", { class: "etiqueta " + ex.nivel }, ex.nivel),
    el("span", { class: "etiqueta" }, `${ORIGEM[ex.origem]} · ${moodle ? "Programa" : "Função ou classe"} · ${ex.id}`),
    ...ex.enunciado.split("\n").map((p) => el("p", {}, p)),
    el("div", { class: "orientacoes" },
      el("b", {}, "Como resolver"),
      el("ul", {}, ...orientacoes.map((r) => el("li", {}, r)))),
    el("div", {}, el("b", {}, "Obrigatório"), el("p", {}, "Defina pelo menos uma função própria com def. Em exercícios de classe, os métodos contam como funções.")),
    ex.regras.length ? el("div", {}, el("b", {}, "Regras específicas"), el("ul", {}, ...ex.regras.map((r) => el("li", {}, r)))) : null,
    el("section", { class: "dicas", "aria-label": "Dicas graduais" },
      el("b", {}, "Precisa de uma pista?"),
      el("p", {}, "As dicas aparecem uma por vez e não mostram a solução."),
      botaoDica, listaDicas),
    el("b", {}, "Exemplos"),
    ...ex.testes.slice(0, VISIVEIS).flatMap((t) => [el("div", { class: "teste" },
      ...bloco(moodle ? "Entrada" : "Código do teste", moodle ? t.entrada : t.chamada),
      ...bloco("Saída esperada", t.saida.replace(/\n$/, "")))]),
    el("small", { class: "testes-aviso" }, `Testar executa a suíte completa: ${ex.testes.length} casos, incluindo os casos extras.`),
    melhor,
    el("div", { class: "acoes" },
      i > 0 ? el("a", { class: "botao", href: "#/ex/" + EX[i - 1].id }, "← Anterior") : null,
      i < EX.length - 1 ? el("a", { class: "botao", href: "#/ex/" + EX[i + 1].id }, "Próximo →") : null));

  const caixa = el("div", { id: "editor" });
  const minha = el("textarea", { rows: "3", spellcheck: "false" });
  minha.value = moodle ? ex.testes[0].entrada : ex.testes[0].chamada;
  const saida = el("div", { class: "terminal-saida" });
  const problemasLista = el("div", { class: "problemas-lista" });
  const tabProblemas = el("button", { id: "tab-problemas", class: "aba ativa", role: "tab", "aria-controls": "painel-problemas", "aria-selected": "true" }, "Problemas (0)");
  const tabTerminal = el("button", { id: "tab-terminal", class: "aba", role: "tab", "aria-controls": "painel-terminal", "aria-selected": "false" }, "Terminal");
  const painelProblemas = el("section", { id: "painel-problemas", class: "painel-aba problemas-painel", role: "tabpanel", "aria-labelledby": "tab-problemas" }, problemasLista);
  const terminalAjuda = el("p", { class: "terminal-ajuda" }, "Clique em Run para executar o código.");
  const painelTerminal = el("section", { id: "painel-terminal", class: "painel-aba terminal-painel", role: "tabpanel", "aria-labelledby": "tab-terminal", hidden: true },
    el("div", { class: "terminal-console" },
      el("div", { class: "terminal-cabecalho" }, el("b", {}, "Terminal"), el("small", {}, linguagemAtual === "cpp" ? "C++" : "Python")),
      terminalAjuda,
      saida));
  const abas = el("div", { class: "abas", role: "tablist", "aria-label": "Saída do editor" }, tabProblemas, tabTerminal);
  const diagnosticoEditor = el("p", { class: "editor-diagnostico", "aria-live": "polite" }, "Verificando sintaxe…");
  const botoes = [];
  const travar = (v) => { ocupado = v; botoes.forEach((b) => b.disabled = v); };
  let editor;
  let problemasAtuais = [];
  let validacaoTimer;
  let validacaoSeq = 0;

  function selecionarAba(aba) {
    const problemasSelecionados = aba === "problemas";
    tabProblemas.classList.toggle("ativa", problemasSelecionados);
    tabProblemas.setAttribute("aria-selected", String(problemasSelecionados));
    tabTerminal.classList.toggle("ativa", !problemasSelecionados);
    tabTerminal.setAttribute("aria-selected", String(!problemasSelecionados));
    painelProblemas.hidden = !problemasSelecionados;
    painelTerminal.hidden = problemasSelecionados;
  }
  tabProblemas.onclick = () => selecionarAba("problemas");
  tabTerminal.onclick = () => selecionarAba("terminal");

  function renderizarProblemas(novosProblemas) {
    const unicos = new Map();
    for (const p of novosProblemas) {
      const chave = `${p.tipo}|${p.linha}|${p.mensagem}`;
      unicos.set(chave, p);
    }
    problemasAtuais = [...unicos.values()];
    tabProblemas.textContent = `Problemas (${problemasAtuais.length})`;
    editor?.marcarErros(problemasAtuais);
    problemasLista.replaceChildren();
    if (!problemasAtuais.length) {
      problemasLista.append(el("p", { class: "sem-problemas" }, "Nenhum problema encontrado."));
      return;
    }
    problemasLista.append(...problemasAtuais.map((p) => {
      const local = p.linha ? `Linha ${p.linha}${p.coluna ? `, coluna ${p.coluna}` : ""}` : "Sem linha específica";
      return el("button", {
        class: "problema-item",
        onclick: () => { if (p.linha) editor.irParaLinha(p.linha, p.coluna); },
      },
      el("span", { class: "problema-local" }, `${local} · ${p.tipo}`),
      el("span", { class: "problema-mensagem" }, p.mensagem));
    }));
  }

  function cancelarValidacao() {
    clearTimeout(validacaoTimer);
    validacaoSeq++;
  }

  function mostrarDiagnostico(diagnostico) {
    renderizarProblemas([...problemasAtuais, diagnostico]);
    const linha = diagnostico?.linha ? ` na linha ${diagnostico.linha}` : "";
    diagnosticoEditor.className = "editor-diagnostico erro";
    diagnosticoEditor.textContent = `${diagnostico?.tipo || "Erro"}${linha}: ${diagnostico?.mensagem || "verifique o código."}`;
  }

  async function analisarCodigo(codigo) {
    const resposta = await chamar("analisar_codigo", { codigo, ex });
    if (resposta.erro) throw new Error(resposta.erro);
    if (!Array.isArray(resposta.diagnosticos))
      throw new Error("O analisador retornou um resultado inválido.");
    return resposta.diagnosticos;
  }

  function agendarValidacao(codigo) {
    cancelarValidacao();
    const atual = validacaoSeq;
    editor?.limparErro();
    diagnosticoEditor.className = "editor-diagnostico";
    diagnosticoEditor.textContent = "Verificando sintaxe…";
    validacaoTimer = setTimeout(async () => {
      try {
        const encontrados = await analisarCodigo(codigo);
        if (atual !== validacaoSeq) return;
        renderizarProblemas(encontrados);
        if (!encontrados.length) {
          diagnosticoEditor.className = "editor-diagnostico ok";
          diagnosticoEditor.textContent = "Nenhum erro de sintaxe ou nome não definido.";
        } else {
          selecionarAba("problemas");
          diagnosticoEditor.className = "editor-diagnostico erro";
          diagnosticoEditor.textContent = `${encontrados.length} problema(s) encontrado(s). Abra a aba Problemas para ver os detalhes.`;
        }
      } catch (e) {
        if (atual !== validacaoSeq) return;
        diagnosticoEditor.className = "editor-diagnostico erro";
        diagnosticoEditor.textContent = `Não foi possível verificar a sintaxe: ${e.message}`;
      }
    }, 350);
  }

  async function executarLivre() {
    if (ocupado) return;
    selecionarAba("terminal");
    terminalAjuda.remove();
    cancelarValidacao();
    editor.limparErro();
    travar(true); saida.replaceChildren(el("p", {}, "Executando…"));
    try {
      const codigo = editor.ler();
      const encontrados = await analisarCodigo(codigo);
      renderizarProblemas(encontrados);
      const r = await chamar("rodar", { codigo, [moodle ? "entrada" : "chamada"]: minha.value });
      saida.replaceChildren(criarPainelTerminal("Execução", r.saida, r.erro, r.diagnostico_erro?.tipo));
      if (r.diagnostico_erro) mostrarDiagnostico(r.diagnostico_erro);
      else {
        diagnosticoEditor.className = `editor-diagnostico${encontrados.length ? " erro" : " ok"}`;
        diagnosticoEditor.textContent = encontrados.length
          ? `Execução concluída; ${encontrados.length} problema(s) listados na aba Problemas.`
          : "Execução concluída sem erros.";
      }
    } catch (e) {
      saida.replaceChildren(criarPainelTerminal(`Falha ao iniciar ${linguagemAtual === "cpp" ? "C++" : "Python"}`, "", String(e)));
      diagnosticoEditor.className = "editor-diagnostico erro";
      diagnosticoEditor.textContent = `Não foi possível executar: ${e.message}`;
    } finally {
      travar(false);
    }
  }

  async function corrigir(todos) {
    if (ocupado) return;
    selecionarAba("terminal");
    terminalAjuda.remove();
    cancelarValidacao();
    editor.limparErro();
    travar(true);
    const codigo = editor.ler();
    const testes = ex.testes;
    const placar = el("p", { class: "placar" }, `Executando ${testes.length} testes…`);
    saida.replaceChildren(placar);
    try {
      let certos = 0, estouros = 0;
      const errosCodigo = [];
      const encontrados = await analisarCodigo(codigo);
      renderizarProblemas(encontrados);
      for (let k = 0; k < testes.length; k++) {
        const t = testes[k];
        const r = estouros >= 2 ? { ok: false, saida: "", erro: "Não executado (tempo limite nos anteriores)" }
          : await chamar("corrigir", { codigo, teste: t, opcoes: ex.opcoes });
        if (r.erro && r.erro.startsWith("Tempo limite")) estouros++;
        if (r.ok) certos++;
        if (r.diagnostico_erro) errosCodigo.push(r.diagnostico_erro);
        const detalhes = r.ok ? [] : [
          ...bloco(moodle ? "Entrada" : "Código do teste", moodle ? t.entrada : t.chamada),
          ...bloco("Saída esperada", t.saida),
          ...bloco("Saída obtida", r.saida),
          r.diagnostico ? el("p", { class: "diagnostico" }, textoDiferenca(r.diagnostico)) : null,
        ];
        if (!r.ok && r.erro) detalhes.push(...bloco("Traceback / erro", r.erro));
        if (!r.ok && r.diagnostico_erro) detalhes.push(el("p", { class: "diagnostico-explicacao" }, explicarErro(r.diagnostico_erro.tipo)));
        saida.append(el("div", { class: "teste " + (r.ok ? "ok" : "erro") },
          el("b", {}, `${r.ok ? "✔" : "✘"} Caso ${k + 1}${k < VISIVEIS ? " · exemplo" : " · caso extra"}`),
          ...detalhes));
      }
      const falhasRegras = await chamar("checar_regras", { codigo, ex });
      if (!Array.isArray(falhasRegras)) throw new Error("O corretor retornou um resultado inválido ao verificar as regras.");
      if (errosCodigo.length) {
        renderizarProblemas([...problemasAtuais, ...errosCodigo]);
        const primeiro = errosCodigo[0];
        const linha = primeiro.linha ? ` na linha ${primeiro.linha}` : "";
        diagnosticoEditor.className = "editor-diagnostico erro";
        diagnosticoEditor.textContent = `${primeiro.tipo}${linha}: ${primeiro.mensagem}`;
      } else {
        diagnosticoEditor.className = `editor-diagnostico${certos === testes.length && !encontrados.length ? " ok" : ""}`;
        diagnosticoEditor.textContent = encontrados.length
          ? `Testes concluídos: ${certos}/${testes.length} passaram; veja os problemas listados.`
          : `Testes concluídos: ${certos}/${testes.length} passaram.`;
      }
      if (falhasRegras.length) {
        saida.append(el("div", { class: "teste erro" },
          el("b", {}, "Regras do exercício não cumpridas"),
          el("ul", {}, ...falhasRegras.map((f) => el("li", {}, f)))));
      }

      if (todos) {
        let nota = Math.round(certos / testes.length * 100) / 10;
        if (falhasRegras.length) {
          nota = Math.min(nota, 7);
          placar.textContent = `Nota ${fmt(nota)} · ${certos}/${testes.length} testes · limitada pelas regras`;
        } else placar.textContent = `Nota ${fmt(nota)} · ${certos}/${testes.length} testes`;
        dados.notas[ex.id] = Math.max(nota, dados.notas[ex.id] || 0);
        salvar(); mostrarMelhor(); cabecalhoGeral();
      } else placar.textContent = `${certos}/${testes.length} testes passaram${falhasRegras.length ? ` · ${falhasRegras.length} regra(s) pendente(s)` : ""}`;
    } catch (e) {
      placar.textContent = "A correção foi interrompida.";
      saida.append(criarPainelTerminal("Erro do corretor", "", String(e)));
      selecionarAba("terminal");
      diagnosticoEditor.className = "editor-diagnostico erro";
      diagnosticoEditor.textContent = `Falha durante a correção: ${e.message}`;
    } finally {
      travar(false);
    }
  }

  const b = (texto, acao, classe) => { const x = el("button", { onclick: acao, class: classe || "" }, texto); botoes.push(x); return x; };
  const seletorLinguagem = el("select", {
    "aria-label": "Linguagem de programação",
    onchange: () => {
      linguagemAtual = seletorLinguagem.value;
      dados.linguagem[ex.id] = linguagemAtual;
      salvar();
      editor.linguagem(linguagemAtual);
      editor.por(codigoPorLing(linguagemAtual) ?? (linguagemAtual === "cpp" ? modeloCpp : ex.modelo));
      agendarValidacao(editor.ler());
    },
  },
    el("option", { value: "python" }, "Python"),
    el("option", { value: "cpp" }, "C++"));
  seletorLinguagem.value = linguagemAtual;
  const direita = el("section", { class: "cartao" },
    el("div", { class: "editor-info editor-info-superior" },
      el("b", {}, seletorLinguagem),
      el("small", {}, "Tab: 4 espaços · Shift+Tab: recuar · Enter: autoindentação · fecha parênteses/aspas · Ctrl+/: comentar")),
    caixa,
    diagnosticoEditor,
    el("div", { class: "acoes" },
      b("Run ▶", executarLivre), b(`Testar todos (${ex.testes.length}) · Ctrl+Enter`, () => corrigir(false)), b("Enviar e dar nota", () => corrigir(true), "primario"),
      el("button", { onclick: () => {
        if (confirm("Apagar seu código deste exercício?"))
          editor.por(linguagemAtual === "cpp" ? modeloCpp : ex.modelo);
      } }, "Recomeçar")),
    el("small", {}, moodle ? "Sua entrada (usada pelo botão Executar)" : "Seu código de teste (usado pelo botão Executar)"),
    minha, abas, painelProblemas, painelTerminal);
  const layout = el("div", { class: "exercicio" }, enunciado, null, direita);
  const divisor = el("div", { class: "divisor-paineis", role: "separator", tabindex: "0", "aria-orientation": "vertical",
    "aria-label": "Redimensionar enunciado e editor", "aria-valuemin": "32", "aria-valuemax": "68" });
  layout.insertBefore(divisor, direita);
  let larguraEnunciado = Math.min(68, Math.max(32, Number(dados.larguraEnunciado) || 42));
  const aplicarLargura = (valor, persistir = false) => {
    larguraEnunciado = Math.min(68, Math.max(32, valor));
    layout.style.setProperty("--col-enunciado", `${larguraEnunciado}fr`);
    layout.style.setProperty("--col-editor", `${100 - larguraEnunciado}fr`);
    divisor.setAttribute("aria-valuenow", String(Math.round(larguraEnunciado)));
    if (persistir) {
      dados.larguraEnunciado = larguraEnunciado;
      salvar();
    }
  };
  const larguraPeloPonteiro = (x) => {
    const retangulo = layout.getBoundingClientRect();
    if (retangulo.width) aplicarLargura((x - retangulo.left) / retangulo.width * 100);
  };
  let redimensionando = false;
  divisor.addEventListener("pointerdown", (ev) => {
    if (window.matchMedia("(max-width: 850px)").matches) return;
    ev.preventDefault();
    redimensionando = true;
    divisor.setPointerCapture(ev.pointerId);
    larguraPeloPonteiro(ev.clientX);
  });
  divisor.addEventListener("pointermove", (ev) => {
    if (redimensionando) larguraPeloPonteiro(ev.clientX);
  });
  divisor.addEventListener("pointerup", () => {
    if (redimensionando) aplicarLargura(larguraEnunciado, true);
    redimensionando = false;
  });
  divisor.addEventListener("pointercancel", () => { redimensionando = false; });
  divisor.addEventListener("keydown", (ev) => {
    if (ev.key !== "ArrowLeft" && ev.key !== "ArrowRight") return;
    ev.preventDefault();
    aplicarLargura(larguraEnunciado + (ev.key === "ArrowRight" ? 2 : -2), true);
  });
  aplicarLargura(larguraEnunciado);
  tela.replaceChildren(layout);
  editor = criarEditor(caixa, codigoPorLing(linguagemAtual) ?? (linguagemAtual === "cpp" ? modeloCpp : ex.modelo),
    (v) => { salvarCodigoLing(v); agendarValidacao(v); }, () => corrigir(false), linguagemAtual);
  agendarValidacao(editor.ler());
  if (ocupado) travar(true);
}

// ---------- navegação e progresso ----------
function navegar() {
  const id = location.hash.startsWith("#/ex/") ? decodeURIComponent(location.hash.slice(5)) : null;
  const ex = EX.find((e) => e.id === id);
  if (ex && dados.ultimoExercicio !== ex.id) {
    dados.ultimoExercicio = ex.id;
    salvar();
  }
  ex ? exercicio(ex) : inicio();
  cabecalhoGeral();
  scrollTo(0, 0);
}
addEventListener("hashchange", navegar);
iniciarPython();
navegar();
