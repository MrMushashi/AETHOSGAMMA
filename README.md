# AETHOS

**Live life, gamified.**

AETHOS is a personal life operating system for organising work, building habits, pursuing goals, reflecting on progress, and using AI to turn intent into action.

This repository is undergoing a gradual renovation. The guiding principle is to improve the foundation without throwing away working product functionality.

## Current stack

- React 19 + TypeScript
- Vite 6
- Tailwind CSS 4
- Firebase (Authentication / Firestore)
- Express 4 server
- esbuild for the server bundle
- Motion, Recharts, Tiptap and Lucide

## Getting started

### Requirements

- Node.js 20 or newer
- npm

### Install

```bash
npm ci
```

### Configure environment

Copy `.env.example` to `.env` and fill in the values required by your local Firebase and server setup.

**Security:** Never commit `.env` files or real API credentials. Keep provider secrets on the server. Values prefixed with `VITE_` are exposed to the browser bundle and must never contain private credentials.

### Run locally

```bash
npm run dev
```

This starts the Express development server and Vite.

### Validate

```bash
npm run lint
npm run build
```

The build creates the Vite client output and bundles the Express server to `dist/server.cjs`.

## Repository map

The current codebase is being reorganised incrementally. This is the existing layout, not a claim that every module has already reached its target architecture.

```text
.
├── .github/workflows/   # CI validation
├── datasets/            # AI/product datasets
├── public/              # Static assets
├── src/
│   ├── App.tsx          # Current application composition (legacy monolith)
│   ├── components/      # Existing feature and UI components
│   ├── lib/             # Firebase and shared utilities
│   ├── services/        # AI and domain services
│   ├── index.css        # Global styles
│   └── types.ts         # Shared types
├── server.ts            # Express API
├── firestore.rules      # Firestore access rules
└── package.json
```

## Renovation principles

1. Preserve working features and existing user data.
2. Make changes in small, reviewable increments.
3. Keep UI, domain logic, data access and AI orchestration separated.
4. Validate authentication, ownership and input at trusted boundaries.
5. Add tests around critical user journeys before large refactors.
6. Never expose private API keys in client-side code.
7. Prefer accessible, responsive and consistent interactions over decorative complexity.

## Target architecture

The target is feature-oriented, introduced gradually as modules are extracted from the legacy application:

```text
src/
├── app/                 # App shell, routing and providers
├── components/
│   ├── ui/              # Reusable primitives
│   ├── layout/          # Navigation and page structure
│   └── feedback/        # Loading, errors and empty states
├── features/
│   ├── dashboard/
│   ├── tasks/
│   ├── habits/
│   ├── journal/
│   ├── goals/
│   ├── analytics/
│   ├── coach/
│   └── settings/
├── services/            # Firebase, AI and integrations
├── hooks/
├── lib/
├── types/
└── styles/
```

Do not create empty placeholder folders merely to make the tree look complete. Each module should be introduced alongside a real extraction or feature change.

## AI action safety model

AI-assisted actions must use explicit, typed application tools. Model output is untrusted input: validate arguments, authenticate the user, enforce document ownership in the data layer, and return structured results. Ask for confirmation before destructive or externally consequential actions. The model must not receive arbitrary database credentials or execute generated database code.

## Renovation work

Renovation changes are committed directly to `main`; the project workflow does not use feature branches.

Work is being delivered in stages:
- Foundation and CI reliability
- Security and data ownership
- Architecture extraction
- Navigation and design system
- Feature integration and AI actions
- Regression, accessibility and performance testing

See the commit history and pull requests for the exact scope of each change.
