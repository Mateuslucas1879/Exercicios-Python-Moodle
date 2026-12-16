"""Corretor: roda o código do aluno em um teste e compara a saída. Usado dentro do Pyodide."""
import ast, builtins, difflib, io, json, re, symtable, sys, traceback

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

    saida, erro, diagnostico = _Saida(), None, None
    antigo_out, antigo_in = sys.stdout, builtins.input
    sys.stdout, builtins.input = saida, _input
    ambiente = {"__name__": "__main__"}
    try:
        exec(compile(codigo, "<seu_codigo>", "exec"), ambiente)
        if chamada:
            exec(compile(chamada, "<teste>", "exec"), ambiente)
    except BaseException as e:
        diagnostico = _diagnostico_erro(e, codigo)
        erro = diagnostico["texto"]
    finally:
        sys.stdout, builtins.input = antigo_out, antigo_in
    return saida.getvalue(), erro, diagnostico


def _diagnostico_erro(erro, codigo):
    linhas_codigo = codigo.splitlines()
    if isinstance(erro, SyntaxError):
        numero = erro.lineno or 1
        texto = (erro.text or (linhas_codigo[numero - 1] if numero <= len(linhas_codigo) else "")).rstrip("\n")
        coluna = max((erro.offset or 1) - 1, 0)
        mensagem = erro.msg
        texto_erro = (
            f'  File "<seu_codigo>", line {numero}\n'
            f"    {texto}\n"
            f"    {' ' * coluna}^\n"
            f"{type(erro).__name__}: {mensagem}"
        )
        return {
            "tipo": type(erro).__name__,
            "mensagem": mensagem,
            "linha": numero,
            "coluna": coluna + 1,
            "texto": texto_erro,
        }

    quadros = [
        quadro for quadro in traceback.extract_tb(erro.__traceback__)
        if quadro.filename == "<seu_codigo>"
    ][-8:]
    if not quadros:
        return {
            "tipo": type(erro).__name__,
            "mensagem": str(erro),
            "linha": None,
            "coluna": None,
            "texto": f"{type(erro).__name__}: {erro}",
        }

    quadro_erro = quadros[-1]
    linhas = ["Traceback (most recent call last):"]
    for quadro in quadros:
        linhas.append(f'  File "<seu_codigo>", line {quadro.lineno}, in {quadro.name}')
        if quadro.lineno <= len(linhas_codigo):
            linhas.append(f"    {linhas_codigo[quadro.lineno - 1].strip()}")
    linhas.append(f"{type(erro).__name__}: {erro}")
    return {
        "tipo": type(erro).__name__,
        "mensagem": str(erro),
        "linha": quadro_erro.lineno,
        "coluna": None,
        "texto": "\n".join(linhas),
    }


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


def diagnosticar_saida(esperado, obtido, op):
    a, b = _linhas(esperado), _linhas(obtido)
    for indice in range(max(len(a), len(b))):
        linha_esperada = a[indice] if indice < len(a) else None
        linha_obtida = b[indice] if indice < len(b) else None
        if linha_esperada is None or linha_obtida is None or not _linha_igual(linha_esperada, linha_obtida, op):
            return {
                "linha": indice + 1,
                "esperado": linha_esperada,
                "obtido": linha_obtida,
                "total_esperado": len(a),
                "total_obtido": len(b),
            }
    return None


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
        "divisao_inteira": (lambda: any(isinstance(n, ast.FloorDiv) for n in nos), "usar divisão inteira (//)"),
        "resto": (lambda: any(isinstance(n, ast.Mod) for n in nos), "usar resto (%)"),
        "funcao": (lambda: any(isinstance(n, (ast.FunctionDef, ast.AsyncFunctionDef)) for n in nos), "definir ao menos uma função com def (métodos de classe também contam)"),
        "recursao": (recursiva, "usar recursão"),
        "yield": (lambda: any(isinstance(n, (ast.Yield, ast.YieldFrom)) for n in nos), "usar um gerador (yield)"),
        "try": (lambda: any(isinstance(n, ast.Try) for n in nos), "usar try/except"),
        "classe": (lambda: any(isinstance(n, ast.ClassDef) for n in nos), "criar uma classe"),
    }
    exigencias = list(dict.fromkeys(["funcao", *ex.get("exige", [])]))
    falhas = [testes[r][1] for r in exigencias if not testes[r][0]()]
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
    saida, erro, diagnostico_erro = executar(p["codigo"], t.get("entrada", ""), t.get("chamada", ""))
    ok = erro is None and comparar(t["saida"], saida, p.get("opcoes", {}))
    diagnostico = None if ok or erro else diagnosticar_saida(t["saida"], saida, p.get("opcoes", {}))
    return json.dumps({
        "ok": ok,
        "saida": saida[:2000],
        "erro": erro,
        "diagnostico": diagnostico,
        "diagnostico_erro": diagnostico_erro,
    })


def rodar(pedido_json):
    """Botão Executar: só mostra a saída, sem corrigir."""
    p = json.loads(pedido_json)
    saida, erro, diagnostico = executar(p["codigo"], p.get("entrada", ""), p.get("chamada", ""))
    return json.dumps({"saida": saida[:5000], "erro": erro, "diagnostico_erro": diagnostico})


def analisar_codigo(pedido_json):
    pedido = json.loads(pedido_json)
    codigo = pedido["codigo"]
    try:
        arvore = ast.parse(codigo, filename="<seu_codigo>")
    except SyntaxError as e:
        diagnostico = _diagnostico_erro(e, codigo)
        return json.dumps({"diagnosticos": [diagnostico]})

    tabela = symtable.symtable(codigo, "<seu_codigo>", "exec")
    modulo = {
        simbolo.get_name(): simbolo
        for simbolo in tabela.get_symbols()
    }
    nomes_globais = {
        nome for nome, simbolo in modulo.items()
        if simbolo.is_assigned() or simbolo.is_imported()
    }
    builtins_conhecidos = set(builtins.__dict__)
    candidatos_base = nomes_globais | builtins_conhecidos
    importacao_curinga = any(
        isinstance(no, ast.ImportFrom) and any(alias.name == "*" for alias in no.names)
        for no in ast.walk(arvore)
    )
    diagnosticos = []
    ocorrencias = {}
    for no in ast.walk(arvore):
        if isinstance(no, ast.Name) and isinstance(no.ctx, ast.Load):
            ocorrencias.setdefault(no.id, []).append((no.lineno, no.col_offset + 1))
    for posicoes in ocorrencias.values():
        posicoes.sort()

    def verificar_escopo(escopo, candidatos):
        simbolos = escopo.get_symbols()
        locais = {
            simbolo.get_name() for simbolo in simbolos
            if simbolo.is_assigned() or simbolo.is_imported() or simbolo.is_parameter()
        }
        opcoes = candidatos | locais
        if not importacao_curinga:
            for simbolo in simbolos:
                nome = simbolo.get_name()
                if (not simbolo.is_referenced() or not simbolo.is_global()
                        or nome in nomes_globais or nome in builtins_conhecidos):
                    continue
                sugestao = difflib.get_close_matches(nome, opcoes, n=1, cutoff=0.72)
                mensagem = f"O nome '{nome}' não foi definido."
                if sugestao:
                    mensagem += f" Você quis dizer '{sugestao[0]}'?"
                linha_escopo = max(escopo.get_lineno(), 1)
                posicao = next(
                    (p for p in ocorrencias.get(nome, []) if p[0] >= linha_escopo),
                    (linha_escopo, 1),
                )
                diagnosticos.append({
                    "tipo": "Nome não definido",
                    "mensagem": mensagem,
                    "linha": posicao[0],
                    "coluna": posicao[1],
                    "nome": nome,
                    "sugestao": sugestao[0] if sugestao else None,
                })
        for filho in escopo.get_children():
            verificar_escopo(filho, opcoes)

    verificar_escopo(tabela, candidatos_base)
    if not any(isinstance(no, (ast.FunctionDef, ast.AsyncFunctionDef)) for no in ast.walk(arvore)):
        diagnosticos.append({
            "tipo": "Função obrigatória",
            "mensagem": "Defina ao menos uma função com def (métodos de classe também contam).",
            "linha": None,
            "coluna": None,
            "nome": None,
            "sugestao": None,
        })
    return json.dumps({"diagnosticos": diagnosticos})


def checar_regras(pedido_json):
    p = json.loads(pedido_json)
    return json.dumps(regras_quebradas(p["codigo"], p["ex"]))
