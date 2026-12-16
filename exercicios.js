window.EXERCICIOS = [
 {
  "id": "1.1",
  "mod": "Fundamentos",
  "nivel": "Fácil",
  "origem": "prof",
  "titulo": "Dobro de um número",
  "enunciado": "Leia um número inteiro e imprima o número multiplicado por 2.",
  "estilo": "Moodle",
  "modelo": "# Leia com input() e mostre com print()\n",
  "testes": [
   {
    "entrada": "1",
    "saida": "2\n"
   },
   {
    "entrada": "0",
    "saida": "0\n"
   },
   {
    "entrada": "10",
    "saida": "20\n"
   },
   {
    "entrada": "-3",
    "saida": "-6\n"
   },
   {
    "entrada": "7",
    "saida": "14\n"
   },
   {
    "entrada": "-100",
    "saida": "-200\n"
   },
   {
    "entrada": "999999",
    "saida": "1999998\n"
   },
   {
    "entrada": "21",
    "saida": "42\n"
   }
  ],
  "exige": [],
  "proibe": [],
  "regras": [],
  "opcoes": {}
 },
 {
  "id": "1.2",
  "mod": "Fundamentos",
  "nivel": "Fácil",
  "origem": "prof",
  "titulo": "Paridade",
  "enunciado": "Leia um inteiro e imprima True se for par ou False se for ímpar.",
  "estilo": "Moodle",
  "modelo": "# Leia com input() e mostre com print()\n",
  "testes": [
   {
    "entrada": "1",
    "saida": "False\n"
   },
   {
    "entrada": "0",
    "saida": "True\n"
   },
   {
    "entrada": "10",
    "saida": "True\n"
   },
   {
    "entrada": "-3",
    "saida": "False\n"
   },
   {
    "entrada": "-8",
    "saida": "True\n"
   },
   {
    "entrada": "77",
    "saida": "False\n"
   },
   {
    "entrada": "1000001",
    "saida": "False\n"
   },
   {
    "entrada": "2",
    "saida": "True\n"
   }
  ],
  "exige": [],
  "proibe": [],
  "regras": [],
  "opcoes": {}
 },
 {
  "id": "f.soma-n",
  "mod": "Fundamentos",
  "nivel": "Fácil",
  "origem": "novo",
  "titulo": "Soma de 1 até N",
  "enunciado": "Leia um inteiro n ≥ 0 e imprima 1 + 2 + ... + n.",
  "estilo": "Moodle",
  "modelo": "# Leia com input() e mostre com print()\n",
  "testes": [
   {
    "entrada": "5",
    "saida": "15\n"
   },
   {
    "entrada": "1",
    "saida": "1\n"
   },
   {
    "entrada": "0",
    "saida": "0\n"
   },
   {
    "entrada": "10",
    "saida": "55\n"
   },
   {
    "entrada": "100",
    "saida": "5050\n"
   },
   {
    "entrada": "3",
    "saida": "6\n"
   },
   {
    "entrada": "1000",
    "saida": "500500\n"
   }
  ],
  "exige": [
   "for"
  ],
  "proibe": [
   "sum"
  ],
  "regras": [
   "Use for.",
   "Não use: sum."
  ],
  "opcoes": {}
 },
 {
  "id": "f.tabuada",
  "mod": "Fundamentos",
  "nivel": "Fácil",
  "origem": "novo",
  "titulo": "Tabuada",
  "enunciado": "Leia um inteiro n e imprima a tabuada de 1 a 10, uma linha por resultado, no formato  7 x 1 = 7",
  "estilo": "Moodle",
  "modelo": "# Leia com input() e mostre com print()\n",
  "testes": [
   {
    "entrada": "7",
    "saida": "7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35\n7 x 6 = 42\n7 x 7 = 49\n7 x 8 = 56\n7 x 9 = 63\n7 x 10 = 70\n"
   },
   {
    "entrada": "1",
    "saida": "1 x 1 = 1\n1 x 2 = 2\n1 x 3 = 3\n1 x 4 = 4\n1 x 5 = 5\n1 x 6 = 6\n1 x 7 = 7\n1 x 8 = 8\n1 x 9 = 9\n1 x 10 = 10\n"
   },
   {
    "entrada": "0",
    "saida": "0 x 1 = 0\n0 x 2 = 0\n0 x 3 = 0\n0 x 4 = 0\n0 x 5 = 0\n0 x 6 = 0\n0 x 7 = 0\n0 x 8 = 0\n0 x 9 = 0\n0 x 10 = 0\n"
   },
   {
    "entrada": "12",
    "saida": "12 x 1 = 12\n12 x 2 = 24\n12 x 3 = 36\n12 x 4 = 48\n12 x 5 = 60\n12 x 6 = 72\n12 x 7 = 84\n12 x 8 = 96\n12 x 9 = 108\n12 x 10 = 120\n"
   },
   {
    "entrada": "-3",
    "saida": "-3 x 1 = -3\n-3 x 2 = -6\n-3 x 3 = -9\n-3 x 4 = -12\n-3 x 5 = -15\n-3 x 6 = -18\n-3 x 7 = -21\n-3 x 8 = -24\n-3 x 9 = -27\n-3 x 10 = -30\n"
   },
   {
    "entrada": "9",
    "saida": "9 x 1 = 9\n9 x 2 = 18\n9 x 3 = 27\n9 x 4 = 36\n9 x 5 = 45\n9 x 6 = 54\n9 x 7 = 63\n9 x 8 = 72\n9 x 9 = 81\n9 x 10 = 90\n"
   }
  ],
  "exige": [
   "for"
  ],
  "proibe": [],
  "regras": [
   "Use for."
  ],
  "opcoes": {}
 },
 {
  "id": "f.fatorial",
  "mod": "Fundamentos",
  "nivel": "Fácil",
  "origem": "novo",
  "titulo": "Fatorial com while",
  "enunciado": "Leia n ≥ 0 e imprima n! (lembre que 0! = 1).",
  "estilo": "Moodle",
  "modelo": "# Leia com input() e mostre com print()\n",
  "testes": [
   {
    "entrada": "5",
    "saida": "120\n"
   },
   {
    "entrada": "0",
    "saida": "1\n"
   },
   {
    "entrada": "1",
    "saida": "1\n"
   },
   {
    "entrada": "3",
    "saida": "6\n"
   },
   {
    "entrada": "7",
    "saida": "5040\n"
   },
   {
    "entrada": "10",
    "saida": "3628800\n"
   },
   {
    "entrada": "20",
    "saida": "2432902008176640000\n"
   }
  ],
  "exige": [
   "while"
  ],
  "proibe": [
   ".factorial",
   "factorial"
  ],
  "regras": [
   "Use while.",
   "Não use: factorial, factorial."
  ],
  "opcoes": {}
 },
 {
  "id": "f.sentinela",
  "mod": "Fundamentos",
  "nivel": "Fácil",
  "origem": "novo",
  "titulo": "Somar até digitar zero",
  "enunciado": "Leia inteiros, um por linha, até aparecer 0. Imprima a soma e a quantidade de números lidos (sem contar o zero), separadas por espaço.",
  "estilo": "Moodle",
  "modelo": "# Leia com input() e mostre com print()\n",
  "testes": [
   {
    "entrada": "3\n4\n5\n0",
    "saida": "12 3\n"
   },
   {
    "entrada": "0",
    "saida": "0 0\n"
   },
   {
    "entrada": "10\n0",
    "saida": "10 1\n"
   },
   {
    "entrada": "-1\n1\n0",
    "saida": "0 2\n"
   },
   {
    "entrada": "2\n2\n2\n2\n0",
    "saida": "8 4\n"
   },
   {
    "entrada": "100\n-50\n0",
    "saida": "50 2\n"
   },
   {
    "entrada": "7\n8\n0",
    "saida": "15 2\n"
   }
  ],
  "exige": [
   "while"
  ],
  "proibe": [],
  "regras": [
   "Use while."
  ],
  "opcoes": {}
 },
 {
  "id": "f.digitos",
  "mod": "Fundamentos",
  "nivel": "Fácil",
  "origem": "novo",
  "titulo": "Soma dos dígitos",
  "enunciado": "Leia um inteiro não negativo e imprima a soma dos seus dígitos. Resolva com contas (% e //), sem transformar em string depois de ler.",
  "estilo": "Moodle",
  "modelo": "# Leia com input() e mostre com print()\n",
  "testes": [
   {
    "entrada": "123",
    "saida": "6\n"
   },
   {
    "entrada": "0",
    "saida": "0\n"
   },
   {
    "entrada": "9",
    "saida": "9\n"
   },
   {
    "entrada": "1000",
    "saida": "1\n"
   },
   {
    "entrada": "99999",
    "saida": "45\n"
   },
   {
    "entrada": "4050",
    "saida": "9\n"
   },
   {
    "entrada": "87654321",
    "saida": "36\n"
   }
  ],
  "exige": [
   "while"
  ],
  "proibe": [
   "str",
   "sum"
  ],
  "regras": [
   "Use while.",
   "Não use: str, sum."
  ],
  "opcoes": {}
 },
 {
  "id": "f.pares",
  "mod": "Fundamentos",
  "nivel": "Fácil",
  "origem": "novo",
  "titulo": "Pares de um intervalo",
  "enunciado": "Leia a e b (duas linhas, a ≤ b). Imprima a lista dos números pares de a até b, inclusive.",
  "estilo": "Moodle",
  "modelo": "# Leia com input() e mostre com print()\n",
  "testes": [
   {
    "entrada": "1\n10",
    "saida": "[2, 4, 6, 8, 10]\n"
   },
   {
    "entrada": "2\n2",
    "saida": "[2]\n"
   },
   {
    "entrada": "3\n3",
    "saida": "[]\n"
   },
   {
    "entrada": "-5\n5",
    "saida": "[-4, -2, 0, 2, 4]\n"
   },
   {
    "entrada": "0\n8",
    "saida": "[0, 2, 4, 6, 8]\n"
   },
   {
    "entrada": "11\n19",
    "saida": "[12, 14, 16, 18]\n"
   },
   {
    "entrada": "7\n8",
    "saida": "[8]\n"
   }
  ],
  "exige": [
   "for"
  ],
  "proibe": [],
  "regras": [
   "Use for."
  ],
  "opcoes": {}
 },
 {
  "id": "f.primo",
  "mod": "Fundamentos",
  "nivel": "Médio",
  "origem": "novo",
  "titulo": "Número primo",
  "enunciado": "Leia um inteiro n e imprima True se for primo, senão False.",
  "estilo": "Moodle",
  "modelo": "# Leia com input() e mostre com print()\n",
  "testes": [
   {
    "entrada": "7",
    "saida": "True\n"
   },
   {
    "entrada": "1",
    "saida": "False\n"
   },
   {
    "entrada": "2",
    "saida": "True\n"
   },
   {
    "entrada": "4",
    "saida": "False\n"
   },
   {
    "entrada": "0",
    "saida": "False\n"
   },
   {
    "entrada": "97",
    "saida": "True\n"
   },
   {
    "entrada": "100",
    "saida": "False\n"
   },
   {
    "entrada": "561",
    "saida": "False\n"
   },
   {
    "entrada": "7919",
    "saida": "True\n"
   },
   {
    "entrada": "-5",
    "saida": "False\n"
   }
  ],
  "exige": [],
  "proibe": [],
  "regras": [],
  "opcoes": {}
 },
 {
  "id": "f.primos-ate",
  "mod": "Fundamentos",
  "nivel": "Médio",
  "origem": "novo",
  "titulo": "Primos até N",
  "enunciado": "Leia n e imprima a lista de todos os primos menores ou iguais a n.",
  "estilo": "Moodle",
  "modelo": "# Leia com input() e mostre com print()\n",
  "testes": [
   {
    "entrada": "10",
    "saida": "[2, 3, 5, 7]\n"
   },
   {
    "entrada": "1",
    "saida": "[]\n"
   },
   {
    "entrada": "2",
    "saida": "[2]\n"
   },
   {
    "entrada": "30",
    "saida": "[2, 3, 5, 7, 11, 13, 17, 19, 23, 29]\n"
   },
   {
    "entrada": "100",
    "saida": "[2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97]\n"
   },
   {
    "entrada": "0",
    "saida": "[]\n"
   },
   {
    "entrada": "13",
    "saida": "[2, 3, 5, 7, 11, 13]\n"
   }
  ],
  "exige": [
   "for"
  ],
  "proibe": [],
  "regras": [
   "Use for."
  ],
  "opcoes": {}
 },
 {
  "id": "f.triangulo",
  "mod": "Fundamentos",
  "nivel": "Médio",
  "origem": "novo",
  "titulo": "Triângulo de asteriscos",
  "enunciado": "Leia h ≥ 1 e desenhe um triângulo de altura h alinhado à direita: a linha i tem (h - i) espaços seguidos de i asteriscos.",
  "estilo": "Moodle",
  "modelo": "# Leia com input() e mostre com print()\n",
  "testes": [
   {
    "entrada": "3",
    "saida": "  *\n **\n***\n"
   },
   {
    "entrada": "1",
    "saida": "*\n"
   },
   {
    "entrada": "2",
    "saida": " *\n**\n"
   },
   {
    "entrada": "5",
    "saida": "    *\n   **\n  ***\n ****\n*****\n"
   },
   {
    "entrada": "8",
    "saida": "       *\n      **\n     ***\n    ****\n   *****\n  ******\n *******\n********\n"
   }
  ],
  "exige": [
   "for"
  ],
  "proibe": [],
  "regras": [
   "Use for."
  ],
  "opcoes": {}
 },
 {
  "id": "f.collatz",
  "mod": "Fundamentos",
  "nivel": "Médio",
  "origem": "novo",
  "titulo": "Sequência de Collatz",
  "enunciado": "Leia n ≥ 1. Enquanto n ≠ 1: se par, n = n // 2; senão n = 3n + 1. Imprima a lista com todos os valores, do n inicial até 1.",
  "estilo": "Moodle",
  "modelo": "# Leia com input() e mostre com print()\n",
  "testes": [
   {
    "entrada": "6",
    "saida": "[6, 3, 10, 5, 16, 8, 4, 2, 1]\n"
   },
   {
    "entrada": "1",
    "saida": "[1]\n"
   },
   {
    "entrada": "2",
    "saida": "[2, 1]\n"
   },
   {
    "entrada": "7",
    "saida": "[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1]\n"
   },
   {
    "entrada": "16",
    "saida": "[16, 8, 4, 2, 1]\n"
   },
   {
    "entrada": "27",
    "saida": "[27, 82, 41, 124, 62, 31, 94, 47, 142, 71, 214, 107, 322, 161, 484, 242, 121, 364, 182, 91, 274, 137, 412, 206, 103, 310, 155, 466, 233, 700, 350, 175, 526, 263, 790, 395, 1186, 593, 1780, 890, 445, 1336, 668, 334, 167, 502, 251, 754, 377, 1132, 566, 283, 850, 425, 1276, 638, 319, 958, 479, 1438, 719, 2158, 1079, 3238, 1619, 4858, 2429, 7288, 3644, 1822, 911, 2734, 1367, 4102, 2051, 6154, 3077, 9232, 4616, 2308, 1154, 577, 1732, 866, 433, 1300, 650, 325, 976, 488, 244, 122, 61, 184, 92, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1]\n"
   },
   {
    "entrada": "19",
    "saida": "[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1]\n"
   }
  ],
  "exige": [
   "while"
  ],
  "proibe": [],
  "regras": [
   "Use while."
  ],
  "opcoes": {}
 },
 {
  "id": "f.mdc",
  "mod": "Fundamentos",
  "nivel": "Médio",
  "origem": "novo",
  "titulo": "MDC (Euclides)",
  "enunciado": "Leia dois inteiros positivos (duas linhas) e imprima o máximo divisor comum usando o algoritmo de Euclides.",
  "estilo": "Moodle",
  "modelo": "# Leia com input() e mostre com print()\n",
  "testes": [
   {
    "entrada": "12\n18",
    "saida": "6\n"
   },
   {
    "entrada": "7\n13",
    "saida": "1\n"
   },
   {
    "entrada": "100\n10",
    "saida": "10\n"
   },
   {
    "entrada": "10\n100",
    "saida": "10\n"
   },
   {
    "entrada": "1\n999",
    "saida": "1\n"
   },
   {
    "entrada": "270\n192",
    "saida": "6\n"
   },
   {
    "entrada": "48\n48",
    "saida": "48\n"
   }
  ],
  "exige": [
   "while"
  ],
  "proibe": [
   ".gcd",
   "gcd"
  ],
  "regras": [
   "Use while.",
   "Não use: gcd, gcd."
  ],
  "opcoes": {}
 },
 {
  "id": "f.saque",
  "mod": "Fundamentos",
  "nivel": "Médio",
  "origem": "novo",
  "titulo": "Caixa eletrônico",
  "enunciado": "Leia um valor inteiro em reais. Imprima uma lista de tuplas (nota, quantidade) usando o menor número de notas de 100, 50, 20, 10, 5, 2 e 1. Inclua só as notas usadas, da maior para a menor.",
  "estilo": "Moodle",
  "modelo": "# Leia com input() e mostre com print()\n",
  "testes": [
   {
    "entrada": "188",
    "saida": "[(100, 1), (50, 1), (20, 1), (10, 1), (5, 1), (2, 1), (1, 1)]\n"
   },
   {
    "entrada": "1",
    "saida": "[(1, 1)]\n"
   },
   {
    "entrada": "100",
    "saida": "[(100, 1)]\n"
   },
   {
    "entrada": "0",
    "saida": "[]\n"
   },
   {
    "entrada": "37",
    "saida": "[(20, 1), (10, 1), (5, 1), (2, 1)]\n"
   },
   {
    "entrada": "999",
    "saida": "[(100, 9), (50, 1), (20, 2), (5, 1), (2, 2)]\n"
   },
   {
    "entrada": "260",
    "saida": "[(100, 2), (50, 1), (10, 1)]\n"
   }
  ],
  "exige": [
   "for"
  ],
  "proibe": [],
  "regras": [
   "Use for."
  ],
  "opcoes": {}
 },
 {
  "id": "2.3",
  "mod": "Fundamentos",
  "nivel": "Médio",
  "origem": "prof",
  "titulo": "Sequência de Fibonacci",
  "enunciado": "Leia n ≥ 0. Crie uma lista com os números de Fibonacci até n (inclusive). Imprima a lista e a soma dos elementos, na mesma linha.",
  "estilo": "Moodle",
  "modelo": "# Leia com input() e mostre com print()\n",
  "testes": [
   {
    "entrada": "1",
    "saida": "[0, 1, 1] 2\n"
   },
   {
    "entrada": "0",
    "saida": "[0] 0\n"
   },
   {
    "entrada": "9",
    "saida": "[0, 1, 1, 2, 3, 5, 8] 20\n"
   },
   {
    "entrada": "2",
    "saida": "[0, 1, 1, 2] 4\n"
   },
   {
    "entrada": "13",
    "saida": "[0, 1, 1, 2, 3, 5, 8, 13] 33\n"
   },
   {
    "entrada": "34",
    "saida": "[0, 1, 1, 2, 3, 5, 8, 13, 21, 34] 88\n"
   },
   {
    "entrada": "100",
    "saida": "[0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89] 232\n"
   },
   {
    "entrada": "4",
    "saida": "[0, 1, 1, 2, 3] 7\n"
   }
  ],
  "exige": [],
  "proibe": [],
  "regras": [],
  "opcoes": {}
 },
 {
  "id": "3.4",
  "mod": "Fundamentos",
  "nivel": "Médio",
  "origem": "prof",
  "titulo": "Série matemática",
  "enunciado": "Calcule S = Σ (i=1 até n) (-1)^(c+i) · (1 + a·i) / (3 · b^i).\nLeia uma tupla (n, a, b, c) de inteiros positivos, faça uma função para o cálculo e imprima com 3 casas decimais.",
  "estilo": "Moodle",
  "modelo": "# Leia com input() e mostre com print()\n",
  "testes": [
   {
    "entrada": "(1, 1, 1, 1)",
    "saida": "0.667\n"
   },
   {
    "entrada": "(3, 2, 2, 1)",
    "saida": "0.375\n"
   },
   {
    "entrada": "(5, 1, 3, 2)",
    "saida": "-0.148\n"
   },
   {
    "entrada": "(10, 4, 2, 3)",
    "saida": "0.403\n"
   },
   {
    "entrada": "(1, 5, 5, 2)",
    "saida": "-0.400\n"
   },
   {
    "entrada": "(8, 3, 1, 1)",
    "saida": "-4.000\n"
   },
   {
    "entrada": "(20, 2, 2, 2)",
    "saida": "-0.259\n"
   }
  ],
  "exige": [],
  "proibe": [],
  "regras": [
   "Faça uma função para calcular a série."
  ],
  "opcoes": {}
 },
 {
  "id": "2.1",
  "mod": "Funções",
  "nivel": "Médio",
  "origem": "prof",
  "titulo": "Dígitos e inversão",
  "enunciado": "Faça uma função que retorna o número de dígitos de um inteiro não negativo e outra que o inverte (127 → 721). Leia uma vez e imprima a lista [nº de dígitos, número invertido].",
  "estilo": "Moodle",
  "modelo": "# Leia com input() e mostre com print()\n",
  "testes": [
   {
    "entrada": "12345",
    "saida": "[5, 54321]\n"
   },
   {
    "entrada": "2",
    "saida": "[1, 2]\n"
   },
   {
    "entrada": "10",
    "saida": "[2, 1]\n"
   },
   {
    "entrada": "0",
    "saida": "[1, 0]\n"
   },
   {
    "entrada": "1000",
    "saida": "[4, 1]\n"
   },
   {
    "entrada": "987654",
    "saida": "[6, 456789]\n"
   },
   {
    "entrada": "1221",
    "saida": "[4, 1221]\n"
   }
  ],
  "exige": [],
  "proibe": [],
  "regras": [
   "Use duas funções."
  ],
  "opcoes": {}
 },
 {
  "id": "4.1",
  "mod": "Funções",
  "nivel": "Médio",
  "origem": "prof",
  "titulo": "Fibonacci lazy (gerador)",
  "enunciado": "Faça uma função geradora f_lazy_fibonacci() com a sequência infinita. Mantenha o trecho que já está no editor.",
  "estilo": "Moodle",
  "modelo": "def f_lazy_fibonacci():\n    pass\n\n\nn = int(input())\nfor i, x in enumerate(f_lazy_fibonacci()):\n    if i >= n: break\n    print(x, end=' ')\n",
  "testes": [
   {
    "entrada": "1",
    "saida": "0 "
   },
   {
    "entrada": "2",
    "saida": "0 1 "
   },
   {
    "entrada": "9",
    "saida": "0 1 1 2 3 5 8 13 21 "
   },
   {
    "entrada": "19",
    "saida": "0 1 1 2 3 5 8 13 21 34 55 89 144 233 377 610 987 1597 2584 "
   },
   {
    "entrada": "5",
    "saida": "0 1 1 2 3 "
   },
   {
    "entrada": "30",
    "saida": "0 1 1 2 3 5 8 13 21 34 55 89 144 233 377 610 987 1597 2584 4181 6765 10946 17711 28657 46368 75025 121393 196418 317811 514229 "
   },
   {
    "entrada": "50",
    "saida": "0 1 1 2 3 5 8 13 21 34 55 89 144 233 377 610 987 1597 2584 4181 6765 10946 17711 28657 46368 75025 121393 196418 317811 514229 832040 1346269 2178309 3524578 5702887 9227465 14930352 24157817 39088169 63245986 102334155 165580141 267914296 433494437 701408733 1134903170 1836311903 2971215073 4807526976 7778742049 "
   }
  ],
  "exige": [
   "yield"
  ],
  "proibe": [],
  "regras": [
   "Use um gerador (yield)."
  ],
  "opcoes": {}
 },
 {
  "id": "fn.media",
  "mod": "Funções",
  "nivel": "Fácil",
  "origem": "novo",
  "titulo": "Média com *args",
  "enunciado": "Retorne a média de quantos números forem passados. Sem argumentos, retorne 0.",
  "estilo": "LeetCode",
  "modelo": "def media(*numeros):\n    pass\n",
  "testes": [
   {
    "chamada": "print(repr(media(2,4)))",
    "saida": "3.0\n"
   },
   {
    "chamada": "print(repr(media(10)))",
    "saida": "10.0\n"
   },
   {
    "chamada": "print(repr(media()))",
    "saida": "0\n"
   },
   {
    "chamada": "print(repr(media(1,2,3,4)))",
    "saida": "2.5\n"
   },
   {
    "chamada": "print(repr(media(-5,5)))",
    "saida": "0.0\n"
   },
   {
    "chamada": "print(repr(media(7,8,8)))",
    "saida": "7.666666666666667\n"
   }
  ],
  "exige": [],
  "proibe": [],
  "regras": [],
  "opcoes": {
   "numerico": true
  }
 },
 {
  "id": "fn.potencia",
  "mod": "Funções",
  "nivel": "Fácil",
  "origem": "novo",
  "titulo": "Potência sem **",
  "enunciado": "Retorne base elevada a exp (exp ≥ 0) usando um laço, sem ** e sem pow. Se exp não for informado, use 2.",
  "estilo": "LeetCode",
  "modelo": "def potencia(base, exp=2):\n    pass\n",
  "testes": [
   {
    "chamada": "print(repr(potencia(3)))",
    "saida": "9\n"
   },
   {
    "chamada": "print(repr(potencia(2,10)))",
    "saida": "1024\n"
   },
   {
    "chamada": "print(repr(potencia(5,0)))",
    "saida": "1\n"
   },
   {
    "chamada": "print(repr(potencia(-2,3)))",
    "saida": "-8\n"
   },
   {
    "chamada": "print(repr(potencia(7,1)))",
    "saida": "7\n"
   },
   {
    "chamada": "print(repr(potencia(0,4)))",
    "saida": "0\n"
   },
   {
    "chamada": "print(repr(potencia(base=4, exp=3)))",
    "saida": "64\n"
   }
  ],
  "exige": [
   "for"
  ],
  "proibe": [
   "pow",
   ".pow"
  ],
  "regras": [
   "Use for.",
   "Não use: pow, pow."
  ],
  "opcoes": {}
 },
 {
  "id": "fn.minmax",
  "mod": "Funções",
  "nivel": "Fácil",
  "origem": "novo",
  "titulo": "Retorno múltiplo",
  "enunciado": "Retorne a tupla (soma, média, quantidade de positivos) de uma lista não vazia.",
  "estilo": "LeetCode",
  "modelo": "def resumo(lista):\n    pass\n",
  "testes": [
   {
    "chamada": "print(repr(resumo([1,2,3])))",
    "saida": "(6, 2.0, 3)\n"
   },
   {
    "chamada": "print(repr(resumo([-1,-2])))",
    "saida": "(-3, -1.5, 0)\n"
   },
   {
    "chamada": "print(repr(resumo([0])))",
    "saida": "(0, 0.0, 0)\n"
   },
   {
    "chamada": "print(repr(resumo([10,-10,5])))",
    "saida": "(5, 1.6666666666666667, 2)\n"
   },
   {
    "chamada": "print(repr(resumo([4,4,4,4])))",
    "saida": "(16, 4.0, 4)\n"
   },
   {
    "chamada": "print(repr(resumo([2.5,3.5])))",
    "saida": "(6.0, 3.0, 2)\n"
   }
  ],
  "exige": [],
  "proibe": [],
  "regras": [],
  "opcoes": {
   "numerico": true
  }
 },
 {
  "id": "fn.aplicar",
  "mod": "Funções",
  "nivel": "Médio",
  "origem": "novo",
  "titulo": "Função como argumento",
  "enunciado": "Retorne uma nova lista aplicando f a cada elemento que satisfaça o filtro p. Sem usar map nem filter.",
  "estilo": "LeetCode",
  "modelo": "def aplicar(lista, f, p):\n    pass\n",
  "testes": [
   {
    "chamada": "print(repr(aplicar([1,2,3,4], lambda x:x*x, lambda x:x%2==0)))",
    "saida": "[4, 16]\n"
   },
   {
    "chamada": "print(repr(aplicar([], str, bool)))",
    "saida": "[]\n"
   },
   {
    "chamada": "print(repr(aplicar([1,2,3], str, lambda x:True)))",
    "saida": "['1', '2', '3']\n"
   },
   {
    "chamada": "print(repr(aplicar([-1,0,1], abs, lambda x:x<0)))",
    "saida": "[1]\n"
   },
   {
    "chamada": "print(repr(aplicar(['a','bb','ccc'], len, lambda s:len(s)>1)))",
    "saida": "[2, 3]\n"
   },
   {
    "chamada": "print(repr(aplicar([5,6], lambda x:x+1, lambda x:False)))",
    "saida": "[]\n"
   }
  ],
  "exige": [],
  "proibe": [
   "map",
   "filter"
  ],
  "regras": [
   "Não use: map, filter."
  ],
  "opcoes": {}
 },
 {
  "id": "fn.compor",
  "mod": "Funções",
  "nivel": "Médio",
  "origem": "novo",
  "titulo": "Composição de funções",
  "enunciado": "Retorne uma nova função h tal que h(x) = f(g(x)).",
  "estilo": "LeetCode",
  "modelo": "def compor(f, g):\n    pass\n",
  "testes": [
   {
    "chamada": "h = compor(abs, lambda x:x-10)\nprint(repr(h(3)))",
    "saida": "7\n"
   },
   {
    "chamada": "h = compor(str, len)\nprint(repr(h('abc')))",
    "saida": "'3'\n"
   },
   {
    "chamada": "h = compor(lambda x:x*2, lambda x:x+1)\nprint(repr(h(5)))",
    "saida": "12\n"
   },
   {
    "chamada": "h = compor(lambda x:x+1, lambda x:x*2)\nprint(repr(h(5)))",
    "saida": "11\n"
   },
   {
    "chamada": "h = compor(sum, sorted)\nprint(repr(h([3,1,2])))",
    "saida": "6\n"
   },
   {
    "chamada": "h = compor(len, str)\nprint(repr(h(12345)))",
    "saida": "5\n"
   }
  ],
  "exige": [],
  "proibe": [],
  "regras": [],
  "opcoes": {}
 },
 {
  "id": "fn.validar",
  "mod": "Funções",
  "nivel": "Médio",
  "origem": "novo",
  "titulo": "Validador de senha",
  "enunciado": "Retorne True se a senha tiver pelo menos 8 caracteres, uma maiúscula, uma minúscula, um dígito e nenhum espaço. Sugestão: uma função para cada regra.",
  "estilo": "LeetCode",
  "modelo": "def senha_forte(s):\n    pass\n",
  "testes": [
   {
    "chamada": "print(repr(senha_forte('Abcdef12')))",
    "saida": "True\n"
   },
   {
    "chamada": "print(repr(senha_forte('abcdefgh')))",
    "saida": "False\n"
   },
   {
    "chamada": "print(repr(senha_forte('ABCDEF12')))",
    "saida": "False\n"
   },
   {
    "chamada": "print(repr(senha_forte('Ab1')))",
    "saida": "False\n"
   },
   {
    "chamada": "print(repr(senha_forte('Abc def12')))",
    "saida": "False\n"
   },
   {
    "chamada": "print(repr(senha_forte('Senha123')))",
    "saida": "True\n"
   },
   {
    "chamada": "print(repr(senha_forte('12345678')))",
    "saida": "False\n"
   },
   {
    "chamada": "print(repr(senha_forte('aB3$%&*()')))",
    "saida": "True\n"
   }
  ],
  "exige": [],
  "proibe": [],
  "regras": [],
  "opcoes": {}
 },
 {
  "id": "fn.contador",
  "mod": "Funções",
  "nivel": "Médio",
  "origem": "novo",
  "titulo": "Fábrica de contadores",
  "enunciado": "Retorne uma função que, a cada chamada, devolve o próximo número, começando em inicio.",
  "estilo": "LeetCode",
  "modelo": "def criar_contador(inicio=0):\n    pass\n",
  "testes": [
   {
    "chamada": "c = criar_contador()\nd = criar_contador()\nprint(c(), c(), c(), d())",
    "saida": "0 1 2 0\n"
   },
   {
    "chamada": "c = criar_contador(5)\nd = criar_contador(5)\nprint(c(), c(), c(), d())",
    "saida": "5 6 7 5\n"
   },
   {
    "chamada": "c = criar_contador(-1)\nd = criar_contador(-1)\nprint(c(), c(), c(), d())",
    "saida": "-1 0 1 -1\n"
   },
   {
    "chamada": "c = criar_contador(100)\nd = criar_contador(100)\nprint(c(), c(), c(), d())",
    "saida": "100 101 102 100\n"
   },
   {
    "chamada": "c = criar_contador(0)\nd = criar_contador(0)\nprint(c(), c(), c(), d())",
    "saida": "0 1 2 0\n"
   },
   {
    "chamada": "c = criar_contador(7)\nd = criar_contador(7)\nprint(c(), c(), c(), d())",
    "saida": "7 8 9 7\n"
   }
  ],
  "exige": [],
  "proibe": [],
  "regras": [],
  "opcoes": {}
 },
 {
  "id": "fn.gerador-pares",
  "mod": "Funções",
  "nivel": "Médio",
  "origem": "novo",
  "titulo": "Gerador de múltiplos",
  "enunciado": "Crie um gerador que produz infinitamente os múltiplos de n: n, 2n, 3n, ...",
  "estilo": "LeetCode",
  "modelo": "def multiplos(n):\n    pass\n",
  "testes": [
   {
    "chamada": "g = multiplos(3)\nprint([next(g) for _ in range(4)])",
    "saida": "[3, 6, 9, 12]\n"
   },
   {
    "chamada": "g = multiplos(1)\nprint([next(g) for _ in range(5)])",
    "saida": "[1, 2, 3, 4, 5]\n"
   },
   {
    "chamada": "g = multiplos(10)\nprint([next(g) for _ in range(3)])",
    "saida": "[10, 20, 30]\n"
   },
   {
    "chamada": "g = multiplos(-2)\nprint([next(g) for _ in range(4)])",
    "saida": "[-2, -4, -6, -8]\n"
   },
   {
    "chamada": "g = multiplos(7)\nprint([next(g) for _ in range(1)])",
    "saida": "[7]\n"
   },
   {
    "chamada": "g = multiplos(5)\nprint([next(g) for _ in range(100)])",
    "saida": "[5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100, 105, 110, 115, 120, 125, 130, 135, 140, 145, 150, 155, 160, 165, 170, 175, 180, 185, 190, 195, 200, 205, 210, 215, 220, 225, 230, 235, 240, 245, 250, 255, 260, 265, 270, 275, 280, 285, 290, 295, 300, 305, 310, 315, 320, 325, 330, 335, 340, 345, 350, 355, 360, 365, 370, 375, 380, 385, 390, 395, 400, 405, 410, 415, 420, 425, 430, 435, 440, 445, 450, 455, 460, 465, 470, 475, 480, 485, 490, 495, 500]\n"
   }
  ],
  "exige": [
   "yield"
  ],
  "proibe": [],
  "regras": [
   "Use um gerador (yield)."
  ],
  "opcoes": {}
 },
 {
  "id": "1.3",
  "mod": "Strings",
  "nivel": "Fácil",
  "origem": "prof",
  "titulo": "String ao contrário",
  "enunciado": "Leia uma string e imprima ao contrário.",
  "estilo": "Moodle",
  "modelo": "# Leia com input() e mostre com print()\n",
  "testes": [
   {
    "entrada": "luidi",
    "saida": "idiul\n"
   },
   {
    "entrada": "Alg.",
    "saida": ".glA\n"
   },
   {
    "entrada": "isso e muito chato",
    "saida": "otahc otium e ossi\n"
   },
   {
    "entrada": "a",
    "saida": "a\n"
   },
   {
    "entrada": "ab",
    "saida": "ba\n"
   },
   {
    "entrada": "radar",
    "saida": "radar\n"
   },
   {
    "entrada": "Python 3.12",
    "saida": "21.3 nohtyP\n"
   }
  ],
  "exige": [],
  "proibe": [],
  "regras": [],
  "opcoes": {}
 },
 {
  "id": "s.vogais",
  "mod": "Strings",
  "nivel": "Fácil",
  "origem": "novo",
  "titulo": "Vogais e consoantes",
  "enunciado": "Leia uma frase sem acentos. Imprima a quantidade de vogais e a de consoantes, separadas por espaço. Espaços, dígitos e símbolos não contam.",
  "estilo": "Moodle",
  "modelo": "# Leia com input() e mostre com print()\n",
  "testes": [
   {
    "entrada": "banana",
    "saida": "3 3\n"
   },
   {
    "entrada": "Engenharia de Computacao",
    "saida": "11 11\n"
   },
   {
    "entrada": "xyz",
    "saida": "0 3\n"
   },
   {
    "entrada": "AEIOU",
    "saida": "5 0\n"
   },
   {
    "entrada": "123 !?",
    "saida": "0 0\n"
   },
   {
    "entrada": "a b c d e",
    "saida": "2 3\n"
   },
   {
    "entrada": "UFRJ 2026",
    "saida": "1 3\n"
   }
  ],
  "exige": [
   "for"
  ],
  "proibe": [],
  "regras": [
   "Use for."
  ],
  "opcoes": {}
 },
 {
  "id": "s.palindromo",
  "mod": "Strings",
  "nivel": "Fácil",
  "origem": "novo",
  "titulo": "Frase palíndroma",
  "enunciado": "Leia uma frase sem acentos. Imprima True se for palíndromo, ignorando espaços, pontuação e maiúsculas.",
  "estilo": "Moodle",
  "modelo": "# Leia com input() e mostre com print()\n",
  "testes": [
   {
    "entrada": "arara",
    "saida": "True\n"
   },
   {
    "entrada": "A sacada da casa",
    "saida": "True\n"
   },
   {
    "entrada": "Socorram me, subi no onibus em Marrocos!",
    "saida": "True\n"
   },
   {
    "entrada": "python",
    "saida": "False\n"
   },
   {
    "entrada": "ab",
    "saida": "False\n"
   },
   {
    "entrada": "a",
    "saida": "True\n"
   },
   {
    "entrada": "12321",
    "saida": "True\n"
   },
   {
    "entrada": "1231",
    "saida": "False\n"
   }
  ],
  "exige": [],
  "proibe": [],
  "regras": [],
  "opcoes": {}
 },
 {
  "id": "s.inverter-while",
  "mod": "Strings",
  "nivel": "Fácil",
  "origem": "novo",
  "titulo": "Inverter sem atalhos",
  "enunciado": "Leia uma string e imprima invertida usando while, sem [::-1] e sem reversed.",
  "estilo": "Moodle",
  "modelo": "# Leia com input() e mostre com print()\n",
  "testes": [
   {
    "entrada": "computador",
    "saida": "rodatupmoc\n"
   },
   {
    "entrada": "UFRJ",
    "saida": "JRFU\n"
   },
   {
    "entrada": "a",
    "saida": "a\n"
   },
   {
    "entrada": "ola mundo",
    "saida": "odnum alo\n"
   },
   {
    "entrada": "12345",
    "saida": "54321\n"
   },
   {
    "entrada": "ab cd ef",
    "saida": "fe dc ba\n"
   }
  ],
  "exige": [
   "while"
  ],
  "proibe": [
   "[::-1]",
   "reversed"
  ],
  "regras": [
   "Use while.",
   "Não use: [::-1], reversed."
  ],
  "opcoes": {}
 },
 {
  "id": "s.iniciais",
  "mod": "Strings",
  "nivel": "Fácil",
  "origem": "novo",
  "titulo": "Iniciais do nome",
  "enunciado": "Leia um nome completo e imprima as iniciais em maiúsculas, cada uma seguida de ponto. Ignore as palavras de, da, do, das, dos e e.",
  "estilo": "Moodle",
  "modelo": "# Leia com input() e mostre com print()\n",
  "testes": [
   {
    "entrada": "maria da silva",
    "saida": "M.S.\n"
   },
   {
    "entrada": "Joao Pedro dos Santos",
    "saida": "J.P.S.\n"
   },
   {
    "entrada": "ana",
    "saida": "A.\n"
   },
   {
    "entrada": "carlos e souza",
    "saida": "C.S.\n"
   },
   {
    "entrada": "luiz de paula das neves",
    "saida": "L.P.N.\n"
   },
   {
    "entrada": "BIA DO NASCIMENTO",
    "saida": "B.N.\n"
   }
  ],
  "exige": [],
  "proibe": [],
  "regras": [],
  "opcoes": {}
 },
 {
  "id": "s.troca-caixa",
  "mod": "Strings",
  "nivel": "Fácil",
  "origem": "novo",
  "titulo": "Trocar maiúsculas e minúsculas",
  "enunciado": "Leia uma string e imprima trocando maiúsculas por minúsculas e vice-versa, sem usar swapcase.",
  "estilo": "Moodle",
  "modelo": "# Leia com input() e mostre com print()\n",
  "testes": [
   {
    "entrada": "PyThOn",
    "saida": "pYtHoN\n"
   },
   {
    "entrada": "abc",
    "saida": "ABC\n"
   },
   {
    "entrada": "ABC",
    "saida": "abc\n"
   },
   {
    "entrada": "Ola Mundo 123",
    "saida": "oLA mUNDO 123\n"
   },
   {
    "entrada": "aBcDeF",
    "saida": "AbCdEf\n"
   },
   {
    "entrada": "X",
    "saida": "x\n"
   }
  ],
  "exige": [
   "for"
  ],
  "proibe": [
   ".swapcase"
  ],
  "regras": [
   "Use for.",
   "Não use: swapcase."
  ],
  "opcoes": {}
 },
 {
  "id": "3.2",
  "mod": "Strings",
  "nivel": "Médio",
  "origem": "prof",
  "titulo": "Análise de string",
  "enunciado": "Leia uma string e imprima em uma única linha, separados por espaço: nº de caracteres, de letras, de dígitos, de símbolos (tudo que não é letra nem número, inclusive espaço) e de palavras.",
  "estilo": "Moodle",
  "modelo": "# Leia com input() e mostre com print()\n",
  "testes": [
   {
    "entrada": "Ninguém sabe de nada!",
    "saida": "21 17 0 4 4\n"
   },
   {
    "entrada": "U2 é uma banda formada em 1976",
    "saida": "30 19 5 6 7\n"
   },
   {
    "entrada": "a",
    "saida": "1 1 0 0 1\n"
   },
   {
    "entrada": "123 456",
    "saida": "7 0 6 1 2\n"
   },
   {
    "entrada": "!!!",
    "saida": "3 0 0 3 1\n"
   },
   {
    "entrada": "  ola   mundo  ",
    "saida": "15 8 0 7 2\n"
   },
   {
    "entrada": "Python3 e legal.",
    "saida": "16 12 1 3 3\n"
   }
  ],
  "exige": [],
  "proibe": [],
  "regras": [],
  "opcoes": {}
 },
 {
  "id": "3.3",
  "mod": "Strings",
  "nivel": "Médio",
  "origem": "prof",
  "titulo": "Cifra de César",
  "enunciado": "Faça duas funções, uma para codificar e outra para decodificar. O alfabeto é 'a' até 'z' seguido do espaço (27 símbolos) e é circular.\nLeia uma tupla (x, m, s): x True para codificar ou False para decodificar, m a mensagem, s a senha. Imprima o resultado.",
  "estilo": "Moodle",
  "modelo": "# Leia com input() e mostre com print()\n",
  "testes": [
   {
    "entrada": "(True, \"abc\", 1)",
    "saida": "bcd\n"
   },
   {
    "entrada": "(False, \"bcd\", 1)",
    "saida": "abc\n"
   },
   {
    "entrada": "(True, \"xyz\", 5)",
    "saida": "bcd\n"
   },
   {
    "entrada": "(False, \"bcd\", 5)",
    "saida": "xyz\n"
   },
   {
    "entrada": "(True, \"ola mundo\", 3)",
    "saida": "rodcpxqgr\n"
   },
   {
    "entrada": "(False, \"a\", 1)",
    "saida": " \n"
   },
   {
    "entrada": "(True, \"z\", 1)",
    "saida": " \n"
   },
   {
    "entrada": "(True, \"ufrj\", 27)",
    "saida": "ufrj\n"
   },
   {
    "entrada": "(True, \"abc\", 100)",
    "saida": "tuv\n"
   }
  ],
  "exige": [],
  "proibe": [],
  "regras": [
   "Uma função para codificar e outra para decodificar."
  ],
  "opcoes": {
   "aspas": true
  }
 },
 {
  "id": "s.compressao",
  "mod": "Strings",
  "nivel": "Médio",
  "origem": "novo",
  "titulo": "Compressão de texto",
  "enunciado": "Leia uma string só com letras. Imprima cada letra seguida de quantas vezes ela aparece em sequência. Ex.: aaabccd → a3b1c2d1",
  "estilo": "Moodle",
  "modelo": "# Leia com input() e mostre com print()\n",
  "testes": [
   {
    "entrada": "aaabccd",
    "saida": "a3b1c2d1\n"
   },
   {
    "entrada": "a",
    "saida": "a1\n"
   },
   {
    "entrada": "abc",
    "saida": "a1b1c1\n"
   },
   {
    "entrada": "zzzzzzzzzzzz",
    "saida": "z12\n"
   },
   {
    "entrada": "aabbaa",
    "saida": "a2b2a2\n"
   },
   {
    "entrada": "AAaa",
    "saida": "A2a2\n"
   },
   {
    "entrada": "xyyyyx",
    "saida": "x1y4x1\n"
   }
  ],
  "exige": [
   "while"
  ],
  "proibe": [],
  "regras": [
   "Use while."
  ],
  "opcoes": {}
 },
 {
  "id": "s.descompressao",
  "mod": "Strings",
  "nivel": "Médio",
  "origem": "novo",
  "titulo": "Descompressão de texto",
  "enunciado": "O inverso: leia algo como a3b1c2 e imprima aaabcc. As quantidades podem ter mais de um dígito.",
  "estilo": "Moodle",
  "modelo": "# Leia com input() e mostre com print()\n",
  "testes": [
   {
    "entrada": "a3b1c2",
    "saida": "aaabcc\n"
   },
   {
    "entrada": "x1",
    "saida": "x\n"
   },
   {
    "entrada": "a12",
    "saida": "aaaaaaaaaaaa\n"
   },
   {
    "entrada": "a1b1c1",
    "saida": "abc\n"
   },
   {
    "entrada": "z5a2",
    "saida": "zzzzzaa\n"
   },
   {
    "entrada": "k10j1",
    "saida": "kkkkkkkkkkj\n"
   }
  ],
  "exige": [],
  "proibe": [],
  "regras": [],
  "opcoes": {}
 },
 {
  "id": "s.maior-palavra",
  "mod": "Strings",
  "nivel": "Médio",
  "origem": "novo",
  "titulo": "Maior palavra",
  "enunciado": "Leia uma frase sem pontuação e imprima a maior palavra e o seu tamanho, separados por espaço. Em caso de empate, a primeira.",
  "estilo": "Moodle",
  "modelo": "# Leia com input() e mostre com print()\n",
  "testes": [
   {
    "entrada": "o rato roeu a roupa",
    "saida": "roupa 5\n"
   },
   {
    "entrada": "engenharia de computacao",
    "saida": "engenharia 10\n"
   },
   {
    "entrada": "a b c",
    "saida": "a 1\n"
   },
   {
    "entrada": "python",
    "saida": "python 6\n"
   },
   {
    "entrada": "um dois tres",
    "saida": "dois 4\n"
   },
   {
    "entrada": "calculo algebra fisica",
    "saida": "calculo 7\n"
   }
  ],
  "exige": [],
  "proibe": [],
  "regras": [],
  "opcoes": {}
 },
 {
  "id": "s.anagrama",
  "mod": "Strings",
  "nivel": "Médio",
  "origem": "leet",
  "titulo": "Anagrama",
  "enunciado": "Retorne True se b for um anagrama de a (mesmas letras, mesmas quantidades).",
  "estilo": "LeetCode",
  "modelo": "def eh_anagrama(a, b):\n    pass\n",
  "testes": [
   {
    "chamada": "print(repr(eh_anagrama('amor','roma')))",
    "saida": "True\n"
   },
   {
    "chamada": "print(repr(eh_anagrama('rato','tora')))",
    "saida": "True\n"
   },
   {
    "chamada": "print(repr(eh_anagrama('aab','abb')))",
    "saida": "False\n"
   },
   {
    "chamada": "print(repr(eh_anagrama('a','a')))",
    "saida": "True\n"
   },
   {
    "chamada": "print(repr(eh_anagrama('ab','a')))",
    "saida": "False\n"
   },
   {
    "chamada": "print(repr(eh_anagrama('','')))",
    "saida": "True\n"
   },
   {
    "chamada": "print(repr(eh_anagrama('listen','silent')))",
    "saida": "True\n"
   },
   {
    "chamada": "print(repr(eh_anagrama('abc','abd')))",
    "saida": "False\n"
   }
  ],
  "exige": [],
  "proibe": [],
  "regras": [],
  "opcoes": {}
 },
 {
  "id": "s.romanos",
  "mod": "Strings",
  "nivel": "Médio",
  "origem": "leet",
  "titulo": "Romano para inteiro",
  "enunciado": "Converta um numeral romano (1 a 3999) para inteiro.",
  "estilo": "LeetCode",
  "modelo": "def romano_para_int(s):\n    pass\n",
  "testes": [
   {
    "chamada": "print(repr(romano_para_int('III')))",
    "saida": "3\n"
   },
   {
    "chamada": "print(repr(romano_para_int('IV')))",
    "saida": "4\n"
   },
   {
    "chamada": "print(repr(romano_para_int('IX')))",
    "saida": "9\n"
   },
   {
    "chamada": "print(repr(romano_para_int('LVIII')))",
    "saida": "58\n"
   },
   {
    "chamada": "print(repr(romano_para_int('MCMXCIV')))",
    "saida": "1994\n"
   },
   {
    "chamada": "print(repr(romano_para_int('XL')))",
    "saida": "40\n"
   },
   {
    "chamada": "print(repr(romano_para_int('MMMCMXCIX')))",
    "saida": "3999\n"
   },
   {
    "chamada": "print(repr(romano_para_int('I')))",
    "saida": "1\n"
   }
  ],
  "exige": [],
  "proibe": [],
  "regras": [],
  "opcoes": {}
 },
 {
  "id": "s.prefixo",
  "mod": "Strings",
  "nivel": "Médio",
  "origem": "leet",
  "titulo": "Maior prefixo comum",
  "enunciado": "Dada uma lista não vazia de palavras, retorne o maior prefixo comum a todas (ou '' se não houver).",
  "estilo": "LeetCode",
  "modelo": "def prefixo_comum(palavras):\n    pass\n",
  "testes": [
   {
    "chamada": "print(repr(prefixo_comum(['flor','fluxo','flauta'])))",
    "saida": "'fl'\n"
   },
   {
    "chamada": "print(repr(prefixo_comum(['cao','gato'])))",
    "saida": "''\n"
   },
   {
    "chamada": "print(repr(prefixo_comum(['abc'])))",
    "saida": "'abc'\n"
   },
   {
    "chamada": "print(repr(prefixo_comum(['inter','interno','internet'])))",
    "saida": "'inter'\n"
   },
   {
    "chamada": "print(repr(prefixo_comum(['','a'])))",
    "saida": "''\n"
   },
   {
    "chamada": "print(repr(prefixo_comum(['aa','aa'])))",
    "saida": "'aa'\n"
   },
   {
    "chamada": "print(repr(prefixo_comum(['prefixo','pre','premio'])))",
    "saida": "'pre'\n"
   }
  ],
  "exige": [],
  "proibe": [],
  "regras": [],
  "opcoes": {}
 },
 {
  "id": "s.sem-repetir",
  "mod": "Strings",
  "nivel": "Difícil",
  "origem": "leet",
  "titulo": "Maior trecho sem repetir",
  "enunciado": "Retorne o tamanho do maior trecho contínuo de s sem caracteres repetidos.",
  "estilo": "LeetCode",
  "modelo": "def maior_trecho(s):\n    pass\n",
  "testes": [
   {
    "chamada": "print(repr(maior_trecho('abcabcbb')))",
    "saida": "3\n"
   },
   {
    "chamada": "print(repr(maior_trecho('bbbbb')))",
    "saida": "1\n"
   },
   {
    "chamada": "print(repr(maior_trecho('pwwkew')))",
    "saida": "3\n"
   },
   {
    "chamada": "print(repr(maior_trecho('')))",
    "saida": "0\n"
   },
   {
    "chamada": "print(repr(maior_trecho(' ')))",
    "saida": "1\n"
   },
   {
    "chamada": "print(repr(maior_trecho('abba')))",
    "saida": "2\n"
   },
   {
    "chamada": "print(repr(maior_trecho('dvdf')))",
    "saida": "3\n"
   },
   {
    "chamada": "print(repr(maior_trecho('abcdefg')))",
    "saida": "7\n"
   },
   {
    "chamada": "print(repr(maior_trecho('tmmzuxt')))",
    "saida": "5\n"
   }
  ],
  "exige": [],
  "proibe": [],
  "regras": [],
  "opcoes": {}
 },
 {
  "id": "1.4",
  "mod": "Listas e tuplas",
  "nivel": "Fácil",
  "origem": "prof",
  "titulo": "Produto interno",
  "enunciado": "Leia dois vetores de inteiros, um por linha (ex.: [2,3]), e imprima o produto interno.",
  "estilo": "Moodle",
  "modelo": "# Leia com input() e mostre com print()\n",
  "testes": [
   {
    "entrada": "[2]\n[3]",
    "saida": "6\n"
   },
   {
    "entrada": "[2,3]\n[2,3]",
    "saida": "13\n"
   },
   {
    "entrada": "[1,1,1,1]\n[2,2,2,2]",
    "saida": "8\n"
   },
   {
    "entrada": "[0,0]\n[5,9]",
    "saida": "0\n"
   },
   {
    "entrada": "[-1,2,-3]\n[4,5,6]",
    "saida": "-12\n"
   },
   {
    "entrada": "[10,20,30]\n[1,0,-1]",
    "saida": "-20\n"
   },
   {
    "entrada": "[7]\n[-7]",
    "saida": "-49\n"
   }
  ],
  "exige": [],
  "proibe": [],
  "regras": [],
  "opcoes": {}
 },
 {
  "id": "2.2",
  "mod": "Listas e tuplas",
  "nivel": "Fácil",
  "origem": "prof",
  "titulo": "Índice comum em dois vetores",
  "enunciado": "Leia dois vetores (um por linha). Imprima True se existir um índice i com A[i] == B[i], senão False.",
  "estilo": "Moodle",
  "modelo": "# Leia com input() e mostre com print()\n",
  "testes": [
   {
    "entrada": "[1,3,5,7,'a','aba']\n[33,9,0]",
    "saida": "False\n"
   },
   {
    "entrada": "[1,2,3]\n[3,2,1]",
    "saida": "True\n"
   },
   {
    "entrada": "[1,2]\n[2,1]",
    "saida": "False\n"
   },
   {
    "entrada": "[]\n[1]",
    "saida": "False\n"
   },
   {
    "entrada": "['a','b']\n['c','b','d']",
    "saida": "True\n"
   },
   {
    "entrada": "[5]\n[5]",
    "saida": "True\n"
   },
   {
    "entrada": "[1,2,3,4]\n[0,0,0,4]",
    "saida": "True\n"
   },
   {
    "entrada": "[1,2,3]\n[2,3,1]",
    "saida": "False\n"
   }
  ],
  "exige": [],
  "proibe": [],
  "regras": [],
  "opcoes": {}
 },
 {
  "id": "2.4",
  "mod": "Listas e tuplas",
  "nivel": "Médio",
  "origem": "prof",
  "titulo": "Subsequência",
  "enunciado": "Leia os vetores A e B (um por linha). Imprima True se A for subsequência de B (mesma ordem, não precisa ser contíguo).",
  "estilo": "Moodle",
  "modelo": "# Leia com input() e mostre com print()\n",
  "testes": [
   {
    "entrada": "[33,9,0]\n[1,3,5,7,'a','aba']",
    "saida": "False\n"
   },
   {
    "entrada": "[5,6,4]\n[9,5,6,3,9,6,4,7]",
    "saida": "True\n"
   },
   {
    "entrada": "[]\n[1,2]",
    "saida": "True\n"
   },
   {
    "entrada": "[1,1]\n[1]",
    "saida": "False\n"
   },
   {
    "entrada": "[2,1]\n[1,2]",
    "saida": "False\n"
   },
   {
    "entrada": "['a','c']\n['a','b','c']",
    "saida": "True\n"
   },
   {
    "entrada": "[4]\n[1,2,3]",
    "saida": "False\n"
   },
   {
    "entrada": "[1,2,3]\n[1,2,3]",
    "saida": "True\n"
   }
  ],
  "exige": [],
  "proibe": [],
  "regras": [],
  "opcoes": {}
 },
 {
  "id": "l.maior",
  "mod": "Listas e tuplas",
  "nivel": "Fácil",
  "origem": "novo",
  "titulo": "Maior e menor",
  "enunciado": "Receba uma lista não vazia e retorne a tupla (menor, maior). Não use min, max, sort nem sorted.",
  "estilo": "LeetCode",
  "modelo": "def menor_maior(lista):\n    pass\n",
  "testes": [
   {
    "chamada": "print(repr(menor_maior([3,1,4,1,5])))",
    "saida": "(1, 5)\n"
   },
   {
    "chamada": "print(repr(menor_maior([7])))",
    "saida": "(7, 7)\n"
   },
   {
    "chamada": "print(repr(menor_maior([-5,-2,-9])))",
    "saida": "(-9, -2)\n"
   },
   {
    "chamada": "print(repr(menor_maior([2,2,2])))",
    "saida": "(2, 2)\n"
   },
   {
    "chamada": "print(repr(menor_maior([10,9,8])))",
    "saida": "(8, 10)\n"
   },
   {
    "chamada": "print(repr(menor_maior([1,2,3])))",
    "saida": "(1, 3)\n"
   },
   {
    "chamada": "print(repr(menor_maior([0,-1,1])))",
    "saida": "(-1, 1)\n"
   }
  ],
  "exige": [],
  "proibe": [
   "min",
   "max",
   "sorted",
   ".sort"
  ],
  "regras": [
   "Não use: min, max, sorted, sort."
  ],
  "opcoes": {}
 },
 {
  "id": "l.segundo",
  "mod": "Listas e tuplas",
  "nivel": "Médio",
  "origem": "novo",
  "titulo": "Segundo maior",
  "enunciado": "Retorne o segundo maior valor distinto da lista, ou None se não existir. Sem ordenar.",
  "estilo": "LeetCode",
  "modelo": "def segundo_maior(lista):\n    pass\n",
  "testes": [
   {
    "chamada": "print(repr(segundo_maior([3,1,4,1,5])))",
    "saida": "4\n"
   },
   {
    "chamada": "print(repr(segundo_maior([5,5,5])))",
    "saida": "None\n"
   },
   {
    "chamada": "print(repr(segundo_maior([1])))",
    "saida": "None\n"
   },
   {
    "chamada": "print(repr(segundo_maior([2,1])))",
    "saida": "1\n"
   },
   {
    "chamada": "print(repr(segundo_maior([-1,-2,-3])))",
    "saida": "-2\n"
   },
   {
    "chamada": "print(repr(segundo_maior([10,10,9])))",
    "saida": "9\n"
   },
   {
    "chamada": "print(repr(segundo_maior([])))",
    "saida": "None\n"
   },
   {
    "chamada": "print(repr(segundo_maior([1,9,9,8])))",
    "saida": "8\n"
   }
  ],
  "exige": [],
  "proibe": [
   "sorted",
   ".sort"
  ],
  "regras": [
   "Não use: sorted, sort."
  ],
  "opcoes": {}
 },
 {
  "id": "l.unicos",
  "mod": "Listas e tuplas",
  "nivel": "Fácil",
  "origem": "novo",
  "titulo": "Remover duplicados",
  "enunciado": "Retorne uma nova lista sem repetidos, mantendo a ordem da primeira aparição.",
  "estilo": "LeetCode",
  "modelo": "def sem_repetidos(lista):\n    pass\n",
  "testes": [
   {
    "chamada": "print(repr(sem_repetidos([1,2,1,3,2])))",
    "saida": "[1, 2, 3]\n"
   },
   {
    "chamada": "print(repr(sem_repetidos([])))",
    "saida": "[]\n"
   },
   {
    "chamada": "print(repr(sem_repetidos([5,5,5])))",
    "saida": "[5]\n"
   },
   {
    "chamada": "print(repr(sem_repetidos(['b','a','b'])))",
    "saida": "['b', 'a']\n"
   },
   {
    "chamada": "print(repr(sem_repetidos([1,2,3])))",
    "saida": "[1, 2, 3]\n"
   },
   {
    "chamada": "print(repr(sem_repetidos([0,0,1,0])))",
    "saida": "[0, 1]\n"
   },
   {
    "chamada": "print(repr(sem_repetidos([-1,1,-1])))",
    "saida": "[-1, 1]\n"
   }
  ],
  "exige": [],
  "proibe": [],
  "regras": [],
  "opcoes": {}
 },
 {
  "id": "l.rotacionar",
  "mod": "Listas e tuplas",
  "nivel": "Médio",
  "origem": "novo",
  "titulo": "Rotacionar lista",
  "enunciado": "Retorne a lista rotacionada k posições para a direita (k ≥ 0, pode ser maior que o tamanho).",
  "estilo": "LeetCode",
  "modelo": "def rotacionar(lista, k):\n    pass\n",
  "testes": [
   {
    "chamada": "print(repr(rotacionar([1,2,3,4,5], 2)))",
    "saida": "[4, 5, 1, 2, 3]\n"
   },
   {
    "chamada": "print(repr(rotacionar([1,2,3], 0)))",
    "saida": "[1, 2, 3]\n"
   },
   {
    "chamada": "print(repr(rotacionar([1,2,3], 3)))",
    "saida": "[1, 2, 3]\n"
   },
   {
    "chamada": "print(repr(rotacionar([1,2,3], 4)))",
    "saida": "[3, 1, 2]\n"
   },
   {
    "chamada": "print(repr(rotacionar([], 5)))",
    "saida": "[]\n"
   },
   {
    "chamada": "print(repr(rotacionar([7], 100)))",
    "saida": "[7]\n"
   },
   {
    "chamada": "print(repr(rotacionar([1,2], 1)))",
    "saida": "[2, 1]\n"
   }
  ],
  "exige": [],
  "proibe": [],
  "regras": [],
  "opcoes": {}
 },
 {
  "id": "l.intercalar",
  "mod": "Listas e tuplas",
  "nivel": "Fácil",
  "origem": "novo",
  "titulo": "Intercalar listas",
  "enunciado": "Intercale as duas listas (a0, b0, a1, b1, ...). Os elementos que sobrarem vão no final.",
  "estilo": "LeetCode",
  "modelo": "def intercalar(a, b):\n    pass\n",
  "testes": [
   {
    "chamada": "print(repr(intercalar([1,3,5], [2,4,6])))",
    "saida": "[1, 2, 3, 4, 5, 6]\n"
   },
   {
    "chamada": "print(repr(intercalar([1], [2,3,4])))",
    "saida": "[1, 2, 3, 4]\n"
   },
   {
    "chamada": "print(repr(intercalar([1,2,3], [])))",
    "saida": "[1, 2, 3]\n"
   },
   {
    "chamada": "print(repr(intercalar([], [])))",
    "saida": "[]\n"
   },
   {
    "chamada": "print(repr(intercalar(['a','b'], [1,2])))",
    "saida": "['a', 1, 'b', 2]\n"
   },
   {
    "chamada": "print(repr(intercalar([9,9,9,9], [0])))",
    "saida": "[9, 0, 9, 9, 9]\n"
   }
  ],
  "exige": [],
  "proibe": [],
  "regras": [],
  "opcoes": {}
 },
 {
  "id": "l.acumulada",
  "mod": "Listas e tuplas",
  "nivel": "Fácil",
  "origem": "novo",
  "titulo": "Soma acumulada",
  "enunciado": "Retorne uma lista em que a posição i é a soma dos elementos de 0 até i.",
  "estilo": "LeetCode",
  "modelo": "def acumulada(lista):\n    pass\n",
  "testes": [
   {
    "chamada": "print(repr(acumulada([1,2,3,4])))",
    "saida": "[1, 3, 6, 10]\n"
   },
   {
    "chamada": "print(repr(acumulada([])))",
    "saida": "[]\n"
   },
   {
    "chamada": "print(repr(acumulada([5])))",
    "saida": "[5]\n"
   },
   {
    "chamada": "print(repr(acumulada([-1,1,-1,1])))",
    "saida": "[-1, 0, -1, 0]\n"
   },
   {
    "chamada": "print(repr(acumulada([0,0,0])))",
    "saida": "[0, 0, 0]\n"
   },
   {
    "chamada": "print(repr(acumulada([10,-5,3])))",
    "saida": "[10, 5, 8]\n"
   }
  ],
  "exige": [],
  "proibe": [],
  "regras": [],
  "opcoes": {}
 },
 {
  "id": "l.separar",
  "mod": "Listas e tuplas",
  "nivel": "Fácil",
  "origem": "novo",
  "titulo": "Separar pares e ímpares",
  "enunciado": "Retorne uma tupla (pares, impares) com duas listas, mantendo a ordem.",
  "estilo": "LeetCode",
  "modelo": "def separar(lista):\n    pass\n",
  "testes": [
   {
    "chamada": "print(repr(separar([1,2,3,4,5])))",
    "saida": "([2, 4], [1, 3, 5])\n"
   },
   {
    "chamada": "print(repr(separar([])))",
    "saida": "([], [])\n"
   },
   {
    "chamada": "print(repr(separar([2,4])))",
    "saida": "([2, 4], [])\n"
   },
   {
    "chamada": "print(repr(separar([1,3])))",
    "saida": "([], [1, 3])\n"
   },
   {
    "chamada": "print(repr(separar([0,-1,-2])))",
    "saida": "([0, -2], [-1])\n"
   },
   {
    "chamada": "print(repr(separar([10,11,12,13])))",
    "saida": "([10, 12], [11, 13])\n"
   }
  ],
  "exige": [],
  "proibe": [],
  "regras": [],
  "opcoes": {}
 },
 {
  "id": "l.media-acima",
  "mod": "Listas e tuplas",
  "nivel": "Médio",
  "origem": "novo",
  "titulo": "Acima da média",
  "enunciado": "Receba uma lista de tuplas (nome, nota). Retorne a lista com os nomes de quem ficou acima da média da turma, na ordem original.",
  "estilo": "LeetCode",
  "modelo": "def acima_da_media(alunos):\n    pass\n",
  "testes": [
   {
    "chamada": "print(repr(acima_da_media([('Ana',9),('Bia',5),('Caio',7)])))",
    "saida": "['Ana']\n"
   },
   {
    "chamada": "print(repr(acima_da_media([])))",
    "saida": "[]\n"
   },
   {
    "chamada": "print(repr(acima_da_media([('Ana',7)])))",
    "saida": "[]\n"
   },
   {
    "chamada": "print(repr(acima_da_media([('A',5),('B',5)])))",
    "saida": "[]\n"
   },
   {
    "chamada": "print(repr(acima_da_media([('A',0),('B',10),('C',8),('D',2)])))",
    "saida": "['B', 'C']\n"
   },
   {
    "chamada": "print(repr(acima_da_media([('X',6.5),('Y',7.5)])))",
    "saida": "['Y']\n"
   }
  ],
  "exige": [],
  "proibe": [],
  "regras": [],
  "opcoes": {}
 },
 {
  "id": "l.ordenar-tuplas",
  "mod": "Listas e tuplas",
  "nivel": "Médio",
  "origem": "novo",
  "titulo": "Ranking de alunos",
  "enunciado": "Receba tuplas (nome, nota). Retorne a lista ordenada por nota decrescente e, em empate, por nome.",
  "estilo": "LeetCode",
  "modelo": "def ranking(alunos):\n    pass\n",
  "testes": [
   {
    "chamada": "print(repr(ranking([('Ana',9),('Bia',5),('Caio',7)])))",
    "saida": "[('Ana', 9), ('Caio', 7), ('Bia', 5)]\n"
   },
   {
    "chamada": "print(repr(ranking([('Zé',8),('Ana',8)])))",
    "saida": "[('Ana', 8), ('Zé', 8)]\n"
   },
   {
    "chamada": "print(repr(ranking([])))",
    "saida": "[]\n"
   },
   {
    "chamada": "print(repr(ranking([('A',1)])))",
    "saida": "[('A', 1)]\n"
   },
   {
    "chamada": "print(repr(ranking([('D',5),('C',5),('B',10),('A',0)])))",
    "saida": "[('B', 10), ('C', 5), ('D', 5), ('A', 0)]\n"
   },
   {
    "chamada": "print(repr(ranking([('Lu',6.5),('Gil',6.5),('Ari',7)])))",
    "saida": "[('Ari', 7), ('Gil', 6.5), ('Lu', 6.5)]\n"
   }
  ],
  "exige": [],
  "proibe": [],
  "regras": [],
  "opcoes": {}
 },
 {
  "id": "l.distancia",
  "mod": "Listas e tuplas",
  "nivel": "Médio",
  "origem": "novo",
  "titulo": "Ponto mais próximo",
  "enunciado": "Receba uma lista não vazia de pontos (x, y) e retorne o mais próximo da origem. Em empate, o primeiro.",
  "estilo": "LeetCode",
  "modelo": "def mais_proximo(pontos):\n    pass\n",
  "testes": [
   {
    "chamada": "print(repr(mais_proximo([(3,4),(1,1),(5,0)])))",
    "saida": "(1, 1)\n"
   },
   {
    "chamada": "print(repr(mais_proximo([(0,0),(1,1)])))",
    "saida": "(0, 0)\n"
   },
   {
    "chamada": "print(repr(mais_proximo([(2,0),(0,2)])))",
    "saida": "(2, 0)\n"
   },
   {
    "chamada": "print(repr(mais_proximo([(-1,-1),(3,3)])))",
    "saida": "(-1, -1)\n"
   },
   {
    "chamada": "print(repr(mais_proximo([(10,10)])))",
    "saida": "(10, 10)\n"
   },
   {
    "chamada": "print(repr(mais_proximo([(5,5),(-4,0),(0,-3)])))",
    "saida": "(0, -3)\n"
   }
  ],
  "exige": [],
  "proibe": [],
  "regras": [],
  "opcoes": {}
 },
 {
  "id": "l.blocos",
  "mod": "Listas e tuplas",
  "nivel": "Médio",
  "origem": "novo",
  "titulo": "Dividir em blocos",
  "enunciado": "Divida a lista em sublistas de tamanho n (n ≥ 1). A última pode ser menor.",
  "estilo": "LeetCode",
  "modelo": "def blocos(lista, n):\n    pass\n",
  "testes": [
   {
    "chamada": "print(repr(blocos([1,2,3,4,5], 2)))",
    "saida": "[[1, 2], [3, 4], [5]]\n"
   },
   {
    "chamada": "print(repr(blocos([], 3)))",
    "saida": "[]\n"
   },
   {
    "chamada": "print(repr(blocos([1,2,3], 1)))",
    "saida": "[[1], [2], [3]]\n"
   },
   {
    "chamada": "print(repr(blocos([1,2,3], 5)))",
    "saida": "[[1, 2, 3]]\n"
   },
   {
    "chamada": "print(repr(blocos([1,2,3,4], 2)))",
    "saida": "[[1, 2], [3, 4]]\n"
   },
   {
    "chamada": "print(repr(blocos(list(range(10)), 3)))",
    "saida": "[[0, 1, 2], [3, 4, 5], [6, 7, 8], [9]]\n"
   }
  ],
  "exige": [],
  "proibe": [],
  "regras": [],
  "opcoes": {}
 },
 {
  "id": "l.sequencia",
  "mod": "Listas e tuplas",
  "nivel": "Médio",
  "origem": "novo",
  "titulo": "Maior sequência igual",
  "enunciado": "Retorne a tupla (valor, tamanho) do maior trecho contínuo de valores iguais. A lista não é vazia; em empate, o primeiro.",
  "estilo": "LeetCode",
  "modelo": "def maior_sequencia(lista):\n    pass\n",
  "testes": [
   {
    "chamada": "print(repr(maior_sequencia([1,1,2,2,2,3])))",
    "saida": "(2, 3)\n"
   },
   {
    "chamada": "print(repr(maior_sequencia([5])))",
    "saida": "(5, 1)\n"
   },
   {
    "chamada": "print(repr(maior_sequencia([1,2,3])))",
    "saida": "(1, 1)\n"
   },
   {
    "chamada": "print(repr(maior_sequencia([4,4,1,4,4,4])))",
    "saida": "(4, 3)\n"
   },
   {
    "chamada": "print(repr(maior_sequencia(['a','a','b','b'])))",
    "saida": "('a', 2)\n"
   },
   {
    "chamada": "print(repr(maior_sequencia([0,0,0,0])))",
    "saida": "(0, 4)\n"
   },
   {
    "chamada": "print(repr(maior_sequencia([2,3,3])))",
    "saida": "(3, 2)\n"
   }
  ],
  "exige": [
   "for"
  ],
  "proibe": [],
  "regras": [
   "Use for."
  ],
  "opcoes": {}
 },
 {
  "id": "l.two-sum",
  "mod": "Listas e tuplas",
  "nivel": "Médio",
  "origem": "leet",
  "titulo": "Two Sum",
  "enunciado": "Retorne a tupla (i, j), com i < j, dos índices de dois elementos cuja soma é alvo. Existe exatamente uma resposta.",
  "estilo": "LeetCode",
  "modelo": "def two_sum(nums, alvo):\n    pass\n",
  "testes": [
   {
    "chamada": "print(repr(two_sum([2,7,11,15], 9)))",
    "saida": "(0, 1)\n"
   },
   {
    "chamada": "print(repr(two_sum([3,2,4], 6)))",
    "saida": "(1, 2)\n"
   },
   {
    "chamada": "print(repr(two_sum([3,3], 6)))",
    "saida": "(0, 1)\n"
   },
   {
    "chamada": "print(repr(two_sum([-1,-2,-3,-4], -6)))",
    "saida": "(1, 3)\n"
   },
   {
    "chamada": "print(repr(two_sum([0,4,3,0], 0)))",
    "saida": "(0, 3)\n"
   },
   {
    "chamada": "print(repr(two_sum([1,5,8,12], 20)))",
    "saida": "(2, 3)\n"
   },
   {
    "chamada": "print(repr(two_sum([10,-10,4], 0)))",
    "saida": "(0, 1)\n"
   }
  ],
  "exige": [],
  "proibe": [],
  "regras": [],
  "opcoes": {}
 },
 {
  "id": "l.acoes",
  "mod": "Listas e tuplas",
  "nivel": "Médio",
  "origem": "leet",
  "titulo": "Compra e venda de ações",
  "enunciado": "precos[i] é o preço no dia i. Compre em um dia e venda em um dia posterior. Retorne o maior lucro possível (0 se não houver).",
  "estilo": "LeetCode",
  "modelo": "def lucro_maximo(precos):\n    pass\n",
  "testes": [
   {
    "chamada": "print(repr(lucro_maximo([7,1,5,3,6,4])))",
    "saida": "5\n"
   },
   {
    "chamada": "print(repr(lucro_maximo([7,6,4,3,1])))",
    "saida": "0\n"
   },
   {
    "chamada": "print(repr(lucro_maximo([1,2])))",
    "saida": "1\n"
   },
   {
    "chamada": "print(repr(lucro_maximo([5])))",
    "saida": "0\n"
   },
   {
    "chamada": "print(repr(lucro_maximo([2,4,1])))",
    "saida": "2\n"
   },
   {
    "chamada": "print(repr(lucro_maximo([3,3,3])))",
    "saida": "0\n"
   },
   {
    "chamada": "print(repr(lucro_maximo([2,1,2,0,1])))",
    "saida": "1\n"
   }
  ],
  "exige": [],
  "proibe": [],
  "regras": [],
  "opcoes": {}
 },
 {
  "id": "l.zeros",
  "mod": "Listas e tuplas",
  "nivel": "Fácil",
  "origem": "leet",
  "titulo": "Mover zeros",
  "enunciado": "Retorne uma nova lista com todos os zeros no final, mantendo a ordem dos demais.",
  "estilo": "LeetCode",
  "modelo": "def mover_zeros(nums):\n    pass\n",
  "testes": [
   {
    "chamada": "print(repr(mover_zeros([0,1,0,3,12])))",
    "saida": "[1, 3, 12, 0, 0]\n"
   },
   {
    "chamada": "print(repr(mover_zeros([0])))",
    "saida": "[0]\n"
   },
   {
    "chamada": "print(repr(mover_zeros([1,2,3])))",
    "saida": "[1, 2, 3]\n"
   },
   {
    "chamada": "print(repr(mover_zeros([0,0,1])))",
    "saida": "[1, 0, 0]\n"
   },
   {
    "chamada": "print(repr(mover_zeros([])))",
    "saida": "[]\n"
   },
   {
    "chamada": "print(repr(mover_zeros([4,0,0,-1,0,2])))",
    "saida": "[4, -1, 2, 0, 0, 0]\n"
   }
  ],
  "exige": [],
  "proibe": [],
  "regras": [],
  "opcoes": {}
 },
 {
  "id": "l.merge",
  "mod": "Listas e tuplas",
  "nivel": "Médio",
  "origem": "leet",
  "titulo": "Juntar listas ordenadas",
  "enunciado": "Junte duas listas já ordenadas em uma ordenada, percorrendo cada uma só uma vez. Sem sort nem sorted.",
  "estilo": "LeetCode",
  "modelo": "def juntar(a, b):\n    pass\n",
  "testes": [
   {
    "chamada": "print(repr(juntar([1,3,5], [2,4,6])))",
    "saida": "[1, 2, 3, 4, 5, 6]\n"
   },
   {
    "chamada": "print(repr(juntar([], [1])))",
    "saida": "[1]\n"
   },
   {
    "chamada": "print(repr(juntar([1,2], [])))",
    "saida": "[1, 2]\n"
   },
   {
    "chamada": "print(repr(juntar([1,1], [1,1])))",
    "saida": "[1, 1, 1, 1]\n"
   },
   {
    "chamada": "print(repr(juntar([5,6], [1,2])))",
    "saida": "[1, 2, 5, 6]\n"
   },
   {
    "chamada": "print(repr(juntar([-3,0,9], [-1,10])))",
    "saida": "[-3, -1, 0, 9, 10]\n"
   }
  ],
  "exige": [
   "while"
  ],
  "proibe": [
   "sorted",
   ".sort"
  ],
  "regras": [
   "Use while.",
   "Não use: sorted, sort."
  ],
  "opcoes": {}
 },
 {
  "id": "l.kadane",
  "mod": "Listas e tuplas",
  "nivel": "Difícil",
  "origem": "leet",
  "titulo": "Maior soma contínua",
  "enunciado": "Retorne a maior soma de um trecho contínuo e não vazio da lista.",
  "estilo": "LeetCode",
  "modelo": "def maior_soma(nums):\n    pass\n",
  "testes": [
   {
    "chamada": "print(repr(maior_soma([-2,1,-3,4,-1,2,1,-5,4])))",
    "saida": "6\n"
   },
   {
    "chamada": "print(repr(maior_soma([1])))",
    "saida": "1\n"
   },
   {
    "chamada": "print(repr(maior_soma([5,4,-1,7,8])))",
    "saida": "23\n"
   },
   {
    "chamada": "print(repr(maior_soma([-3,-1,-2])))",
    "saida": "-1\n"
   },
   {
    "chamada": "print(repr(maior_soma([0,0])))",
    "saida": "0\n"
   },
   {
    "chamada": "print(repr(maior_soma([2,-1,2])))",
    "saida": "3\n"
   },
   {
    "chamada": "print(repr(maior_soma([-1,3,-1,3,-10,1])))",
    "saida": "5\n"
   }
  ],
  "exige": [],
  "proibe": [],
  "regras": [],
  "opcoes": {}
 },
 {
  "id": "l.produto",
  "mod": "Listas e tuplas",
  "nivel": "Difícil",
  "origem": "leet",
  "titulo": "Produto dos demais",
  "enunciado": "Retorne a lista em que a posição i é o produto de todos os elementos menos o i-ésimo. Sem usar divisão e em tempo linear.",
  "estilo": "LeetCode",
  "modelo": "def produto_dos_demais(nums):\n    pass\n",
  "testes": [
   {
    "chamada": "print(repr(produto_dos_demais([1,2,3,4])))",
    "saida": "[24, 12, 8, 6]\n"
   },
   {
    "chamada": "print(repr(produto_dos_demais([-1,1,0,-3,3])))",
    "saida": "[0, 0, 9, 0, 0]\n"
   },
   {
    "chamada": "print(repr(produto_dos_demais([0,0])))",
    "saida": "[0, 0]\n"
   },
   {
    "chamada": "print(repr(produto_dos_demais([5,2])))",
    "saida": "[2, 5]\n"
   },
   {
    "chamada": "print(repr(produto_dos_demais([2,2,2,2])))",
    "saida": "[8, 8, 8, 8]\n"
   },
   {
    "chamada": "print(repr(produto_dos_demais([1,-1,1,-1])))",
    "saida": "[1, -1, 1, -1]\n"
   }
  ],
  "exige": [],
  "proibe": [],
  "regras": [],
  "opcoes": {}
 },
 {
  "id": "5.2",
  "mod": "Dicionários e sets",
  "nivel": "Médio",
  "origem": "prof",
  "titulo": "Divisores comuns",
  "enunciado": "Faça uma função que retorna o set de divisores de um inteiro positivo e outra que recebe dois ou mais números e retorna a interseção. Leia uma tupla com os números e imprima o set de divisores comuns.",
  "estilo": "Moodle",
  "modelo": "# Leia com input() e mostre com print()\n",
  "testes": [
   {
    "entrada": "(12, 18)",
    "saida": "{1, 2, 3, 6}\n"
   },
   {
    "entrada": "(7, 13)",
    "saida": "{1}\n"
   },
   {
    "entrada": "(100, 50, 25)",
    "saida": "{1, 5, 25}\n"
   },
   {
    "entrada": "(36, 48, 60)",
    "saida": "{1, 2, 3, 4, 6, 12}\n"
   },
   {
    "entrada": "(1, 9)",
    "saida": "{1}\n"
   },
   {
    "entrada": "(17, 17)",
    "saida": "{1, 17}\n"
   },
   {
    "entrada": "(64, 48)",
    "saida": "{1, 2, 4, 8, 16}\n"
   }
  ],
  "exige": [],
  "proibe": [],
  "regras": [
   "Use duas funções e set."
  ],
  "opcoes": {}
 },
 {
  "id": "d.frequencia",
  "mod": "Dicionários e sets",
  "nivel": "Fácil",
  "origem": "novo",
  "titulo": "Frequência de palavras",
  "enunciado": "Retorne um dicionário {palavra: quantidade}, sem diferenciar maiúsculas.",
  "estilo": "LeetCode",
  "modelo": "def frequencia(frase):\n    pass\n",
  "testes": [
   {
    "chamada": "print(repr(frequencia('o rato o gato')))",
    "saida": "{'o': 2, 'rato': 1, 'gato': 1}\n"
   },
   {
    "chamada": "print(repr(frequencia('')))",
    "saida": "{}\n"
   },
   {
    "chamada": "print(repr(frequencia('A a a')))",
    "saida": "{'a': 3}\n"
   },
   {
    "chamada": "print(repr(frequencia('um dois tres dois')))",
    "saida": "{'um': 1, 'dois': 2, 'tres': 1}\n"
   },
   {
    "chamada": "print(repr(frequencia('python')))",
    "saida": "{'python': 1}\n"
   },
   {
    "chamada": "print(repr(frequencia('Sol sol LUA')))",
    "saida": "{'sol': 2, 'lua': 1}\n"
   }
  ],
  "exige": [],
  "proibe": [
   "Counter"
  ],
  "regras": [
   "Não use: Counter."
  ],
  "opcoes": {}
 },
 {
  "id": "d.inverter",
  "mod": "Dicionários e sets",
  "nivel": "Médio",
  "origem": "novo",
  "titulo": "Inverter dicionário",
  "enunciado": "Retorne um dicionário {valor: lista de chaves que tinham esse valor}, na ordem original das chaves.",
  "estilo": "LeetCode",
  "modelo": "def inverter(d):\n    pass\n",
  "testes": [
   {
    "chamada": "print(repr(inverter({'a':1,'b':2,'c':1})))",
    "saida": "{1: ['a', 'c'], 2: ['b']}\n"
   },
   {
    "chamada": "print(repr(inverter({})))",
    "saida": "{}\n"
   },
   {
    "chamada": "print(repr(inverter({'x':'y'})))",
    "saida": "{'y': ['x']}\n"
   },
   {
    "chamada": "print(repr(inverter({1:0,2:0,3:0})))",
    "saida": "{0: [1, 2, 3]}\n"
   },
   {
    "chamada": "print(repr(inverter({'ana':'A','bia':'B','caio':'A'})))",
    "saida": "{'A': ['ana', 'caio'], 'B': ['bia']}\n"
   }
  ],
  "exige": [],
  "proibe": [],
  "regras": [],
  "opcoes": {}
 },
 {
  "id": "d.comuns",
  "mod": "Dicionários e sets",
  "nivel": "Fácil",
  "origem": "novo",
  "titulo": "Elementos em comum",
  "enunciado": "Retorne o set dos elementos presentes nas duas listas.",
  "estilo": "LeetCode",
  "modelo": "def comuns(a, b):\n    pass\n",
  "testes": [
   {
    "chamada": "print(repr(comuns([1,2,3],[2,3,4])))",
    "saida": "{2, 3}\n"
   },
   {
    "chamada": "print(repr(comuns([],[1])))",
    "saida": "set()\n"
   },
   {
    "chamada": "print(repr(comuns([1,1,1],[1])))",
    "saida": "{1}\n"
   },
   {
    "chamada": "print(repr(comuns(['a','b'],['c'])))",
    "saida": "set()\n"
   },
   {
    "chamada": "print(repr(comuns([5,6,7],[7,6,5])))",
    "saida": "{5, 6, 7}\n"
   },
   {
    "chamada": "print(repr(comuns([0,-1],[-1,-1])))",
    "saida": "{-1}\n"
   }
  ],
  "exige": [],
  "proibe": [],
  "regras": [],
  "opcoes": {}
 },
 {
  "id": "d.primeiro-unico",
  "mod": "Dicionários e sets",
  "nivel": "Médio",
  "origem": "leet",
  "titulo": "Primeiro caractere único",
  "enunciado": "Retorne o índice do primeiro caractere que aparece uma única vez, ou -1.",
  "estilo": "LeetCode",
  "modelo": "def primeiro_unico(s):\n    pass\n",
  "testes": [
   {
    "chamada": "print(repr(primeiro_unico('leetcode')))",
    "saida": "0\n"
   },
   {
    "chamada": "print(repr(primeiro_unico('loveleetcode')))",
    "saida": "2\n"
   },
   {
    "chamada": "print(repr(primeiro_unico('aabb')))",
    "saida": "-1\n"
   },
   {
    "chamada": "print(repr(primeiro_unico('')))",
    "saida": "-1\n"
   },
   {
    "chamada": "print(repr(primeiro_unico('z')))",
    "saida": "0\n"
   },
   {
    "chamada": "print(repr(primeiro_unico('aabbc')))",
    "saida": "4\n"
   },
   {
    "chamada": "print(repr(primeiro_unico('dddccdbba')))",
    "saida": "8\n"
   }
  ],
  "exige": [],
  "proibe": [],
  "regras": [],
  "opcoes": {}
 },
 {
  "id": "d.anagramas",
  "mod": "Dicionários e sets",
  "nivel": "Difícil",
  "origem": "leet",
  "titulo": "Agrupar anagramas",
  "enunciado": "Agrupe as palavras que são anagramas. Retorne a lista de grupos na ordem em que cada grupo aparece, mantendo a ordem das palavras.",
  "estilo": "LeetCode",
  "modelo": "def agrupar(palavras):\n    pass\n",
  "testes": [
   {
    "chamada": "print(repr(agrupar(['amor','roma','mora','rato','tora'])))",
    "saida": "[['amor', 'roma', 'mora'], ['rato', 'tora']]\n"
   },
   {
    "chamada": "print(repr(agrupar([])))",
    "saida": "[]\n"
   },
   {
    "chamada": "print(repr(agrupar(['a'])))",
    "saida": "[['a']]\n"
   },
   {
    "chamada": "print(repr(agrupar(['ab','ba','abc'])))",
    "saida": "[['ab', 'ba'], ['abc']]\n"
   },
   {
    "chamada": "print(repr(agrupar(['x','y','x'])))",
    "saida": "[['x', 'x'], ['y']]\n"
   },
   {
    "chamada": "print(repr(agrupar(['eat','tea','tan','ate','nat','bat'])))",
    "saida": "[['eat', 'tea', 'ate'], ['tan', 'nat'], ['bat']]\n"
   }
  ],
  "exige": [],
  "proibe": [],
  "regras": [],
  "opcoes": {}
 },
 {
  "id": "3.1",
  "mod": "Matrizes",
  "nivel": "Médio",
  "origem": "prof",
  "titulo": "Determinante (n ≤ 3)",
  "enunciado": "Leia uma matriz quadrada de inteiros de ordem 1, 2 ou 3 (ex.: [[1,2],[3,4]]) e imprima o determinante. Faça uma função para cada tamanho.",
  "estilo": "Moodle",
  "modelo": "# Leia com input() e mostre com print()\n",
  "testes": [
   {
    "entrada": "[[5]]",
    "saida": "5\n"
   },
   {
    "entrada": "[[1,2],[3,4]]",
    "saida": "-2\n"
   },
   {
    "entrada": "[[2,0],[0,2]]",
    "saida": "4\n"
   },
   {
    "entrada": "[[1,2,3],[4,5,6],[7,8,9]]",
    "saida": "0\n"
   },
   {
    "entrada": "[[2,0,1],[1,3,2],[1,1,4]]",
    "saida": "18\n"
   },
   {
    "entrada": "[[-3]]",
    "saida": "-3\n"
   },
   {
    "entrada": "[[6,1,1],[4,-2,5],[2,8,7]]",
    "saida": "-306\n"
   },
   {
    "entrada": "[[1,2],[2,4]]",
    "saida": "0\n"
   }
  ],
  "exige": [],
  "proibe": [],
  "regras": [
   "Três funções: n=1, n=2 e n=3."
  ],
  "opcoes": {}
 },
 {
  "id": "4.2",
  "mod": "Matrizes",
  "nivel": "Médio",
  "origem": "prof",
  "titulo": "Soma de matrizes",
  "enunciado": "Leia duas matrizes (uma por linha). Faça uma função que retorna A+B. Se a soma não for válida, imprima Erro!",
  "estilo": "Moodle",
  "modelo": "# Leia com input() e mostre com print()\n",
  "testes": [
   {
    "entrada": "[[2,1],[3,2]]\n[[1,2],[1,1]]",
    "saida": "[[3, 3], [4, 3]]\n"
   },
   {
    "entrada": "[[1]]\n[[2]]",
    "saida": "[[3]]\n"
   },
   {
    "entrada": "[[1,2]]\n[[1],[2]]",
    "saida": "Erro!\n"
   },
   {
    "entrada": "[[1],[2]]\n[[1,2]]",
    "saida": "Erro!\n"
   },
   {
    "entrada": "[[1,0],[0,0]]\n[2]",
    "saida": "Erro!\n"
   },
   {
    "entrada": "[[1,0,-1],[0,0,0],[2,0,0]]\n[[0,1,1],[0,1,0],[1,0,-1]]",
    "saida": "[[1, 1, 0], [0, 1, 0], [3, 0, -1]]\n"
   },
   {
    "entrada": "[[1,2,3]]\n[[3,2,1]]",
    "saida": "[[4, 4, 4]]\n"
   }
  ],
  "exige": [],
  "proibe": [],
  "regras": [],
  "opcoes": {}
 },
 {
  "id": "4.3",
  "mod": "Matrizes",
  "nivel": "Médio",
  "origem": "prof",
  "titulo": "Quadrado mágico",
  "enunciado": "Leia uma matriz quadrada e imprima True se linhas, colunas e as duas diagonais tiverem a mesma soma.",
  "estilo": "Moodle",
  "modelo": "# Leia com input() e mostre com print()\n",
  "testes": [
   {
    "entrada": "[[8,3,4],[1,5,9],[6,7,2]]",
    "saida": "True\n"
   },
   {
    "entrada": "[[1,0,0],[0,1,0],[0,0,1]]",
    "saida": "False\n"
   },
   {
    "entrada": "[[7]]",
    "saida": "True\n"
   },
   {
    "entrada": "[[1,1],[1,1]]",
    "saida": "True\n"
   },
   {
    "entrada": "[[1,2],[3,4]]",
    "saida": "False\n"
   },
   {
    "entrada": "[[2,7,6],[9,5,1],[4,3,8]]",
    "saida": "True\n"
   },
   {
    "entrada": "[[16,3,2,13],[5,10,11,8],[9,6,7,12],[4,15,14,1]]",
    "saida": "True\n"
   },
   {
    "entrada": "[[1,2,3],[3,1,2],[2,3,1]]",
    "saida": "False\n"
   }
  ],
  "exige": [],
  "proibe": [],
  "regras": [
   "Use uma função."
  ],
  "opcoes": {}
 },
 {
  "id": "5.1",
  "mod": "Matrizes",
  "nivel": "Médio",
  "origem": "prof",
  "titulo": "Multiplicação de matrizes",
  "enunciado": "Leia duas matrizes (uma por linha) e imprima o produto A×B. Se não for possível, imprima Erro!",
  "estilo": "Moodle",
  "modelo": "# Leia com input() e mostre com print()\n",
  "testes": [
   {
    "entrada": "[[2,1],[3,2]]\n[[1,2],[1,1]]",
    "saida": "[[3, 5], [5, 8]]\n"
   },
   {
    "entrada": "[[1]]\n[[2]]",
    "saida": "[[2]]\n"
   },
   {
    "entrada": "[[1,2]]\n[[1],[2]]",
    "saida": "[[5]]\n"
   },
   {
    "entrada": "[[1],[2]]\n[[1,2]]",
    "saida": "[[1, 2], [2, 4]]\n"
   },
   {
    "entrada": "[[1,0],[0,0]]\n[[2]]",
    "saida": "Erro!\n"
   },
   {
    "entrada": "[[1,2,3],[4,5,6]]\n[[7,8],[9,10],[11,12]]",
    "saida": "[[58, 64], [139, 154]]\n"
   },
   {
    "entrada": "[[1,0],[0,1]]\n[[4,5],[6,7]]",
    "saida": "[[4, 5], [6, 7]]\n"
   }
  ],
  "exige": [],
  "proibe": [],
  "regras": [],
  "opcoes": {}
 },
 {
  "id": "5.3",
  "mod": "Matrizes",
  "nivel": "Difícil",
  "origem": "prof",
  "titulo": "Determinante por Laplace (n ≥ 4)",
  "enunciado": "Leia uma matriz quadrada de ordem n ≥ 4 e calcule o determinante pelo Teorema de Laplace, recursivamente, até chegar em ordem 3.",
  "estilo": "Moodle",
  "modelo": "# Leia com input() e mostre com print()\n",
  "testes": [
   {
    "entrada": "[[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1]]",
    "saida": "1\n"
   },
   {
    "entrada": "[[2,0,0,0],[0,3,0,0],[0,0,4,0],[0,0,0,5]]",
    "saida": "120\n"
   },
   {
    "entrada": "[[1,2,3,4],[5,6,7,8],[9,10,11,12],[13,14,15,16]]",
    "saida": "0\n"
   },
   {
    "entrada": "[[3,2,0,1],[4,0,1,2],[3,0,2,1],[9,2,3,1]]",
    "saida": "24\n"
   },
   {
    "entrada": "[[0,1,0,0],[1,0,0,0],[0,0,1,0],[0,0,0,1]]",
    "saida": "-1\n"
   },
   {
    "entrada": "[[2,1,0,0,0],[1,2,1,0,0],[0,1,2,1,0],[0,0,1,2,1],[0,0,0,1,2]]",
    "saida": "6\n"
   }
  ],
  "exige": [
   "recursao"
  ],
  "proibe": [],
  "regras": [
   "Use recursão."
  ],
  "opcoes": {}
 },
 {
  "id": "m.transposta",
  "mod": "Matrizes",
  "nivel": "Fácil",
  "origem": "novo",
  "titulo": "Transposta",
  "enunciado": "Retorne a transposta de uma matriz m×n (lista de listas).",
  "estilo": "LeetCode",
  "modelo": "def transposta(m):\n    pass\n",
  "testes": [
   {
    "chamada": "print(repr(transposta([[1,2,3],[4,5,6]])))",
    "saida": "[[1, 4], [2, 5], [3, 6]]\n"
   },
   {
    "chamada": "print(repr(transposta([[1]])))",
    "saida": "[[1]]\n"
   },
   {
    "chamada": "print(repr(transposta([[1,2]])))",
    "saida": "[[1], [2]]\n"
   },
   {
    "chamada": "print(repr(transposta([[1],[2]])))",
    "saida": "[[1, 2]]\n"
   },
   {
    "chamada": "print(repr(transposta([[1,2],[3,4]])))",
    "saida": "[[1, 3], [2, 4]]\n"
   }
  ],
  "exige": [],
  "proibe": [],
  "regras": [],
  "opcoes": {}
 },
 {
  "id": "6.1",
  "mod": "Recursão",
  "nivel": "Médio",
  "origem": "prof",
  "titulo": "Índice comum (recursivo)",
  "enunciado": "Leia dois vetores (um por linha) e decida, com uma função RECURSIVA, se existe i com A[i] == B[i].",
  "estilo": "Moodle",
  "modelo": "# Leia com input() e mostre com print()\n",
  "testes": [
   {
    "entrada": "[1,3,5,7,'a','aba']\n[33,9,0]",
    "saida": "False\n"
   },
   {
    "entrada": "[1,2,3]\n[3,2,1]",
    "saida": "True\n"
   },
   {
    "entrada": "[1,2]\n[2,1]",
    "saida": "False\n"
   },
   {
    "entrada": "[]\n[1]",
    "saida": "False\n"
   },
   {
    "entrada": "['a','b']\n['c','b']",
    "saida": "True\n"
   },
   {
    "entrada": "[5]\n[5]",
    "saida": "True\n"
   }
  ],
  "exige": [
   "recursao"
  ],
  "proibe": [],
  "regras": [
   "Use recursão."
  ],
  "opcoes": {}
 },
 {
  "id": "6.2",
  "mod": "Recursão",
  "nivel": "Médio",
  "origem": "prof",
  "titulo": "Divisão inteira recursiva",
  "enunciado": "Leia a e b positivos (duas linhas) e imprima a // b usando recursão, somente com soma e subtração.",
  "estilo": "Moodle",
  "modelo": "# Leia com input() e mostre com print()\n",
  "testes": [
   {
    "entrada": "1\n3",
    "saida": "0\n"
   },
   {
    "entrada": "10\n3",
    "saida": "3\n"
   },
   {
    "entrada": "9\n3",
    "saida": "3\n"
   },
   {
    "entrada": "100\n7",
    "saida": "14\n"
   },
   {
    "entrada": "5\n1",
    "saida": "5\n"
   },
   {
    "entrada": "50\n50",
    "saida": "1\n"
   },
   {
    "entrada": "200\n2",
    "saida": "100\n"
   }
  ],
  "exige": [
   "recursao"
  ],
  "proibe": [
   "/",
   "//",
   "%"
  ],
  "regras": [
   "Use recursão.",
   "Não use: /, //, %."
  ],
  "opcoes": {}
 },
 {
  "id": "r.soma",
  "mod": "Recursão",
  "nivel": "Fácil",
  "origem": "novo",
  "titulo": "Soma aninhada",
  "enunciado": "Some todos os inteiros de uma lista que pode conter outras listas, em qualquer profundidade.",
  "estilo": "LeetCode",
  "modelo": "def soma_aninhada(lista):\n    pass\n",
  "testes": [
   {
    "chamada": "print(repr(soma_aninhada([1,[2,3],[4,[5]]])))",
    "saida": "15\n"
   },
   {
    "chamada": "print(repr(soma_aninhada([])))",
    "saida": "0\n"
   },
   {
    "chamada": "print(repr(soma_aninhada([[[[1]]]])))",
    "saida": "1\n"
   },
   {
    "chamada": "print(repr(soma_aninhada([1,2,3])))",
    "saida": "6\n"
   },
   {
    "chamada": "print(repr(soma_aninhada([[],[[]]])))",
    "saida": "0\n"
   },
   {
    "chamada": "print(repr(soma_aninhada([-1,[1,[-2,[2]]]])))",
    "saida": "0\n"
   }
  ],
  "exige": [
   "recursao"
  ],
  "proibe": [],
  "regras": [
   "Use recursão."
  ],
  "opcoes": {}
 },
 {
  "id": "r.hanoi",
  "mod": "Recursão",
  "nivel": "Médio",
  "origem": "novo",
  "titulo": "Torre de Hanói",
  "enunciado": "Retorne a lista de movimentos (origem, destino) para levar n discos de 'A' para 'C', usando 'B' como auxiliar, no menor número de passos.",
  "estilo": "LeetCode",
  "modelo": "def hanoi(n, origem='A', destino='C', aux='B'):\n    pass\n",
  "testes": [
   {
    "chamada": "print(repr(hanoi(0)))",
    "saida": "[]\n"
   },
   {
    "chamada": "print(repr(hanoi(1)))",
    "saida": "[('A', 'C')]\n"
   },
   {
    "chamada": "print(repr(hanoi(2)))",
    "saida": "[('A', 'B'), ('A', 'C'), ('B', 'C')]\n"
   },
   {
    "chamada": "print(repr(hanoi(3)))",
    "saida": "[('A', 'C'), ('A', 'B'), ('C', 'B'), ('A', 'C'), ('B', 'A'), ('B', 'C'), ('A', 'C')]\n"
   },
   {
    "chamada": "print(repr(hanoi(4)))",
    "saida": "[('A', 'B'), ('A', 'C'), ('B', 'C'), ('A', 'B'), ('C', 'A'), ('C', 'B'), ('A', 'B'), ('A', 'C'), ('B', 'C'), ('B', 'A'), ('C', 'A'), ('B', 'C'), ('A', 'B'), ('A', 'C'), ('B', 'C')]\n"
   },
   {
    "chamada": "print(repr(hanoi(5)))",
    "saida": "[('A', 'C'), ('A', 'B'), ('C', 'B'), ('A', 'C'), ('B', 'A'), ('B', 'C'), ('A', 'C'), ('A', 'B'), ('C', 'B'), ('C', 'A'), ('B', 'A'), ('C', 'B'), ('A', 'C'), ('A', 'B'), ('C', 'B'), ('A', 'C'), ('B', 'A'), ('B', 'C'), ('A', 'C'), ('B', 'A'), ('C', 'B'), ('C', 'A'), ('B', 'A'), ('B', 'C'), ('A', 'C'), ('A', 'B'), ('C', 'B'), ('A', 'C'), ('B', 'A'), ('B', 'C'), ('A', 'C')]\n"
   }
  ],
  "exige": [
   "recursao"
  ],
  "proibe": [],
  "regras": [
   "Use recursão."
  ],
  "opcoes": {}
 },
 {
  "id": "7.2",
  "mod": "Recursão",
  "nivel": "Difícil",
  "origem": "prof",
  "titulo": "Labirinto (backtracking)",
  "enunciado": "0 = aberto, 1 = fechado. O robô sai do canto superior esquerdo e vai até o inferior direito, só para a direita ou para baixo.\ncaminho_diagonal(m) retorna a lista de tuplas (i, j) do caminho, ou False.\nverifica_caminho_diagonal(m, l) retorna True se l for uma solução válida.",
  "estilo": "LeetCode",
  "modelo": "def caminho_diagonal(m):\n    pass\n\ndef verifica_caminho_diagonal(m, l):\n    pass\n",
  "testes": [
   {
    "chamada": "def _ok(m,c):\n n,k=len(m),len(m[0])\n if not c or c[0]!=(0,0) or c[-1]!=(n-1,k-1): return False\n if any(m[i][j] for i,j in c): return False\n return all((b[0]-a[0],b[1]-a[1]) in ((0,1),(1,0)) for a,b in zip(c,c[1:]))\nm=[[0,0,1],[0,1,0],[0,0,0]]\nr=caminho_diagonal(m)\nprint(False if r is False else _ok(m,r))",
    "saida": "True\n"
   },
   {
    "chamada": "def _ok(m,c):\n n,k=len(m),len(m[0])\n if not c or c[0]!=(0,0) or c[-1]!=(n-1,k-1): return False\n if any(m[i][j] for i,j in c): return False\n return all((b[0]-a[0],b[1]-a[1]) in ((0,1),(1,0)) for a,b in zip(c,c[1:]))\nm=[[0,0],[1,1]]\nr=caminho_diagonal(m)\nprint(False if r is False else _ok(m,r))",
    "saida": "False\n"
   },
   {
    "chamada": "def _ok(m,c):\n n,k=len(m),len(m[0])\n if not c or c[0]!=(0,0) or c[-1]!=(n-1,k-1): return False\n if any(m[i][j] for i,j in c): return False\n return all((b[0]-a[0],b[1]-a[1]) in ((0,1),(1,0)) for a,b in zip(c,c[1:]))\nm=[[1,0],[0,0]]\nr=caminho_diagonal(m)\nprint(False if r is False else _ok(m,r))",
    "saida": "False\n"
   },
   {
    "chamada": "def _ok(m,c):\n n,k=len(m),len(m[0])\n if not c or c[0]!=(0,0) or c[-1]!=(n-1,k-1): return False\n if any(m[i][j] for i,j in c): return False\n return all((b[0]-a[0],b[1]-a[1]) in ((0,1),(1,0)) for a,b in zip(c,c[1:]))\nm=[[0,0],[0,1]]\nr=caminho_diagonal(m)\nprint(False if r is False else _ok(m,r))",
    "saida": "False\n"
   },
   {
    "chamada": "def _ok(m,c):\n n,k=len(m),len(m[0])\n if not c or c[0]!=(0,0) or c[-1]!=(n-1,k-1): return False\n if any(m[i][j] for i,j in c): return False\n return all((b[0]-a[0],b[1]-a[1]) in ((0,1),(1,0)) for a,b in zip(c,c[1:]))\nm=[[0]]\nr=caminho_diagonal(m)\nprint(False if r is False else _ok(m,r))",
    "saida": "True\n"
   },
   {
    "chamada": "def _ok(m,c):\n n,k=len(m),len(m[0])\n if not c or c[0]!=(0,0) or c[-1]!=(n-1,k-1): return False\n if any(m[i][j] for i,j in c): return False\n return all((b[0]-a[0],b[1]-a[1]) in ((0,1),(1,0)) for a,b in zip(c,c[1:]))\nm=[[0,0,0],[1,1,0],[0,0,0]]\nr=caminho_diagonal(m)\nprint(False if r is False else _ok(m,r))",
    "saida": "True\n"
   },
   {
    "chamada": "def _ok(m,c):\n n,k=len(m),len(m[0])\n if not c or c[0]!=(0,0) or c[-1]!=(n-1,k-1): return False\n if any(m[i][j] for i,j in c): return False\n return all((b[0]-a[0],b[1]-a[1]) in ((0,1),(1,0)) for a,b in zip(c,c[1:]))\nm=[[0,1,0],[0,0,0],[1,1,0]]\nr=caminho_diagonal(m)\nprint(False if r is False else _ok(m,r))",
    "saida": "True\n"
   },
   {
    "chamada": "print(verifica_caminho_diagonal([[0,0],[1,0]],[(0,0),(0,1),(1,1)]))",
    "saida": "True\n"
   },
   {
    "chamada": "print(verifica_caminho_diagonal([[0,0],[1,0]],[(0,0),(1,0),(1,1)]))",
    "saida": "False\n"
   },
   {
    "chamada": "print(verifica_caminho_diagonal([[0,0],[0,0]],[(0,0),(1,1)]))",
    "saida": "False\n"
   },
   {
    "chamada": "print(verifica_caminho_diagonal([[0,0],[0,0]],[(0,0),(0,1)]))",
    "saida": "False\n"
   }
  ],
  "exige": [],
  "proibe": [],
  "regras": [],
  "opcoes": {}
 },
 {
  "id": "6.3",
  "mod": "Busca e ordenação",
  "nivel": "Médio",
  "origem": "prof",
  "titulo": "Busca binária",
  "enunciado": "Leia uma lista ordenada sem repetidos e um valor (duas linhas). Imprima o índice do valor, ou -1.",
  "estilo": "Moodle",
  "modelo": "# Leia com input() e mostre com print()\n",
  "testes": [
   {
    "entrada": "[1,2,3,6,10,101]\n10",
    "saida": "4\n"
   },
   {
    "entrada": "[-10,-2,0,7,21]\n2",
    "saida": "-1\n"
   },
   {
    "entrada": "[]\n1",
    "saida": "-1\n"
   },
   {
    "entrada": "[5]\n5",
    "saida": "0\n"
   },
   {
    "entrada": "[1,3,5,7]\n1",
    "saida": "0\n"
   },
   {
    "entrada": "[1,3,5,7]\n7",
    "saida": "3\n"
   },
   {
    "entrada": "[1,3,5,7]\n8",
    "saida": "-1\n"
   },
   {
    "entrada": "[2,4,6,8,10]\n6",
    "saida": "2\n"
   }
  ],
  "exige": [],
  "proibe": [
   ".index"
  ],
  "regras": [
   "Não use: index."
  ],
  "opcoes": {}
 },
 {
  "id": "6.4",
  "mod": "Busca e ordenação",
  "nivel": "Médio",
  "origem": "prof",
  "titulo": "Inserção com busca binária",
  "enunciado": "Ordene uma lista inserindo cada elemento, por busca binária, em uma lista u que começa vazia.",
  "estilo": "Moodle",
  "modelo": "# Leia com input() e mostre com print()\n",
  "testes": [
   {
    "entrada": "[3,-1,101,7,9,0]",
    "saida": "[-1, 0, 3, 7, 9, 101]\n"
   },
   {
    "entrada": "[1,3,21,9,3,0,1,7]",
    "saida": "[0, 1, 1, 3, 3, 7, 9, 21]\n"
   },
   {
    "entrada": "[]",
    "saida": "[]\n"
   },
   {
    "entrada": "[1]",
    "saida": "[1]\n"
   },
   {
    "entrada": "[5,4,3,2,1]",
    "saida": "[1, 2, 3, 4, 5]\n"
   },
   {
    "entrada": "[1,2,3]",
    "saida": "[1, 2, 3]\n"
   },
   {
    "entrada": "[2,2,2]",
    "saida": "[2, 2, 2]\n"
   },
   {
    "entrada": "[0,-5,10,-5]",
    "saida": "[-5, -5, 0, 10]\n"
   }
  ],
  "exige": [],
  "proibe": [
   "sorted",
   ".sort"
  ],
  "regras": [
   "Não use: sorted, sort."
  ],
  "opcoes": {}
 },
 {
  "id": "7.1",
  "mod": "Busca e ordenação",
  "nivel": "Médio",
  "origem": "prof",
  "titulo": "Selection sort recursivo",
  "enunciado": "Ordene o vetor recursivamente: ache o menor, troque com o primeiro e repita a partir da segunda posição.",
  "estilo": "Moodle",
  "modelo": "# Leia com input() e mostre com print()\n",
  "testes": [
   {
    "entrada": "[6,3,0,5]",
    "saida": "[0, 3, 5, 6]\n"
   },
   {
    "entrada": "[3,-1,101,7,9,0]",
    "saida": "[-1, 0, 3, 7, 9, 101]\n"
   },
   {
    "entrada": "[1,3,21,9,3,0,1,7]",
    "saida": "[0, 1, 1, 3, 3, 7, 9, 21]\n"
   },
   {
    "entrada": "[]",
    "saida": "[]\n"
   },
   {
    "entrada": "[1]",
    "saida": "[1]\n"
   },
   {
    "entrada": "[5,4,3,2,1]",
    "saida": "[1, 2, 3, 4, 5]\n"
   },
   {
    "entrada": "[1,2,3]",
    "saida": "[1, 2, 3]\n"
   },
   {
    "entrada": "[2,2,2]",
    "saida": "[2, 2, 2]\n"
   },
   {
    "entrada": "[0,-5,10,-5]",
    "saida": "[-5, -5, 0, 10]\n"
   }
  ],
  "exige": [
   "recursao"
  ],
  "proibe": [
   "sorted",
   ".sort",
   "min",
   "max"
  ],
  "regras": [
   "Use recursão.",
   "Não use: sorted, sort, min, max."
  ],
  "opcoes": {}
 },
 {
  "id": "o.bolha",
  "mod": "Busca e ordenação",
  "nivel": "Fácil",
  "origem": "novo",
  "titulo": "Bubble sort",
  "enunciado": "Retorne uma nova lista ordenada usando o método da bolha.",
  "estilo": "LeetCode",
  "modelo": "def bolha(lista):\n    pass\n",
  "testes": [
   {
    "chamada": "print(repr(bolha([3,-1,101,7,9,0])))",
    "saida": "[-1, 0, 3, 7, 9, 101]\n"
   },
   {
    "chamada": "print(repr(bolha([1,3,21,9,3,0,1,7])))",
    "saida": "[0, 1, 1, 3, 3, 7, 9, 21]\n"
   },
   {
    "chamada": "print(repr(bolha([])))",
    "saida": "[]\n"
   },
   {
    "chamada": "print(repr(bolha([1])))",
    "saida": "[1]\n"
   },
   {
    "chamada": "print(repr(bolha([5,4,3,2,1])))",
    "saida": "[1, 2, 3, 4, 5]\n"
   },
   {
    "chamada": "print(repr(bolha([1,2,3])))",
    "saida": "[1, 2, 3]\n"
   },
   {
    "chamada": "print(repr(bolha([2,2,2])))",
    "saida": "[2, 2, 2]\n"
   },
   {
    "chamada": "print(repr(bolha([0,-5,10,-5])))",
    "saida": "[-5, -5, 0, 10]\n"
   }
  ],
  "exige": [
   "for"
  ],
  "proibe": [
   "sorted",
   ".sort"
  ],
  "regras": [
   "Use for.",
   "Não use: sorted, sort."
  ],
  "opcoes": {}
 },
 {
  "id": "7.3",
  "mod": "POO",
  "nivel": "Difícil",
  "origem": "prof",
  "titulo": "Classe Vetor com MDC",
  "enunciado": "Crie a classe Vetor, que herda de list, com o método mdc() que retorna a tupla ordenada dos MDCs entre os pares de elementos.\nIgnore o que não for inteiro positivo, mas conte floats e strings que representem inteiros positivos (6.0, '9.0'). Elementos iguais não contam duas vezes, MDCs repetidos aparecem uma vez, e sem pares o resultado é (). Não use funções de ordenação.",
  "estilo": "LeetCode",
  "modelo": "class Vetor(list):\n    def mdc(self):\n        pass\n",
  "testes": [
   {
    "chamada": "a=Vetor((6,9))\nprint(a, a.mdc())",
    "saida": "[6, 9] (3,)\n"
   },
   {
    "chamada": "b=Vetor([1])\nc=Vetor([6.0,'9.0','9',9])\nprint(b.mdc(), c.mdc())",
    "saida": "() (3,)\n"
   },
   {
    "chamada": "c=Vetor([6.0,'9.0','9',9])\nc[2]=5\nprint(c.mdc())",
    "saida": "(1, 3)\n"
   },
   {
    "chamada": "print(Vetor().mdc())",
    "saida": "()\n"
   },
   {
    "chamada": "print(Vetor([-4,0,2.5,'x',8,12]).mdc())",
    "saida": "(4,)\n"
   },
   {
    "chamada": "print(Vetor([100,75,50,30]).mdc())",
    "saida": "(10, 15, 25, 50)\n"
   },
   {
    "chamada": "print(isinstance(Vetor([1]),list), Vetor([7,7,7]).mdc())",
    "saida": "True ()\n"
   }
  ],
  "exige": [],
  "proibe": [
   "sorted",
   ".sort"
  ],
  "regras": [
   "Não use: sorted, sort."
  ],
  "opcoes": {}
 },
 {
  "id": "8.1",
  "mod": "POO",
  "nivel": "Médio",
  "origem": "prof",
  "titulo": "Classe Matriz",
  "enunciado": "Implemente Matriz(n, m, v), com n linhas, m colunas e v a lista dos n·m elementos. Sobrecarregue +, -, * e __repr__ (que mostra a lista de listas).",
  "estilo": "LeetCode",
  "modelo": "class Matriz:\n    def __init__(self, n, m, v):\n        pass\n\n    def __add__(self, other):\n        pass\n\n    def __sub__(self, other):\n        pass\n\n    def __mul__(self, other):\n        pass\n\n    def __repr__(self):\n        pass\n",
  "testes": [
   {
    "chamada": "print(Matriz(2,2,[1, 2, 3, 4]) + Matriz(2,2,[1, 0, 1, 0]))",
    "saida": "[[2, 2], [4, 4]]\n"
   },
   {
    "chamada": "print(Matriz(2,2,[1, 2, 3, 4]) - Matriz(2,2,[1, 0, 1, 0]))",
    "saida": "[[0, 2], [2, 4]]\n"
   },
   {
    "chamada": "print(Matriz(2,2,[1, 2, 3, 4]) * Matriz(2,2,[1, 0, 1, 0]))",
    "saida": "[[3, 0], [7, 0]]\n"
   },
   {
    "chamada": "print(Matriz(1,3,[1, 2, 3]) * Matriz(3,1,[4, 5, 6]))",
    "saida": "[[32]]\n"
   },
   {
    "chamada": "print(Matriz(3,1,[1, 2, 3]) * Matriz(1,3,[4, 5, 6]))",
    "saida": "[[4, 5, 6], [8, 10, 12], [12, 15, 18]]\n"
   },
   {
    "chamada": "print(Matriz(1,1,[5]) + Matriz(1,1,[7]))",
    "saida": "[[12]]\n"
   },
   {
    "chamada": "print(Matriz(2,3,[1, 2, 3, 4, 5, 6]) - Matriz(2,3,[6, 5, 4, 3, 2, 1]))",
    "saida": "[[-5, -3, -1], [1, 3, 5]]\n"
   }
  ],
  "exige": [],
  "proibe": [],
  "regras": [],
  "opcoes": {}
 },
 {
  "id": "8.2",
  "mod": "POO",
  "nivel": "Difícil",
  "origem": "prof",
  "titulo": "Classe Polinômio",
  "enunciado": "Implemente Polinomio (p(x) = a0 + a1x + ... ) com __init__, __setitem__, __getitem__, grau, __add__, __sub__, __mul__ e avalia.\nLeia os coeficientes de p, os de q e um número x (três linhas). Imprima p(x), q(x), (p+q)(x), (p-q)(x) e (p*q)(x) na mesma linha.",
  "estilo": "Moodle",
  "modelo": "# Leia com input() e mostre com print()\n",
  "testes": [
   {
    "entrada": "[1,2,0,0.5]\n[0,-1,2]\n3",
    "saida": "20.5 15 35.5 5.5 307.5\n"
   },
   {
    "entrada": "[1]\n[2]\n10",
    "saida": "1 2 3 -1 2\n"
   },
   {
    "entrada": "[0,1]\n[0,1]\n-2",
    "saida": "-2 -2 -4 0 4\n"
   },
   {
    "entrada": "[1,1,1]\n[-1,-1,-1]\n2",
    "saida": "7 -7 0 14 -49\n"
   },
   {
    "entrada": "[]\n[3,2]\n4",
    "saida": "0 11 11 -11 0\n"
   },
   {
    "entrada": "[2,0,0,1]\n[1,1]\n0",
    "saida": "2 1 3 1 2\n"
   }
  ],
  "exige": [
   "classe"
  ],
  "proibe": [],
  "regras": [
   "Crie uma classe."
  ],
  "opcoes": {
   "numerico": true
  }
 },
 {
  "id": "9.1",
  "mod": "POO",
  "nivel": "Médio",
  "origem": "prof",
  "titulo": "Derivada do polinômio",
  "enunciado": "Acrescente derivada() à classe Polinomio. Leia uma tupla (p, x), com p a lista de coeficientes, e imprima p.derivada().avalia(x).",
  "estilo": "Moodle",
  "modelo": "# Leia com input() e mostre com print()\n",
  "testes": [
   {
    "entrada": "([1,2,3], 2)",
    "saida": "14\n"
   },
   {
    "entrada": "([5], 10)",
    "saida": "0\n"
   },
   {
    "entrada": "([0,1], 7)",
    "saida": "1\n"
   },
   {
    "entrada": "([1,0,0,2], -1)",
    "saida": "6\n"
   },
   {
    "entrada": "([1.5,5,-1], 2)",
    "saida": "1\n"
   },
   {
    "entrada": "([], 3)",
    "saida": "0\n"
   },
   {
    "entrada": "([0,0,0,0,1], 3)",
    "saida": "108\n"
   }
  ],
  "exige": [
   "classe"
  ],
  "proibe": [],
  "regras": [
   "Crie uma classe."
  ],
  "opcoes": {
   "numerico": true
  }
 },
 {
  "id": "9.4",
  "mod": "POO",
  "nivel": "Difícil",
  "origem": "prof",
  "titulo": "Decimal de precisão infinita",
  "enunciado": "Implemente NumeroDecimal usando só inteiros, com __add__, __sub__ e __repr__ (com vírgula).\nLeia três linhas: o primeiro número, o operador (+ ou -) e o segundo número. Imprima o resultado.",
  "estilo": "Moodle",
  "modelo": "# Leia com input() e mostre com print()\n",
  "testes": [
   {
    "entrada": "0.1\n+\n1000000000000000.999999999999999999",
    "saida": "1000000000000001,099999999999999999\n"
   },
   {
    "entrada": "0.1\n-\n1000000000000000.999999999999999999",
    "saida": "-1000000000000000,899999999999999999\n"
   },
   {
    "entrada": "0.1\n+\n0.2",
    "saida": "0,3\n"
   },
   {
    "entrada": "1.5\n-\n0.25",
    "saida": "1,25\n"
   },
   {
    "entrada": "99.99\n+\n0.01",
    "saida": "100,00\n"
   },
   {
    "entrada": "12345678901234567890.5\n+\n0.5",
    "saida": "12345678901234567891,0\n"
   },
   {
    "entrada": "0.000000000000000001\n-\n0.000000000000000002",
    "saida": "-0,000000000000000001\n"
   }
  ],
  "exige": [
   "classe"
  ],
  "proibe": [
   "float",
   "Decimal"
  ],
  "regras": [
   "Crie uma classe.",
   "Não use: float, Decimal."
  ],
  "opcoes": {
   "virgula": true
  }
 },
 {
  "id": "p.conta",
  "mod": "POO",
  "nivel": "Fácil",
  "origem": "novo",
  "titulo": "Conta bancária",
  "enunciado": "Crie ContaBancaria(titular, saldo=0) com depositar(v), sacar(v) e o atributo saldo. depositar e sacar retornam True se a operação for feita. Valores ≤ 0 ou saque maior que o saldo retornam False e não mudam nada.",
  "estilo": "LeetCode",
  "modelo": "class ContaBancaria:\n    def __init__(self, titular, saldo=0):\n        pass\n",
  "testes": [
   {
    "chamada": "c=ContaBancaria('Ana')\nprint(c.depositar(100))\nprint(c.saldo)",
    "saida": "True\n100\n"
   },
   {
    "chamada": "c=ContaBancaria('Ana', 50)\nprint(c.sacar(20))\nprint(c.saldo)",
    "saida": "True\n30\n"
   },
   {
    "chamada": "c=ContaBancaria('Ana', 50)\nprint(c.sacar(80))\nprint(c.saldo)",
    "saida": "False\n50\n"
   },
   {
    "chamada": "c=ContaBancaria('Ana')\nprint(c.depositar(-5))\nprint(c.saldo)",
    "saida": "False\n0\n"
   },
   {
    "chamada": "c=ContaBancaria('Ana', 10)\nprint(c.sacar(10), c.sacar(1))\nprint(c.saldo)",
    "saida": "True False\n0\n"
   },
   {
    "chamada": "c=ContaBancaria('Ana', 5)\nprint(c.sacar(0), c.depositar(0))\nprint(c.saldo)",
    "saida": "False False\n5\n"
   }
  ],
  "exige": [],
  "proibe": [],
  "regras": [],
  "opcoes": {}
 },
 {
  "id": "p.pilha",
  "mod": "POO",
  "nivel": "Médio",
  "origem": "leet",
  "titulo": "Pilha com mínimo",
  "enunciado": "Crie PilhaMin com push(x), pop() (retorna o topo), topo(), minimo() e __len__. A pilha nunca é consultada vazia.",
  "estilo": "LeetCode",
  "modelo": "class PilhaMin:\n    def __init__(self):\n        pass\n",
  "testes": [
   {
    "chamada": "p=PilhaMin()\np.push(5);p.push(3);p.push(7)\nprint(p.minimo(), p.topo(), len(p))",
    "saida": "3 7 3\n"
   },
   {
    "chamada": "p=PilhaMin()\np.push(2);p.push(1)\nprint(p.pop(), p.minimo())",
    "saida": "1 2\n"
   },
   {
    "chamada": "p=PilhaMin()\nprint(len(p))",
    "saida": "0\n"
   },
   {
    "chamada": "p=PilhaMin()\np.push(-1);p.push(-1);p.pop()\nprint(p.minimo())",
    "saida": "-1\n"
   },
   {
    "chamada": "p=PilhaMin()\nfor x in [9,8,7,10]: p.push(x)\np.pop();p.pop()\nprint(p.minimo(), p.topo())",
    "saida": "8 8\n"
   },
   {
    "chamada": "a=PilhaMin();b=PilhaMin()\na.push(1)\nprint(len(a), len(b))",
    "saida": "1 0\n"
   }
  ],
  "exige": [],
  "proibe": [],
  "regras": [],
  "opcoes": {}
 },
 {
  "id": "9.2",
  "mod": "Métodos numéricos",
  "nivel": "Difícil",
  "origem": "prof",
  "titulo": "Newton-Raphson",
  "enunciado": "Leia os coeficientes do polinômio, o ponto inicial x0 e o número de iterações n (três linhas). Imprima a tupla (f(xn), xn) com 2 casas decimais. Se houver divisão por zero, imprima Abortado (use try/except).",
  "estilo": "Moodle",
  "modelo": "# Leia com input() e mostre com print()\n",
  "testes": [
   {
    "entrada": "[3,2]\n2\n1",
    "saida": "(0.00, -1.50)\n"
   },
   {
    "entrada": "[1.5,5,-1]\n2\n2",
    "saida": "(-12.36, -1.98)\n"
   },
   {
    "entrada": "[1.5,5,-1]\n2\n5",
    "saida": "(-0.00, -0.28)\n"
   },
   {
    "entrada": "[5,5,2]\n0\n10",
    "saida": "(6.50, -2.77)\n"
   },
   {
    "entrada": "[1,0,1]\n0\n3",
    "saida": "Abortado\n"
   },
   {
    "entrada": "[-4,0,1]\n3\n6",
    "saida": "(0.00, 2.00)\n"
   },
   {
    "entrada": "[7]\n1\n2",
    "saida": "Abortado\n"
   }
  ],
  "exige": [
   "try"
  ],
  "proibe": [],
  "regras": [
   "Use try/except."
  ],
  "opcoes": {}
 },
 {
  "id": "9.3",
  "mod": "Métodos numéricos",
  "nivel": "Difícil",
  "origem": "prof",
  "titulo": "Integração numérica",
  "enunciado": "Leia a tupla (p, a, b, n). Calcule a integral do polinômio p em [a, b] com n subintervalos, pela regra dos retângulos (ponto médio) e pela trapezoidal. Imprima (f1, f2) com 2 casas.",
  "estilo": "Moodle",
  "modelo": "# Leia com input() e mostre com print()\n",
  "testes": [
   {
    "entrada": "([0,0,1], 0, 1, 1)",
    "saida": "(0.25, 0.50)\n"
   },
   {
    "entrada": "([0,0,1], 0, 1, 10)",
    "saida": "(0.33, 0.34)\n"
   },
   {
    "entrada": "([1], 0, 5, 3)",
    "saida": "(5.00, 5.00)\n"
   },
   {
    "entrada": "([0,1], -1, 1, 4)",
    "saida": "(0.00, 0.00)\n"
   },
   {
    "entrada": "([1,2,3], 0, 2, 2)",
    "saida": "(13.50, 15.00)\n"
   },
   {
    "entrada": "([0,0,0,1], 0, 2, 100)",
    "saida": "(4.00, 4.00)\n"
   },
   {
    "entrada": "([2,-1], 1, 3, 1)",
    "saida": "(0.00, 0.00)\n"
   }
  ],
  "exige": [],
  "proibe": [],
  "regras": [],
  "opcoes": {}
 },
 {
  "id": "m.validar-adicionar",
  "mod": "Matrizes",
  "nivel": "Médio",
  "origem": "novo",
  "titulo": "Validar e expandir uma matriz",
  "enunciado": "Implemente três funções: eh_matriz(matriz), adicionar_linha(matriz, linha) e adicionar_coluna(matriz, coluna). Uma matriz válida é uma lista não vazia de linhas não vazias, todas com o mesmo número de elementos; ela pode ser retangular e não precisa ser quadrada. eh_matriz deve retornar True ou False. As funções de adição devem retornar uma nova matriz sem alterar a original. A linha precisa ter o mesmo tamanho das linhas existentes; a coluna precisa ter um valor para cada linha. Se a matriz for inválida ou o tamanho não corresponder, levante ValueError.",
  "estilo": "LeetCode",
  "modelo": "def eh_matriz(matriz):\n    pass\n\n\ndef adicionar_linha(matriz, linha):\n    pass\n\n\ndef adicionar_coluna(matriz, coluna):\n    pass\n",
  "testes": [
   {
    "chamada": "print(repr(eh_matriz([[1,2,3],[4,5,6]])))",
    "saida": "True\n"
   },
   {
    "chamada": "print(repr(eh_matriz([[1,2],[3,4]])))",
    "saida": "True\n"
   },
   {
    "chamada": "print(repr(eh_matriz([[1,2,3]])))",
    "saida": "True\n"
   },
   {
    "chamada": "print(repr(eh_matriz([[1],[2],[3]])))",
    "saida": "True\n"
   },
   {
    "chamada": "print(repr(eh_matriz([])))",
    "saida": "False\n"
   },
   {
    "chamada": "print(repr(eh_matriz([[1,2],[3]])))",
    "saida": "False\n"
   },
   {
    "chamada": "print(repr(eh_matriz([[1,2],3])))",
    "saida": "False\n"
   },
   {
    "chamada": "print(repr(eh_matriz([[],[]])))",
    "saida": "False\n"
   },
   {
    "chamada": "matriz = [[1,2],[3,4]]\nresultado = adicionar_linha(matriz, [5,6])\nprint(repr((resultado, matriz)))",
    "saida": "([[1, 2], [3, 4], [5, 6]], [[1, 2], [3, 4]])\n"
   },
   {
    "chamada": "try:\n    adicionar_linha([[1,2],[3,4]], [5])\nexcept ValueError:\n    print('ValueError')",
    "saida": "ValueError\n"
   },
   {
    "chamada": "try:\n    adicionar_linha([[1,2],[3]], [5,6])\nexcept ValueError:\n    print('ValueError')",
    "saida": "ValueError\n"
   },
   {
    "chamada": "try:\n    adicionar_linha([[1,2],[3,4]], (5,6))\nexcept ValueError:\n    print('ValueError')",
    "saida": "ValueError\n"
   },
   {
    "chamada": "matriz = [[1,2],[3,4]]\nresultado = adicionar_coluna(matriz, [5,6])\nprint(repr((resultado, matriz)))",
    "saida": "([[1, 2, 5], [3, 4, 6]], [[1, 2], [3, 4]])\n"
   },
   {
    "chamada": "try:\n    adicionar_coluna([[1,2],[3,4]], [5])\nexcept ValueError:\n    print('ValueError')",
    "saida": "ValueError\n"
   },
   {
    "chamada": "try:\n    adicionar_coluna([[1,2],[3]], [5,6])\nexcept ValueError:\n    print('ValueError')",
    "saida": "ValueError\n"
   },
   {
    "chamada": "try:\n    adicionar_coluna([[1,2],[3,4]], (5,6))\nexcept ValueError:\n    print('ValueError')",
    "saida": "ValueError\n"
   }
  ],
  "exige": [],
  "proibe": [],
  "regras": [
   "Defina as três funções com os nomes e parâmetros indicados.",
   "Retorne matrizes novas ao adicionar; não modifique a matriz recebida.",
   "Levante ValueError para matrizes inválidas ou dimensões incompatíveis."
  ],
  "opcoes": {}
 },
 {
  "id": "f.palindromo-numero",
  "mod": "Fundamentos",
  "nivel": "Fácil",
  "origem": "leet",
  "titulo": "Palíndromo numérico",
  "enunciado": "Implemente eh_palindromo(numero), que retorna True se os dígitos do inteiro formam a mesma sequência nos dois sentidos. Números negativos não são palíndromos e zero é. Não converta o número para texto: percorra e reconstrua seus dígitos usando divisão inteira (//) e resto (%).",
  "estilo": "LeetCode",
  "modelo": "def eh_palindromo(numero):\n    pass\n",
  "testes": [
   {
    "chamada": "print(repr(eh_palindromo(121)))",
    "saida": "True\n"
   },
   {
    "chamada": "print(repr(eh_palindromo(-121)))",
    "saida": "False\n"
   },
   {
    "chamada": "print(repr(eh_palindromo(10)))",
    "saida": "False\n"
   },
   {
    "chamada": "print(repr(eh_palindromo(0)))",
    "saida": "True\n"
   },
   {
    "chamada": "print(repr(eh_palindromo(7)))",
    "saida": "True\n"
   },
   {
    "chamada": "print(repr(eh_palindromo(1221)))",
    "saida": "True\n"
   },
   {
    "chamada": "print(repr(eh_palindromo(12321)))",
    "saida": "True\n"
   },
   {
    "chamada": "print(repr(eh_palindromo(1001)))",
    "saida": "True\n"
   },
   {
    "chamada": "print(repr(eh_palindromo(100)))",
    "saida": "False\n"
   },
   {
    "chamada": "print(repr(eh_palindromo(123456789)))",
    "saida": "False\n"
   }
  ],
  "exige": [
   "while",
   "divisao_inteira",
   "resto"
  ],
  "proibe": [
   "str",
   "repr"
  ],
  "regras": [
   "Use while, // e % para trabalhar com os dígitos.",
   "Não converta o número em string."
  ],
  "opcoes": {}
 },
 {
  "id": "f.fizz-buzz",
  "mod": "Fundamentos",
  "nivel": "Fácil",
  "origem": "leet",
  "titulo": "Fizz Buzz",
  "enunciado": "Implemente fizz_buzz(n), que retorna uma lista de strings para os inteiros de 1 até n. Para múltiplos de 3, use 'Fizz'; de 5, 'Buzz'; de ambos, 'FizzBuzz'. Para os demais números, inclua sua representação em texto. Considere n ≥ 0; para n igual a 0, retorne uma lista vazia.",
  "estilo": "LeetCode",
  "modelo": "def fizz_buzz(n):\n    pass\n",
  "testes": [
   {
    "chamada": "print(repr(fizz_buzz(0)))",
    "saida": "[]\n"
   },
   {
    "chamada": "print(repr(fizz_buzz(1)))",
    "saida": "['1']\n"
   },
   {
    "chamada": "print(repr(fizz_buzz(3)))",
    "saida": "['1', '2', 'Fizz']\n"
   },
   {
    "chamada": "print(repr(fizz_buzz(5)))",
    "saida": "['1', '2', 'Fizz', '4', 'Buzz']\n"
   },
   {
    "chamada": "print(repr(fizz_buzz(15)))",
    "saida": "['1', '2', 'Fizz', '4', 'Buzz', 'Fizz', '7', '8', 'Fizz', 'Buzz', '11', 'Fizz', '13', '14', 'FizzBuzz']\n"
   },
   {
    "chamada": "print(repr(fizz_buzz(16)))",
    "saida": "['1', '2', 'Fizz', '4', 'Buzz', 'Fizz', '7', '8', 'Fizz', 'Buzz', '11', 'Fizz', '13', '14', 'FizzBuzz', '16']\n"
   }
  ],
  "exige": [
   "for"
  ],
  "proibe": [],
  "regras": [
   "Percorra os números de 1 até n usando for.",
   "Retorne a lista; não imprima os resultados."
  ],
  "opcoes": {}
 },
 {
  "id": "d.contem-duplicados",
  "mod": "Dicionários e sets",
  "nivel": "Fácil",
  "origem": "leet",
  "titulo": "Contém duplicatas",
  "enunciado": "Implemente contem_duplicados(numeros), que retorna True se algum inteiro aparecer mais de uma vez e False se todos forem distintos. A lista pode estar vazia; não a altere.",
  "estilo": "LeetCode",
  "modelo": "def contem_duplicados(numeros):\n    pass\n",
  "testes": [
   {
    "chamada": "print(repr(contem_duplicados([])))",
    "saida": "False\n"
   },
   {
    "chamada": "print(repr(contem_duplicados([1])))",
    "saida": "False\n"
   },
   {
    "chamada": "print(repr(contem_duplicados([1,2,3,4])))",
    "saida": "False\n"
   },
   {
    "chamada": "print(repr(contem_duplicados([1,2,1])))",
    "saida": "True\n"
   },
   {
    "chamada": "print(repr(contem_duplicados([5,5])))",
    "saida": "True\n"
   },
   {
    "chamada": "print(repr(contem_duplicados([0,-1,2,-1])))",
    "saida": "True\n"
   },
   {
    "chamada": "print(repr(contem_duplicados([1,2,3,4,5])))",
    "saida": "False\n"
   }
  ],
  "exige": [],
  "proibe": [],
  "regras": [
   "Retorne apenas um booleano; não remova nem reorganize os elementos.",
   "Você pode usar um conjunto ou outra estratégia para detectar repetições."
  ],
  "opcoes": {}
 },
 {
  "id": "l.inverter-caracteres",
  "mod": "Listas e tuplas",
  "nivel": "Médio",
  "origem": "leet",
  "titulo": "Inverter lista de caracteres in-place",
  "enunciado": "Implemente inverter_caracteres(caracteres), que recebe uma lista de strings de um caractere e inverte a própria lista. Use dois índices, um no início e outro no fim, aproximando-os até o centro e trocando os elementos. Modifique a lista recebida e retorne None; não crie uma lista invertida para devolver.",
  "estilo": "LeetCode",
  "modelo": "def inverter_caracteres(caracteres):\n    pass\n",
  "testes": [
   {
    "chamada": "caracteres = []\nresultado = inverter_caracteres(caracteres)\nprint(repr((caracteres, resultado)))",
    "saida": "([], None)\n"
   },
   {
    "chamada": "caracteres = ['a']\nresultado = inverter_caracteres(caracteres)\nprint(repr((caracteres, resultado)))",
    "saida": "(['a'], None)\n"
   },
   {
    "chamada": "caracteres = ['a','b']\nresultado = inverter_caracteres(caracteres)\nprint(repr((caracteres, resultado)))",
    "saida": "(['b', 'a'], None)\n"
   },
   {
    "chamada": "caracteres = ['h','e','l','l','o']\nresultado = inverter_caracteres(caracteres)\nprint(repr((caracteres, resultado)))",
    "saida": "(['o', 'l', 'l', 'e', 'h'], None)\n"
   },
   {
    "chamada": "caracteres = ['H','a','n','n','a','h']\nresultado = inverter_caracteres(caracteres)\nprint(repr((caracteres, resultado)))",
    "saida": "(['h', 'a', 'n', 'n', 'a', 'H'], None)\n"
   },
   {
    "chamada": "caracteres = ['a','a','a','a']\nresultado = inverter_caracteres(caracteres)\nprint(repr((caracteres, resultado)))",
    "saida": "(['a', 'a', 'a', 'a'], None)\n"
   },
   {
    "chamada": "caracteres = ['a','b','a']\nresultado = inverter_caracteres(caracteres)\nprint(repr((caracteres, resultado)))",
    "saida": "(['a', 'b', 'a'], None)\n"
   }
  ],
  "exige": [
   "while"
  ],
  "proibe": [
   "[::-1]",
   "reversed",
   ".reverse"
  ],
  "regras": [
   "Use dois índices e while para fazer as trocas na lista recebida.",
   "Não use slicing, reversed() ou list.reverse().",
   "A função deve modificar a lista original e retornar None."
  ],
  "opcoes": {}
 }
];
