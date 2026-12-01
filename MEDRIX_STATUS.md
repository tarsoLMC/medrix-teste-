# Medrix — continuidade

Atualizado em 01/12/2026.

## Objetivo
Integrar Cinematic Glass V3 — Vidro Lilás imediatamente após Hero e antes de StatsBar, em uma prévia independente na Vercel. Preservar todas as demais seções.

## Versão estável e integridade
- Original: https://medrix-original-previa.vercel.app/
- Projeto Vercel: medrix-original / prj_1XRdyw1zENuuGQJcGlbcmuYdY0SR.
- Implantação: dpl_9YSrXbLWNoriMrV7NkcLFtwHEBmZ.
- Manifesto da API: 97 arquivos, sem truncamento na listagem.
- 75 arquivos do GitHub já correspondiam; 22 foram recuperados do ZIP original e conferidos com os SHA-1 da implantação.
- Resultado: 97/97 arquivos idênticos byte a byte. Manifesto completo: docs/vercel-stable-manifest.json. Prefixo src/ da implantação removido na raiz do projeto, sem alterar os bytes dos arquivos.
- Backup existente backup/github-original preservado; cópia verificada em backup/vercel-stable-20261201.
- Nenhuma implantação anterior foi removida; nenhum domínio original será reatribuído.

## Decisões aprovadas
- Next.js original, componente isolado, rolagem contínua.
- Fundo escuro, luz lilás, equipamentos e elementos ópticos, vidro, rabiscos, parallax leve e película horizontal com cinco takes reais.
- Depoimento 01: cliente Medrix (23 s), vídeo à esquerda; depoimento 02: Rosana / Zaín (50 s), vídeo à direita.
- Textos: Marcas feitas para marcar; Mais que imagens. Presença; Intenção em cada frame; O padrão Medrix. Estratégia. Qualidade. Impacto.
- Sem métricas ou falas inventadas; reprodução por interação, preload none, MP4 H.264/AAC e reduced motion.

## Concluído
- Implantação e endereço estável identificados.
- Fonte original recuperada e integridade verificada.
- Medrix_Previas_Secao_2.html recuperado; dois vídeos e posters extraídos sem alterar os bytes.
- ZIP Medrix_Vidro_Lilas.zip recuperado como referência de materiais e do componente anterior.

## Próximas etapas
1. Salvar este backup integral no GitHub.
2. Retornar a feature/cinematic-glass-v3 e integrar o componente e os dois relatos na ordem aprovada.
3. Acrescentar película de cinco takes reais e efeitos leves; preservar Hero e todas as seções existentes.
4. Build, validação responsiva e reprodução; corrigir problemas encontrados.
5. Commit e prévia Vercel sem alterar produção ou o alias estável.
6. Verificar publicação, registrar URLs/commits/testes e entregar ZIP completo.

## Erros encontrados
- A API de conteúdo Vercel trunca campos Base64 longos. Não usar esses dados parciais. A recuperação foi concluída com o ZIP existente, validado integralmente contra os hashes da implantação.

## Arquivos modificados e commits
- Nesta etapa: recuperação dos 22 arquivos divergentes e inclusão deste status e do manifesto de integridade.
- Commit do backup verificado: dd379bd53d5c3fd2ac3d5ee0c7a9ac7218b83d7d.
- Branch de desenvolvimento: feature/cinematic-glass-v3.

## Próxima ação necessária
Backup confirmado no GitHub. Seção integrada após Hero. Executar build e validar layout, reprodução e prévia Vercel.

## Implementação em andamento
- components/sections/CinematicGlass.tsx e .module.css, public/testimonials e public/cinematic.
- app/page.tsx: apenas import dinâmico e inserção após Hero.
- Dois MP4 H.264/AAC extraídos do HTML: 23,333 s (705.479 bytes) e 50,133 s (2.624.315 bytes); bytes dos vídeos preservados.
- Cinco takes derivados dos posters reais de public/works; materiais de vidro e lente reaproveitados do ZIP aprovado.
- Build da versão original recuperada passou antes da integração.

## Testes locais em 01/12/2026
- Build Next.js 16.2.3 com Turbopack e TypeScript: aprovado.
- Dois vídeos iniciaram após clique, com áudio H.264/AAC; durações verificadas em ffprobe e navegador: 23,333197 s e 50,133333 s.
- Ao iniciar Rosana, o primeiro vídeo ficou pausado. Videos usam preload none e playsinline; controles nativos aparecem na reprodução.
- Layout via iframe Chromium nas larguras externas 390, 412, 768, 1440 e 2560 px. Larguras úteis medidas: 384, 406, 762, 1434 e 2554 px; scrollWidth igual ao clientWidth em todos os casos.
- Desktop: primeiro vídeo à esquerda e segundo à direita. Mobile: conteúdo e vídeo em coluna, proporção 9:16 natural.
- Falha preexistente: GLSLHills inicializava Three.js sem confirmar suporte WebGL2, interrompendo a hidratação no navegador sem GPU. Adicionado teste de contexto e fundo radial estático só quando WebGL2 não está disponível. Efeito original preservado com GPU.
- Após correção: nenhuma falha de aplicação no console do teste responsivo; mensagens da extensão do navegador excluídas por não pertencerem ao site.
- Refino final: título de abertura ajustado para evitar quebras excessivas; âncora com margem para o menu fixo.
- Não houve teste em aparelhos físicos nem em Safari iOS. Validação em Chromium com larguras correspondentes; codecs e playsinline preparados para iOS/Android.
