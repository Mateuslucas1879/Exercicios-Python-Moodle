// Roda o Python fora da página, para um loop infinito não travar o site.
const BASE = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/";
importScripts(BASE + "pyodide.js");
importScripts("https://cdn.jsdelivr.net/gh/felixhao28/JSCPP@gh-pages/dist/JSCPP.es5.min.js");

const pronto = (async () => {
  const py = await loadPyodide({ indexURL: BASE });
  const corretor = await (await fetch("runner.py")).text();
  py.runPython(corretor);
  return py;
})();

pronto.then(() => postMessage({ tipo: "pronto" }),
            (e) => postMessage({ tipo: "falha", erro: String(e) }));

function executarCpp(funcao, pedido) {
  if (funcao === "analisar_codigo") {
    const codigo = pedido.codigo || "";
    const diagnosticos = [];
    const abre = (codigo.match(/\{/g) || []).length;
    const fecha = (codigo.match(/\}/g) || []).length;
    if (abre !== fecha) {
      diagnosticos.push({ tipo: "Sintaxe C++", mensagem: "Há chaves de bloco abertas ou fechadas em quantidade diferente.", linha: null, coluna: null });
    }
    if (!/\bint\s+main\s*\(/.test(codigo)) {
      diagnosticos.push({ tipo: "Função obrigatória", mensagem: "Defina a função int main() para iniciar o programa C++.", linha: null, coluna: null });
    }
    return { diagnosticos };
  }

  let saida = "";
  let erro = null;
  let diagnosticoErro = null;
  try {
    const entrada = funcao === "rodar" || funcao === "corrigir"
      ? (pedido.entrada ?? pedido.teste?.entrada ?? "")
      : "";
    JSCPP.run(pedido.codigo, entrada, {
      stdio: { write: (texto) => { if (saida.length < 5000) saida += texto; } },
      unsigned_overflow: "error",
    });
  } catch (e) {
    erro = String(e).slice(-2000);
    const linha = erro.match(/line\s+(\d+)/i)?.[1];
    diagnosticoErro = {
      tipo: "Erro C++",
      mensagem: erro,
      linha: linha ? Number(linha) : null,
      coluna: null,
      texto: erro,
    };
  }

  if (funcao === "rodar") {
    return { saida: saida.slice(0, 5000), erro, diagnostico_erro: diagnosticoErro };
  }
  if (funcao === "corrigir") {
    const esperado = (pedido.teste?.saida || "").replace(/\r/g, "").replace(/\n+$/, "");
    const obtido = saida.replace(/\r/g, "").replace(/\n+$/, "");
    const ok = !erro && esperado === obtido;
    return {
      ok,
      saida: saida.slice(0, 2000),
      erro,
      diagnostico_erro: diagnosticoErro,
      diagnostico: ok ? null : { linha: 1, esperado, obtido, total_esperado: esperado.split("\n").length, total_obtido: obtido.split("\n").length },
    };
  }
  if (funcao === "checar_regras") {
    const codigo = pedido.codigo || "";
    const ex = pedido.ex || {};
    const falhas = [];
    for (const regra of ex.exige || []) {
      if (regra === "for" && !/\bfor\s*\(/.test(codigo)) falhas.push("usar for");
      if (regra === "while" && !/\bwhile\s*\(/.test(codigo)) falhas.push("usar while");
      if (regra === "resto" && !/%/.test(codigo)) falhas.push("usar resto (%)");
      if (regra === "divisao_inteira" && !/\//.test(codigo)) falhas.push("usar divisão inteira (/)");
      if (regra === "recursao" && !codigo.includes("(")) falhas.push("usar recursão");
      if (regra === "classe" && !/\bclass\s+\w+/.test(codigo)) falhas.push("criar uma classe");
      if (regra === "try" && !/\btry\s*\{/.test(codigo)) falhas.push("usar try/catch");
    }
    for (const proibicao of ex.proibe || []) {
      if (codigo.includes(proibicao) && proibicao) falhas.push(`não usar ${proibicao}`);
    }
    return falhas;
  }
  return { ok: false, erro: "Função C++ não suportada." };
}

onmessage = async ({ data }) => {
  try {
    if (data.pedido?.linguagem === "cpp") {
      const resposta = executarCpp(data.funcao, data.pedido);
      postMessage({ tipo: "resposta", n: data.n, resultado: resposta });
      return;
    }
    const py = await pronto;
    const funcao = py.globals.get(data.funcao);
    const resposta = funcao(JSON.stringify(data.pedido));
    funcao.destroy();
    postMessage({ tipo: "resposta", n: data.n, resultado: JSON.parse(resposta) });
  } catch (e) {
    postMessage({ tipo: "resposta", n: data.n, resultado: { ok: false, saida: "", erro: String(e).slice(-2000) } });
  }
};
