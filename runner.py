"""Corretor: roda o código do aluno em um teste e compara a saída. Usado dentro do Pyodide."""
import ast, builtins, io, json, re, sys, traceback

LIMITE_SAIDA = 20000


class _Saida(io.StringIO):
    def write(self, s):
        if self.tell() + len(s) > LIMITE_SAIDA:
            raise RuntimeError("saída grande demais (loop infinito imprimindo?)")
        return super().write(s)


def executar(codigo, entrada="", chamada=""):
    linhas = iter(entrada.split("\n")) if entrada != "" else iter([])

    def _input(prompt=""):
        sys.stdout.write(str(prompt))
        try:
            return next(linhas)
        except StopIteration:
            raise EOFError("o programa chamou input() mais vezes do que há linhas de entrada")

    saida, erro = _Saida(), None
    antigo_out, antigo_in = sys.stdout, builtins.input
    sys.stdout, builtins.input = saida, _input
    ambiente = {"__name__": "__main__"}
    try:
        exec(compile(codigo, "<seu_codigo>", "exec"), ambiente)
        if chamada:
            exec(compile(chamada, "<teste>", "exec"), ambiente)
    except SystemExit:
        pass
    except BaseException as e:
        quadros = [q for q in traceback.extract_tb(e.__traceback__) if q.filename == "<seu_codigo>"]
        onde = f" (linha {quadros[-1].lineno})" if quadros else ""
        if isinstance(e, SyntaxError):
            onde = f" (linha {e.lineno})"
        erro = f"{type(e).__name__}: {e}{onde}"
    finally:
        sys.stdout, builtins.input = antigo_out, antigo_in
    return saida.getvalue(), erro


def _linhas(texto):
    linhas = [l.rstrip() for l in texto.replace("\r", "").split("\n")]
    while linhas and linhas[-1] == "":
        linhas.pop()
    return linhas


def _mesmo(a, b, numerico):
    if numerico and type(a) in (int, float) and type(b) in (int, float):
        return abs(a - b) <= 1e-6 * max(1, abs(a))
    if type(a) is not type(b):
        return False
    if isinstance(a, (list, tuple)):
        return len(a) == len(b) and all(_mesmo(x, y, numerico) for x, y in zip(a, b))
    if isinstance(a, dict):
        return a.keys() == b.keys() and all(_mesmo(a[k], b[k], numerico) for k in a)
    return a == b


def _linha_igual(esperado, obtido, op):
    if esperado == obtido:
        return True
    if op.get("virgula") and esperado.replace(",", ".") == obtido.replace(",", "."):
        return True
    if op.get("aspas") and obtido in (repr(esperado), f'"{esperado}"'):
        return True
    if op.get("numerico"):
        a, b = esperado.split(), obtido.split()
        try:
            if len(a) == len(b) and all(_mesmo(float(x), float(y), True) for x, y in zip(a, b)):
                return True
        except ValueError:
            pass
    if esperado[:1] in ("[", "(", "{") or esperado.startswith("set("):
        zero = lambda s: re.sub(r"-(0(?:\.0+)?)(?![\d.])", r"\1", s)
        junta = lambda s: re.sub(r"\s*([\[\](){},:])\s*", r"\1", zero(s.strip()))
        if junta(esperado) == junta(obtido):
            return True
        try:
            return _mesmo(ast.literal_eval(esperado), ast.literal_eval(obtido.strip()), op.get("numerico"))
        except Exception:
            return False
    return False


def comparar(esperado, obtido, op):
    a, b = _linhas(esperado), _linhas(obtido)
    return len(a) == len(b) and all(_linha_igual(x, y, op) for x, y in zip(a, b))


def regras_quebradas(codigo, ex):
    try:
        arvore = ast.parse(codigo)
    except SyntaxError:
        return []
    nos = list(ast.walk(arvore))
    nomes = set()
    for n in nos:
        if isinstance(n, ast.Call):
            if isinstance(n.func, ast.Name):
                nomes.add(n.func.id)
            elif isinstance(n.func, ast.Attribute):
                nomes.add("." + n.func.attr)

    def recursiva():
        for f in nos:
            if isinstance(f, ast.FunctionDef):
                for n in ast.walk(f):
                    if isinstance(n, ast.Call):
                        alvo = n.func
                        nome = getattr(alvo, "id", getattr(alvo, "attr", None))
                        if nome == f.name:
                            return True
        return False

    testes = {
        "for": (lambda: any(isinstance(n, (ast.For, ast.comprehension)) for n in nos), "usar for"),
        "while": (lambda: any(isinstance(n, ast.While) for n in nos), "usar while"),
        "recursao": (recursiva, "usar recursão"),
        "yield": (lambda: any(isinstance(n, (ast.Yield, ast.YieldFrom)) for n in nos), "usar um gerador (yield)"),
        "try": (lambda: any(isinstance(n, ast.Try) for n in nos), "usar try/except"),
        "classe": (lambda: any(isinstance(n, ast.ClassDef) for n in nos), "criar uma classe"),
    }
    falhas = [testes[r][1] for r in ex.get("exige", []) if not testes[r][0]()]
    for p in ex.get("proibe", []):
        if p == "[::-1]":
            usado = any(isinstance(n, ast.Slice) and n.step is not None for n in nos)
        elif p in ("/", "//", "%"):
            tipo = {"/": ast.Div, "//": ast.FloorDiv, "%": ast.Mod}[p]
            usado = any(isinstance(n, ast.operator) and type(n) is tipo for n in nos)
        else:
            usado = p in nomes
        if usado:
            falhas.append(f"não usar {p.lstrip('.')}")
    return falhas


def corrigir(pedido_json):
    p = json.loads(pedido_json)
    t = p["teste"]
    saida, erro = executar(p["codigo"], t.get("entrada", ""), t.get("chamada", ""))
    ok = erro is None and comparar(t["saida"], saida, p.get("opcoes", {}))
    return json.dumps({"ok": ok, "saida": saida[:2000], "erro": erro})


def rodar(pedido_json):
    """Botão Executar: só mostra a saída, sem corrigir."""
    p = json.loads(pedido_json)
    saida, erro = executar(p["codigo"], p.get("entrada", ""), p.get("chamada", ""))
    return json.dumps({"saida": saida[:5000], "erro": erro})


def checar_regras(pedido_json):
    p = json.loads(pedido_json)
    return json.dumps(regras_quebradas(p["codigo"], p["ex"]))
