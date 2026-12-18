# Tarefinhas

App de tarefas diárias, fofo e mobile-first, para a irmã do Eder. Vite + Vue 3 + TypeScript, sem back-end: dados no `localStorage` (chave `tarefinhas:v1`). Publicado no GitHub Pages em `/tarefinhas/` via `.github/workflows/deploy.yml` a cada push na `main`.

## Comandos
- `npm run dev` — abre em `http://localhost:5173/tarefinhas/` (o `base` do Vite é `/tarefinhas/`)
- `npm test` — Vitest da lógica (`src/modulos/tarefas/tarefas.logica.test.ts`)
- `npm run build` — `vue-tsc` + build + service worker (vite-plugin-pwa)

## Estrutura (padrão `padrao-frontend`)
- `src/modulos/tarefas/` — a única tela (`TarefasLista.vue`), subcomponentes em `componentes/`
  - `tarefas.logica.ts` — funções puras (criar, status, excluir/restaurar, filtros, progresso, leitura do storage). Toda regra nova entra aqui, com teste.
  - `tarefas.estado.ts` — estado compartilhado (`useTarefas`) e persistência
- `src/componentes/` — globais: `BotaoNovaTarefa`, `JanelaModal`, `AvisoRodape`, `ChuvaCelebracao`
- `src/compartilhado/` — celebração (partículas), aviso com "desfazer", movimento reduzido
- `src/estilos.css` — variáveis do tema (paleta pastel) e base

## Regras
- Uma classe semântica por elemento (BEM leve), estilos em `<style scoped>`, regions e comentários curtos em português, 4 espaços, TS sem `any`.
- Visual é requisito principal: tons pastel, cantos bem arredondados, fonte Nunito (empacotada via `@fontsource-variable/nunito` para funcionar offline).
- Acessibilidade: contraste AA, `:focus-visible`, `aria-label` nos botões de ícone, `prefers-reduced-motion` (celebração é desligada em `compartilhado/movimento.ts`).
- Ícones do PWA em `public/` são gerados do `favicon.svg` com ImageMagick (`magick -background none -density 300 favicon.svg -resize 512x512 icon-512.png`).
- Lista do dia = tarefas criadas hoje + pendentes/pausadas de dias anteriores; concluídas de dias anteriores somem.
