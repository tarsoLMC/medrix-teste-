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
- Commit do backup: consultar o histórico da branch backup/vercel-stable-20261201; registrar no próximo checkpoint.
- Branch de desenvolvimento: feature/cinematic-glass-v3.

## Próxima ação necessária
Confirmar o push do backup verificado, integrar a seção e executar o build.
