# Treino de Python

Site de exercícios com correção automática e nota de 0 a 10. O Python roda no navegador (Pyodide).

## Publicar no GitHub Pages
1. Crie um repositório público (ex.: `estudo-python`).
2. Envie **o conteúdo desta pasta** para a raiz da branch `main`.
3. Em Settings → Pages: Source = "Deploy from a branch", Branch = `main` / `(root)`.
4. Aguarde alguns minutos e abra `https://SEU-USUARIO.github.io/estudo-python/`.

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
