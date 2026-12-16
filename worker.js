// Roda o Python fora da página, para um loop infinito não travar o site.
const BASE = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/";
importScripts(BASE + "pyodide.js");

const pronto = (async () => {
  const py = await loadPyodide({ indexURL: BASE });
  const corretor = await (await fetch("runner.py")).text();
  py.runPython(corretor);
  return py;
})();

pronto.then(() => postMessage({ tipo: "pronto" }),
            (e) => postMessage({ tipo: "falha", erro: String(e) }));

onmessage = async ({ data }) => {
  const py = await pronto;
  try {
    const funcao = py.globals.get(data.funcao);
    const resposta = funcao(JSON.stringify(data.pedido));
    funcao.destroy();
    postMessage({ tipo: "resposta", n: data.n, resultado: JSON.parse(resposta) });
  } catch (e) {
    postMessage({ tipo: "resposta", n: data.n, resultado: { ok: false, saida: "", erro: String(e).slice(-2000) } });
  }
};
