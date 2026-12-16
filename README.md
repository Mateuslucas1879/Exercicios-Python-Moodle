# Treino de Python

Site de exercícios com correção automática e nota de 0 a 10. O Python roda no navegador (Pyodide).

## Publicar no GitHub Pages
1. Crie um repositório público (ex.: `estudo-python`).
2. Envie **o conteúdo desta pasta** para a raiz da branch principal (neste projeto, `master`).
3. Em Settings → Pages: Source = "Deploy from a branch", selecione a branch principal / `(root)`.
4. Aguarde alguns minutos e abra `https://SEU-USUARIO.github.io/estudo-python/`.

## Testar exercícios
- "Testar todos" executa todos os casos do exercício, inclusive os casos extras; `Ctrl+Enter` faz o mesmo.
- Em cada falha, são mostrados a entrada, o esperado, o obtido e a linha divergente ou o traceback.
- Erros de sintaxe são verificados enquanto você digita; exceções como `IndexError` e `TypeError` destacam a linha ao executar ou testar.
- A aba Problemas lista nomes de código não definidos, sugere correções e permite clicar para ir à linha; a aba Terminal tem o botão Run e mostra a execução.
- Todos os exercícios exigem ao menos uma função definida com `def`; métodos de classes também contam. As instruções detalhadas explicam entrada/saída para programas e retorno/assinatura para funções e classes.
- O editor usa indentação inteligente com quatro espaços, fecha e destaca pares de parênteses/aspas e oferece `Ctrl+/` para comentar; `Tab` indenta e `Shift+Tab` recua.
- As regras do enunciado também são verificadas durante o teste.

## Rodar no computador
Abrir o `index.html` com dois cliques não funciona. Na pasta, rode:

    python -m http.server 8000

e abra http://localhost:8000. É preciso internet (Python e editor vêm de CDN).

## Nota
- Nota = testes aprovados ÷ total × 10. Vale a melhor.
- Regra do enunciado não cumprida limita a nota a 7.
- O progresso fica no navegador. Use "Exportar progresso" para backup.

## Adicionar exercícios
Acrescente um item em `exercicios.js` seguindo o formato dos existentes.
