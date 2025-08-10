# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a SvelteKit internationalization (i18n) demo application using the @shelchin/svelte-i18n library. It's built with:

- SvelteKit (Svelte 5)
- TypeScript
- Tailwind CSS (v4)
- Vite as the build tool
- Node adapter for deployment

## Essential Commands

### Development

- `npm run dev` - Start development server
- `npm run build` - Build production bundle
- `npm run preview` - Preview production build

### Code Quality

- `npm run lint` - Run Prettier check and ESLint
- `npm run format` - Auto-format code with Prettier
- `npm run check` - Run svelte-check for TypeScript errors
- `npm run check:watch` - Watch mode for svelte-check

### Testing

- `npm run test:unit` - Run Vitest unit tests (includes browser and server tests)
- `npm run test:e2e` - Run Playwright end-to-end tests
- `npm run test` - Run all tests (unit + e2e)

### i18n CLI Tools

- `npm run cli:extract` - Extract translatable strings from source
- `npm run cli:validate` - Validate translation files
- `npm run cli:generate-types` - Generate TypeScript types for translation keys

## Architecture

### i18n System

The app implements a typed internationalization system:

- Translation files: `src/translations/app/*.json` (en.json, zh.json)
- Configuration: `src/translations/i18n.ts` - Central i18n setup with typed helpers
- Type generation: `src/types/app-i18n-generated.ts` - Auto-generated translation key types
- Server-side locale detection: `src/routes/+layout.server.ts` handles cookie-based locale persistence
- Client-side initialization: Handled in `src/routes/+layout.svelte`

### Testing Strategy

The project uses a dual testing approach configured in `vite.config.ts`:

1. **Client tests**: Browser-based tests for Svelte components (`.svelte.spec.ts` files) using Playwright provider
2. **Server tests**: Node-based tests for server logic (`.spec.ts` files excluding Svelte specs)

E2E tests are in the `e2e/` directory and use Playwright with a built production server.

### Build Configuration

- Vite plugins: Tailwind CSS, SvelteKit, devtools-json
- Node adapter for server deployment
- TypeScript with strict checking via svelte-check
