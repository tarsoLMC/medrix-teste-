# Medrix — copia de teste
Origem: QuintinoPro/medrix-site, commit 077cfecd5f84644d079745a69e0cfc26efc2c672.
URL prevista: https://tarsolmc.github.io/medrix-teste-/

- Em Settings > Pages > Build and deployment, selecione GitHub Actions.
- Em GitHub Free, Pages exige repositorio publico. Verifique o direito de publicar o material antes de alterar a visibilidade. Uma pagina publicada pode ser acessivel a terceiros.
- Execute Actions > Deploy to GitHub Pages > Run workflow, branch main.
- Node 20 e npm ci; build: npm run build (Webpack); saida: out.
- Para usar dominio personalizado, configure DNS e Pages separadamente, e ajuste MEDRIX_BASE_PATH para string vazia no ambiente de build.
- O dominio oficial e os arquivos CNAME originais nao sao usados no deploy de teste.
- A pagina de teste possui noindex; isso nao e controle de acesso.
- O formulario de WhatsApp e os contatos ainda apontam para os destinatarios originais; nao envie contatos reais durante o teste.
