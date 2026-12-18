# Treino de Programação

Plataforma interativa para praticar Python e C++ com exercícios, execução no navegador, testes automáticos e acompanhamento de progresso. O projeto contém 97 exercícios de diferentes níveis e assuntos.

## Acessar o site

[Abrir Treino de Python](https://mateuslucas1879.github.io/Exercicios-Python-Moodle/)

O site é estático e está hospedado pelo GitHub Pages. O Python é executado no navegador com Pyodide; não é necessário instalar Python no servidor.

## Recursos

- Exercícios de fundamentos, strings, listas, dicionários, matrizes, recursão, algoritmos e programação orientada a objetos.
- Instruções, exemplos de entrada e saída, regras específicas e modelos de código para os exercícios.
- É obrigatório definir pelo menos uma função com `def` em cada solução. Métodos de classes também contam.
- Editor Python com números de linha, indentação automática de quatro espaços, fechamento de parênteses e aspas, e destaque de pares.
- Seletor de linguagem com suporte a Python e C++.
- Atalhos do editor:
  - `Tab`: indentar com quatro espaços.
  - `Shift+Tab`: recuar a indentação.
  - `Ctrl+/` ou `Cmd+/`: comentar ou descomentar.
  - `Ctrl+Enter` ou `Cmd+Enter`: executar todos os testes.
- Aba **Problemas** com erros de sintaxe e nomes não definidos, sugestões de nomes semelhantes e navegação para a linha indicada.
- Aba **Terminal** para executar o código com **Run** e consultar a saída, erros e resultados dos testes.
- Dicas graduais que ajudam a organizar a solução sem entregar o código, além de explicações para erros comuns do Python.
- Painel de progresso com exercícios explorados, notas máximas, média, conclusão por assunto e recomendação para continuar.
- Redimensionamento do enunciado e do editor com mouse ou teclado; em telas menores, os painéis ficam empilhados.

## Executar e testar

1. Abra um exercício e leia o enunciado, as instruções e as regras.
2. Escreva a solução no editor. O código e os problemas são salvos no navegador.
3. Use **Run** para executar o código com a entrada ou chamada de exemplo.
4. Use **Testar todos** ou `Ctrl+Enter` para conferir todos os casos do exercício, inclusive os casos extras.
5. Se a solução estiver pronta, use **Enviar e dar nota** para calcular a nota.

Quando um teste falha, os resultados mostram a entrada ou chamada, a saída esperada, a saída obtida e, quando aplicável, a primeira linha divergente ou o traceback. Erros de execução, como `IndexError` e `TypeError`, também indicam e destacam a linha do código.

Os avisos de nomes não definidos são sugestões para ajudar a encontrar possíveis erros de digitação. Revise o contexto antes de alterar o código; o corretor não substitui uma revisão completa do programa.

## Notas e progresso

- A nota é calculada pela proporção de testes aprovados: `testes aprovados ÷ total de testes × 10`.
- O descumprimento de uma regra específica ou a ausência de uma função limita a nota a 7.
- O site guarda a melhor nota de cada exercício neste navegador. O progresso não é compartilhado automaticamente entre navegadores ou dispositivos.

## Executar localmente

Clone ou baixe o repositório, abra um terminal na pasta do projeto e inicie um servidor HTTP:

```bash
python -m http.server 8000
```

Depois, abra [http://localhost:8000](http://localhost:8000). Abrir `index.html` diretamente não funciona porque o projeto usa um Web Worker. É necessária uma conexão com a internet para carregar Pyodide, CodeMirror e seus complementos pelas CDNs.

## Executar os testes automatizados

Na raiz do repositório, execute:

```bash
python -m unittest discover -s tests -v
```

Os testes verificam o corretor Python e a integridade dos 97 exercícios, incluindo a presença de casos de limite nas suítes mais curtas.

## Publicar no GitHub Pages

O repositório usa a branch `master`:

1. Envie os arquivos do projeto para a raiz da branch `master`.
2. No GitHub, abra **Settings → Pages**.
3. Em **Build and deployment**, selecione **Deploy from a branch**.
4. Escolha `master` e a pasta `/(root)`, depois clique em **Save**.
5. Aguarde a publicação. O site ficará disponível em:
   `https://mateuslucas1879.github.io/Exercicios-Python-Moodle/`

Após enviar novas alterações para `master`, o GitHub Pages publica a versão atualizada.

## Adicionar ou editar exercícios

Os exercícios ficam em [exercicios.js](./exercicios.js), no array `window.EXERCICIOS`. Cada item define, entre outros dados, o identificador, o título, o enunciado, o modelo de código, os testes e as regras.

Ao adicionar um exercício:

- mantenha os exemplos de entrada e saída alinhados ao enunciado;
- inclua casos comuns e casos de limite;
- indique as técnicas obrigatórias ou proibidas nos campos de regras correspondentes;
- confirme que a solução deve definir ao menos uma função;
- teste o exercício na interface com **Testar todos** e **Enviar e dar nota**.

## Tecnologias

- HTML, CSS e JavaScript.
- [CodeMirror 5](https://codemirror.net/5/) para edição de código.
- [Pyodide](https://pyodide.org/) para executar Python no navegador, isolado em um Web Worker.
- GitHub Pages para hospedagem.
