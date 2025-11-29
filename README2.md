# Makerkit LMS Web

Modern, production-ready web frontend for a Learning Management System (LMS) built on top of the **Makerkit Next.js SaaS Starter Kit**. This app provides the authenticated dashboard, course experience, and account management for students, teachers, and admins, fully integrated with Supabase and the LMS PostgreSQL schema.

> This is the **web** app of a larger monorepo. Backend services, shared packages and database schema live in sibling workspaces (e.g. `apps/api`, `packages/database`, etc.).

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Configuration](#environment-configuration)
  - [Running the App](#running-the-app)
- [Core Concepts](#core-concepts)
  - [Authentication & Sessions](#authentication--sessions)
  - [CSRF Protection & Middleware](#csrf-protection--middleware)
  - [Monitoring & Instrumentation](#monitoring--instrumentation)
- [Available Scripts](#available-scripts)
- [Project Structure](#project-structure)
- [Usage Examples](#usage-examples)
- [Contributing](#contributing)
- [Support & Documentation](#support--documentation)
- [Maintainers](#maintainers)

---

## Features

- 🔐 **Authentication & MFA**
  - Supabase-authenticated sessions
  - Middleware-based route protection for `/home/*` and other private routes
  - Optional multi-factor authentication (MFA) checks

- 🛡️ **Security by Default**
  - Edge CSRF protection for mutating requests
  - Request correlation IDs for better logging and tracing
  - Access control integrated with Makerkit auth and accounts packages

- ⚙️ **Production-Grade Next.js App**
  - Next.js (App Router) with TypeScript
  - Configurable `middleware.ts` with URL pattern routing
  - Shared configs via `@kit/tsconfig`, `@kit/eslint-config`, `@kit/prettier-config`

- 🌐 **Supabase Integration**
  - Supabase client available both in middleware and application code
  - Local Supabase tooling scripts for development and testing

- 🧩 **Composable UI & Data Layer**
  - Makerkit UI, data loader and Supabase helpers
  - React Query-based data fetching and caching

---

## Tech Stack

- **Framework**: Next.js (React, App Router)
- **Language**: TypeScript (`"type": "module"`)
- **Auth & Data**: Supabase (`@supabase/supabase-js`, `@kit/supabase`)
- **Forms & Validation**: `react-hook-form`, `zod`, `@hookform/resolvers`
- **State & Data Fetching**: `@tanstack/react-query`
- **UI**: `@kit/ui`, `@radix-ui/react-icons`, `lucide-react`, `tailwind-merge`
- **Charts**: `recharts`
- **Styling**: Tailwind CSS (`tailwindcss`, `tailwindcss-animate`)
- **Tooling**: ESLint, Prettier, TypeScript, `dotenv-cli`

---

## Getting Started

### Prerequisites

- [translate:Node.js] 18+ (recommended 20+)
- `pnpm` package manager
- A running Supabase project (local or cloud) with credentials
- If using the full monorepo: root-level `pnpm` workspace and Turborepo

### Installation

From the repo root (monorepo recommended):

```bash
pnpm install
```

If you are working inside this app folder only:

```bash
cd apps/web   # or the folder where this package lives
pnpm install
```

### Environment Configuration

This app uses `dotenv-cli` and the helper scripts `with-env` / `with-env:test` defined in `package.json`.

1. Create a local environment file:

```bash
cp .env.local.example .env.local   # if the example exists
# or manually create .env.local
```

2. Set at least the following variables (names may vary depending on the monorepo setup):

```bash
SUPABASE_URL="https://your-project.supabase.co"
SUPABASE_ANON_KEY="public-anon-key"
SUPABASE_SERVICE_ROLE_KEY="service-role-key" # if needed

NEXT_PUBLIC_SUPABASE_URL="$SUPABASE_URL"
NEXT_PUBLIC_SUPABASE_ANON_KEY="$SUPABASE_ANON_KEY"

NODE_ENV="development"
```

If you use local Supabase via the CLI:

```bash
pnpm supabase:start      # starts local Supabase
pnpm supabase:status     # checks status
pnpm supabase:reset      # resets DB (dangerous)
```

### Running the App

Development mode:

```bash
pnpm dev
```

This expands to:

```bash
pnpm with-env next dev --turbo | pino-pretty -c
```

- Loads `.env.local` via `dotenv-cli`
- Runs `next dev` with Turbopack
- Pipes logs through `pino-pretty` for human-readable output

Production build:

```bash
# Build
pnpm build

# Start
pnpm start
```

Test build / runtime:

```bash
pnpm build:test
pnpm start:test
```

---

## Core Concepts

### Authentication & Sessions

Authentication is handled via **Supabase** and shared `@kit` packages.

- `middleware.ts` uses `createMiddlewareClient` from `@kit/supabase/middleware-client` to
  access `supabase.auth.getClaims()` for each request.
- Routes under `/home/*` are protected:
  - If no user claims are present, the middleware redirects to the sign-in route
    defined in `paths.config.ts` (e.g. `pathsConfig.auth.signIn`).
  - Authenticated users may be required to verify MFA before accessing certain routes.

Example (conceptual):

```ts
const { data } = await getUser(req, res);

if (!data?.claims) {
  // redirect anonymous users to sign-in page
}
```

### CSRF Protection & Middleware

`middleware.ts` wires **edge CSRF protection** using `@edge-csrf/nextjs`:

- All mutating requests (e.g. POST, PUT, DELETE) go through `withCsrfMiddleware`.
- Server Actions are automatically handled by Next.js and therefore excluded from
  redundant CSRF checks.
- On invalid CSRF tokens, a `401` JSON response is returned (`"Invalid CSRF token"`).

Conceptual flow:

```ts
const csrfProtect = createCsrfProtect({
  cookie: {
    secure: appConfig.production,
    name: CSRF_SECRET_COOKIE,
  },
  ignoreMethods: isServerAction(request)
    ? ['POST']
    : ['GET', 'HEAD', 'OPTIONS'],
});

await csrfProtect(request, response);
```

### Monitoring & Instrumentation

The `instrumentation.ts` file registers global monitoring hooks for the app:

```ts
import { type Instrumentation } from 'next';

export const onRequestError: Instrumentation.onRequestError = (err) => {
  console.error('Server Side Error:', err);
  // extend here to send errors to Sentry, Datadog, etc.
};
```

You can extend this to forward errors to your preferred monitoring provider.

---

## Available Scripts

All scripts are defined in this app's `package.json`.

```jsonc
{
  "scripts": {
    "analyze": "ANALYZE=true pnpm run build",
    "build": "pnpm with-env next build",
    "build:test": "NODE_ENV=test pnpm with-env:test next build",
    "clean": "git clean -xdf .next .turbo node_modules",
    "dev": "pnpm with-env next dev --turbo | pino-pretty -c",
    "lint": "eslint .",
    "format": "prettier --check \"**/*.{js,cjs,mjs,ts,tsx,md,json}\"",
    "start": "pnpm with-env next start",
    "start:test": "NODE_ENV=test pnpm with-env:test next start",
    "typecheck": "tsc --noEmit",
    "with-env": "dotenv -e ./.env.local --",
    "with-env:test": "dotenv -e ./.env.test --",
    "supabase": "supabase",
    "supabase:start": "supabase status || supabase start",
    "supabase:stop": "supabase stop",
    "supabase:reset": "supabase db reset",
    "supabase:status": "supabase status",
    "supabase:test": "supabase db test",
    "supabase:db:lint": "supabase db lint",
    "supabase:deploy": "supabase link --project-ref $SUPABASE_PROJECT_REF && supabase db push",
    "supabase:typegen": "pnpm run supabase:typegen:packages && pnpm run supabase:typegen:app",
    "supabase:typegen:packages": "supabase gen types typescript --local > ../../packages/supabase/src/database.types.ts",
    "supabase:typegen:app": "supabase gen types typescript --local > ./lib/database.types.ts",
    "supabase:db:dump:local": "supabase db dump --local --data-only"
  }
}
```

Common usage:

```bash
pnpm dev           # run dev server
pnpm lint          # run ESLint
pnpm format        # check formatting
pnpm typecheck     # TypeScript type checking
pnpm build         # production build
pnpm start         # start production server

# Supabase helpers
pnpm supabase:start
pnpm supabase:db:lint
pnpm supabase:deploy
```

---

## Project Structure

> High-level overview; actual structure may vary depending on the monorepo layout.

```text
apps/web/
├── app/                 # Next.js App Router entrypoints
├── components/          # UI components (hooks into @kit/ui, etc.)
├── config/              # app.config, paths.config, etc.
├── lib/                 # helpers, Supabase client, utilities
├── middleware.ts        # auth, MFA, CSRF, routing
├── instrumentation.ts   # Next.js instrumentation hooks
├── package.json         # scripts and dependencies for this app
├── tsconfig.json        # TypeScript configuration
└── README.md            # this file
```

TypeScript path aliases (`tsconfig.json`):

```jsonc
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "~/*": ["./app/*"],
      "~/config/*": ["./config/*"],
      "~/components/*": ["./components/*"],
      "~/lib/*": ["./lib/*"]
    }
  }
}
```

This allows clean imports like:

```ts
import appConfig from '~/config/app.config';
import { SomeComponent } from '~/components/some-component';
import { createClient } from '~/lib/supabase-client';
```

---

## Usage Examples

### Protecting a Page with Auth (Conceptual)

Inside a server component or route, you can rely on the middleware having
already redirected anonymous users away from protected routes.

Example: a dashboard page under `/home` might assume an authenticated user:

```tsx
// app/home/page.tsx

export default async function HomePage() {
  // fetch user data via Supabase or internal API
  // middleware already ensured that the user is authenticated

  return (
    <main>
      <h1>Welcome back</h1>
      {/* render user-specific content */}
    </main>
  );
}
```

### Handling CSRF in Client-Side Requests

When making client-side POST requests, ensure that:

- You include any CSRF token header/cookie required by your setup
- You use the routes covered by the middleware so validation is applied

Example (simplified):

```ts
async function submitForm(data: unknown) {
  const res = await fetch('/api/some-endpoint', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      // include CSRF header if your implementation requires it
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    // handle 401 from CSRF or other errors
  }
}
```

---

## Contributing

Contributions are welcome! To keep this README focused, detailed guidelines
live in the dedicated docs.

- Coding standards, branching model, and PR process: see `REPOGUIDELINES.md`
- AI / Copilot agent instructions: see `copilot-instructions.md`
- Agent-specific context for the entire monorepo: see `AGENTS.md`

Basic flow:

1. Fork and clone the repository
2. Create a feature branch: `git checkout -b feat/my-feature`
3. Install dependencies and run `pnpm dev`
4. Add or update tests if needed
5. Run `pnpm lint`, `pnpm format`, and `pnpm typecheck`
6. Open a Pull Request

---

## Support & Documentation

- High-level agent and architecture docs: `AGENTS.md`
- Database schema and LMS domain docs: see the SQL and Markdown files under the root docs (e.g. `INSTALLATION_GUIDE.md`, `best_practices.md`, `sql_examples.md`)
- Repo conventions and workflows: `REPOGUIDELINES.md`
- Tool-specific instructions (Copilot/agents): `copilot-instructions.md`

If you are using this inside your own monorepo, consider adding:

- `docs/` with additional feature guides
- `docs/CONTRIBUTING.md` for extended contribution guidelines

---

## Maintainers

This project is maintained by the LMS/Makerkit team.

If you are integrating this into your own organization, update this section with:

- Primary maintainer name / handle
- Preferred contact method (GitHub issues, email, internal chat, etc.)
- Any SLAs or expectations for issue/PR response times.
