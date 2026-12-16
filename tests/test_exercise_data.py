import json
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]


def carregar_exercicios():
    fonte = (ROOT / "exercicios.js").read_text(encoding="utf-8")
    prefixo = "window.EXERCICIOS = "
    if not fonte.startswith(prefixo):
        raise ValueError("exercicios.js não começa com a declaração esperada")
    conteudo = fonte[len(prefixo):].strip()
    if conteudo.endswith(";"):
        conteudo = conteudo[:-1]
    return json.loads(conteudo)


class DadosExerciciosTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.exercicios = carregar_exercicios()
        cls.por_id = {ex["id"]: ex for ex in cls.exercicios}

    def test_all_exercises_have_unique_ids_and_test_cases(self):
        self.assertEqual(len(self.exercicios), 92)
        self.assertEqual(len(self.por_id), len(self.exercicios))
        for ex in self.exercicios:
            with self.subTest(exercicio=ex["id"]):
                self.assertTrue(ex["titulo"].strip())
                self.assertTrue(ex["enunciado"].strip())
                self.assertGreaterEqual(len(ex["testes"]), 5)
                for caso in ex["testes"]:
                    self.assertIsInstance(caso.get("saida"), str)
                    self.assertTrue(any(isinstance(caso.get(campo), str) for campo in ("entrada", "chamada")))

    def test_selected_suites_cover_edge_cases(self):
        triangulo = self.por_id["f.triangulo"]["testes"]
        self.assertIn("1", [caso["entrada"] for caso in triangulo])

        inverter = self.por_id["d.inverter"]["testes"]
        self.assertTrue(any("{}" in caso["chamada"] for caso in inverter))
        self.assertTrue(any("'a':1" in caso["chamada"] and "'c':1" in caso["chamada"] for caso in inverter))

        transposta = self.por_id["m.transposta"]["testes"]
        self.assertTrue(any("[[1]]" in caso["chamada"] for caso in transposta))
        self.assertTrue(any("[[1,2,3],[4,5,6]]" in caso["chamada"] for caso in transposta))


if __name__ == "__main__":
    unittest.main()
