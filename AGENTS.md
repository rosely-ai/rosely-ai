# Rosely AI Project Guide

## Project Overview

Rosely AI is a premium single-page marketing site for an AI social media platform centered on AI companions, virtual influencers, generative media, creator communities, and Telegram chat. It is built as a responsive TanStack Start application and deployed on Netlify.

## Technology

- TanStack Start and TanStack Router
- React 19 and TypeScript
- Vite 7 with the Netlify TanStack Start plugin
- Tailwind CSS 4 import plus a custom global CSS design system
- Lucide React icons

## Key Directories

- `src/routes/__root.tsx` — document shell, global metadata, social metadata, and font resources.
- `src/routes/index.tsx` — complete homepage structure, content, navigation, mobile menu, and reusable section helpers.
- `src/routes/faq.tsx` — lightweight standalone FAQ route retained for direct visits.
- `src/styles.css` — all design tokens, responsive layouts, animations, interactions, and accessibility states.
- `public/images/` — supplied Rosely AI branded artwork used by the hero and feature sections.
- `netlify.toml` — Netlify build and deployment configuration.

## Architecture

The homepage is intentionally implemented as one route because navigation uses semantic section anchors and the requested experience is a conversion-focused marketing journey. Content arrays in `src/routes/index.tsx` drive repeated navigation, companion, and FAQ elements. Small local helper components are kept in the route file because they are homepage-specific.

## Design Conventions

- Use CSS custom properties from `:root` for color, typography, surfaces, and accents.
- Preserve the noir editorial sci-fi direction: tinted off-black, restrained pink/violet/blue accents, subtle glass layers, and asymmetric layouts.
- Use `Syne` for display type, `Manrope` for body copy, and `DM Mono` for technical labels.
- Animate only `transform` and `opacity`; always respect `prefers-reduced-motion`.
- Keep focus states visible and maintain semantic headings, links, buttons, details, and navigation landmarks.
- Supply explicit image dimensions and lazy-load non-hero imagery.

## Coding Conventions

- Components and helpers use PascalCase.
- Route filenames follow TanStack file-based routing conventions.
- Use typed props and type-only imports where appropriate.
- Prefer data-driven repeated UI over duplicated markup.
- Keep additions focused on the marketing experience; no persistence or server functions are currently required.

## Local Development

- Install dependencies with `npm install`.
- Start locally with `npm run dev`.
- Create a production bundle with `npm run build`.

Do not commit generated build output or local Netlify state.
