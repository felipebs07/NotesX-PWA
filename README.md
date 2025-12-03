# NotesX

O NotesX é um app de notas moderno, rápido e pensado para funcionar 100% offline usando tecnologias de PWA. A ideia é simples: um bloquinho digital elegante, intuitivo e que não depende de servidor. Você abre, escreve, salva e pronto — tudo direto no navegador.

## Principais recursos

- PWA completo (instalável, offline, cache otimizado)
- Criar, editar e organizar notas
- Armazenamento local persistente
- Interface rápida, clean e responsiva
- Boot ultra rápido via Vite + React

## Tecnologias & Packages

### Core

- React 19
- React Router DOM 7 (navegação)
- Zustand (estado global minimalista)
- Zod (validação de dados)

### PWA

- Workbox-build / workbox-window (service worker, cache, estratégia offline)

### UI

- TailwindCSS 4
- Tailwind Typography
- Lucide-react (ícones)

### Dev & Build

- Vite 7 (bundler ultra rápido)
- TypeScript
- ESLint + Typescript ESLint
- React Compiler (babel-plugin-react-compiler)

## Scripts

- `npm run dev` — inicia o ambiente de desenvolvimento
- `npm run build` — gera build de produção
- `npm run preview` — serve a build para testes
- `npm run lint` — roda o ESLint