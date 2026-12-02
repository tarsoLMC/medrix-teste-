# Revisão funcional e de animações — 02/12/2026

## Correções
- Títulos e cards das seções Serviços, Diferenciais, Trabalhos, Clientes e Processo usam entrada progressiva segura: animam uma vez ao entrar na área visível, sem blur. O conteúdo é visível no HTML e não depende de um estado inicial opacity:0 para funcionar. Removidas animações duplicadas nos cabeçalhos e grupos.
- Quem somos mantém contadores e fita estática, com conteúdo legível mesmo antes da observação. Fade sem ocultação permanente.
- CTA conserva a leitura aprovada de sete segundos; observação começa com 12% da seção visível, evitando gatilho tardio em áreas baixas. Encerramento simples continua sem animação.
- Carrossel de serviços, galeria e fundo do Hero pausam ao sair da tela, ocultar a aba ou usar movimento reduzido. Arraste manual da galeria continua disponível.
- Galeria começa fora de atividade: não solicita vídeos antes da entrada; reproduz somente três cards próximos da frente e pausa os demais.
- Fundos WebGL compartilham limite de resolução de 1,25x e orçamento aproximado de 1,4 milhão de pixels. Pausa fora da tela/aba oculta, liberação de buffers/geometria e fallback discreto se GPU indisponível. Controles manuais de About/CTA podem ativar o fundo explicitamente, mesmo com movimento reduzido.
- Partículas de Clientes: 600 para 160; limite de 120 para 30 FPS, sem duplicação por retina e pausa quando ocultas.

## Verificações realizadas
- Build Next.js e TypeScript aprovados; git diff --check aprovado.
- Teste repetível: `node scripts/verify-motion.cjs`. Exercita os efeitos reais transpilados em ambiente controlado: entrada/saída da viewport, aba oculta, movimento reduzido, ativação manual, orçamento de pixels, limpeza de GPU, falha de contexto e entrada segura dos textos.
- 80 referências locais encontradas no HTML exportado, sem arquivos ausentes. Âncoras internas verificadas no navegador, sem destino inexistente.
- Chrome cloud: rolagem do início ao rodapé em 390×680 e 1366×650, sem títulos invisíveis/desfocados ou overflow horizontal. Build final revisado também em 320×740 e 874×402. Processo na horizontal alinhado em 60px com conteúdo dentro da altura útil de 342px.
- Antes da galeria: zero vídeos carregados e rotação pausada. Na galeria: três vídeos reproduzindo. Fora dela: rotação pausada.
- Serviços: atividade inicia ao entrar e pausa ao sair. Elementos de entrada não marcam revelação antes da área visível e permanecem revelados após entrar.
- Menu móvel abre; Escape fecha. Ambos os depoimentos iniciam por interação, atingem readyState4 e pausam ao sair da área visível. Mensagens e números dos links WhatsApp preservados; nenhum envio efetuado.
- Rosana: AAC mono confirmado por ffprobe, preservando a correção para os dois lados. Sem alteração dos arquivos de depoimentos nesta revisão.

## Limites reais
- Não representa teste em iPhone/Samsung físicos ou medição Lighthouse/Core Web Vitals. A redução de custo foi verificada pela lógica de execução e pelos limites definidos, sem atribuir nota ou ganho percentual de desempenho.
- Nesta rodada o Chrome cloud não forneceu renderização WebGL: os canvas de GPU ficaram no tamanho padrão. Aparência sem GPU e funcionamento do conteúdo conferidos; caminhos de renderização/pausa exercitados em testes controlados. Aparência final dos shaders em hardware físico depende de revisão no aparelho.
- Logs locais anteriores continham apenas falhas de metadata da extensão Chrome; conferir também a prévia pública após publicação.
- Nenhuma alteração da versão original preservada nem exclusão de implantações.

## Publicação verificada
- Código f54420d551e64c9e0534238319421b374186a11d; deployment dpl_4bHMyZ1Sh8MeGV8HDi1Uua9cAByh READY.
- Prévia:https://medrix-original-7bjou4pmc-tarso2.vercel.app/
- Chrome público: menu Processo levou à seção; cinco elementos de entrada marcados como revelados, títulos opacity1/filter none, sem overflow horizontal. Logs capturados somente com falha de metadata da extensão Chrome, sem erro da aplicação observado.
