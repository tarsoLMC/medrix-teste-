# Medrix — Cinematic Glass V3 / Vidro Lilás

Fonte completa do Next.js original, com segunda seção integrada após Hero e antes de StatsBar. Leia MEDRIX_STATUS.md para o ponto atual, commits, publicação e validações.

## Executar

Requisitos: Node.js 22 e npm. O lockfile contém as versões usadas na validação.

```sh
npm ci
npm run dev
```

## Build e visualização da versão estática

```sh
npm run build
python3 -m http.server 8000 --directory out
```

O projeto original usa output: export. Não usar next start para servir o diretório out. Não há API ou variável secreta necessária para esta seção. Imagens e vídeos estão em public, sem Base64 no componente.

## Arquivos da integração

- components/sections/CinematicGlass.tsx
- components/sections/CinematicGlass.module.css
- public/testimonials: dois vídeos reais H.264/AAC e posters WebP.
- public/cinematic: elementos aprovados e cinco takes de produções reais.
- app/page.tsx: import dinâmico e inserção da seção.
- components/ui/glsl-hills.tsx: proteção para ausência de WebGL2, sem alterar o efeito nos dispositivos compatíveis.

## Preservação e retorno

Original: https://medrix-original-previa.vercel.app/

Repositório: https://github.com/tarsoLMC/medrix-teste-

Backup integral verificado: branch backup/vercel-stable-20261201, commit dd379bd53d5c3fd2ac3d5ee0c7a9ac7218b83d7d.

Desenvolvimento: branch feature/cinematic-glass-v3. A branch main e o backup antigo backup/github-original foram preservados. Para voltar, criar uma nova branch a partir do backup e publicar uma nova prévia; não apagar o histórico.

O manifesto docs/vercel-stable-manifest.json registra os SHA-1 dos 97 arquivos da implantação original. Antes da edição, todos os 97 corresponderam byte a byte. Após integração, 95 permanecem iguais; as duas mudanças são app/page.tsx e o fallback glsl-hills.tsx.

## Limites da validação

Build e TypeScript aprovados. Reprodução dos dois vídeos, pausa do primeiro ao iniciar o segundo e layout sem rolagem horizontal validados em Chromium, com iframe nas larguras 390, 412, 768, 1440 e 2560 px. Não houve teste em aparelhos físicos ou Safari iOS. Recursos de movimento reduzido estão limitados à nova seção; os efeitos das demais seções foram preservados.

Os vídeos extraídos do HTML têm resolução de 360 × 640, já em H.264/AAC, e não foram recomprimidos. O ZIP contém a fonte e os materiais; dependências de npm e arquivos gerados de build não são incluídos.
