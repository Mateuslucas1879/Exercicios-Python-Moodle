import json
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import runner


def analisar(codigo):
    resposta = runner.analisar_codigo(json.dumps({"codigo": codigo, "ex": {}}))
    return json.loads(resposta)["diagnosticos"]


class AnaliseCodigoTests(unittest.TestCase):
    def test_syntax_error_reports_line_and_column(self):
        diagnosticos = analisar("def dobro(:\n    return 2")

        self.assertEqual(len(diagnosticos), 1)
        self.assertEqual(diagnosticos[0]["tipo"], "SyntaxError")
        self.assertEqual(diagnosticos[0]["linha"], 1)
        self.assertIsNotNone(diagnosticos[0]["coluna"])

    def test_undefined_name_includes_typo_suggestion(self):
        diagnosticos = analisar("total = 4\npritn(total)")

        nome = next(d for d in diagnosticos if d.get("nome") == "pritn")
        self.assertEqual(nome["sugestao"], "print")
        self.assertEqual(nome["linha"], 2)

    def test_function_parameter_is_a_suggestion_candidate(self):
        diagnosticos = analisar("def dobro(numero):\n    return numerro * 2")

        nome = next(d for d in diagnosticos if d.get("nome") == "numerro")
        self.assertEqual(nome["sugestao"], "numero")

    def test_valid_function_and_import_have_no_diagnostics(self):
        codigo = "import math\ndef area(raio):\n    return math.pi * raio ** 2\nprint(area(2))"

        self.assertEqual(analisar(codigo), [])

    def test_missing_function_is_reported(self):
        diagnosticos = analisar("print(42)")

        self.assertIn("Função obrigatória", [d["tipo"] for d in diagnosticos])

    def test_class_method_satisfies_function_requirement(self):
        codigo = "class Exemplo:\n    def valor(self):\n        return 42"

        self.assertNotIn("Função obrigatória", [d["tipo"] for d in analisar(codigo)])

    def test_integer_palindrome_requirements_are_enforced(self):
        regras = {"exige": ["while", "divisao_inteira", "resto"]}
        codigo = "def eh_palindromo(numero):\n    return numero == 0"

        falhas = runner.regras_quebradas(codigo, regras)

        self.assertEqual(falhas, ["usar while", "usar divisão inteira (//)", "usar resto (%)"])

        codigo = (
            "def eh_palindromo(numero):\n"
            "    original = numero\n"
            "    invertido = 0\n"
            "    while numero > 0:\n"
            "        invertido = invertido * 10 + numero % 10\n"
            "        numero //= 10\n"
            "    return original == invertido"
        )
        self.assertEqual(runner.regras_quebradas(codigo, regras), [])


class CorrecaoTests(unittest.TestCase):
    def corrigir(self, codigo, entrada, esperado):
        pedido = {
            "codigo": codigo,
            "teste": {"entrada": entrada, "saida": esperado},
            "opcoes": {},
        }
        return json.loads(runner.corrigir(json.dumps(pedido)))

    def test_correct_solution_passes(self):
        codigo = "def dobro(n):\n    return n * 2\nprint(dobro(int(input())))"

        resultado = self.corrigir(codigo, "4", "8\n")

        self.assertTrue(resultado["ok"])
        self.assertEqual(resultado["saida"], "8\n")

    def test_output_mismatch_reports_first_different_line(self):
        codigo = "def dobro(n):\n    return n * 2\nprint(dobro(int(input())))"

        resultado = self.corrigir(codigo, "4", "9\n")

        self.assertFalse(resultado["ok"])
        self.assertEqual(resultado["diagnostico"]["linha"], 1)
        self.assertEqual(resultado["diagnostico"]["obtido"], "8")

    def test_runtime_error_reports_source_line(self):
        codigo = "def falhar():\n    valores = []\n    print(valores[0])\nfalhar()"

        resultado = self.corrigir(codigo, "", "(vazio)\n")

        self.assertFalse(resultado["ok"])
        self.assertEqual(resultado["diagnostico_erro"]["tipo"], "IndexError")
        self.assertEqual(resultado["diagnostico_erro"]["linha"], 3)
        self.assertIn("IndexError", resultado["erro"])


if __name__ == "__main__":
    unittest.main()
