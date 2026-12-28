# Migrating to Vite-Plus, Oxlint, Oxfmt & Drizzle

A reusable rule for standardizing project tooling by replacing legacy build, lint, format, and ORM stacks with faster, unified alternatives.

> **How to Apply This Rule (Required)**
>
> - **Check only what is actually used:** Do not install or add a replacement for a tool the project does not use (e.g., skip Drizzle if there is no database/Prisma).
> - **One tool per concern:** After migrating, remove the old packages, config files, and scripts completely so duplicate linters, formatters, or ORMs never conflict.
> - **Preserve behavior:** Keep existing rules, formatting preferences, build plugins, and database schema/data intact across the migration.
> - **Verify before finishing:** Run lint, format check, unit tests, typecheck/build, and (if applicable) DB schema diff/generate.

---

## Target Mapping

| Legacy Tool                                                     | Replacement                                                      | Notes                                                                                                                                                  |
| :-------------------------------------------------------------- | :--------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Vite** (`vite`, `vitest`)                                     | **Vite-Plus** (`vite-plus`, `@voidzero-dev/vite-plus-core`)      | Unified `vp` CLI (`vp dev`, `vp build`, `vp preview`, `vp test`, `vp check`). Alias/override `vite` to `npm:@voidzero-dev/vite-plus-core@<version>`.   |
| **ESLint** (`eslint`, `@eslint/*`, `eslint-plugin-*`)           | **Oxlint** (built into Vite-Plus via `lint` in `vite.config.ts`) | Enable matching plugins (`typescript`, `unicorn`, `oxc`, `vue`, `vitest`, etc.) with type-aware checking.                                              |
| **Prettier** (`prettier`, `.prettierrc*`, `.prettierignore`)    | **Oxfmt** (built into Vite-Plus via `fmt` in `vite.config.ts`)   | Port options (`semi`, `singleQuote`, etc.) and replace format scripts with `vp fmt`.                                                                   |
| **Prisma** (`prisma`, `@prisma/client`, `prisma/schema.prisma`) | **Drizzle** (`drizzle-orm`, `drizzle-kit`)                       | Convert Prisma schema to TypeScript `drizzle-orm` schema, keep existing DB tables/columns identical, and replace `prisma` commands with `drizzle-kit`. |

---

## Step-by-Step Migration Checklist

### 1. Vite → Vite-Plus

- Install `vite-plus` and alias `vite` (in both `devDependencies` and `overrides`) to `npm:@voidzero-dev/vite-plus-core@<matching-version>`.
- Update `vite.config.ts` imports to `vite-plus` (`defineConfig`, `lazyPlugins`).
- Update `package.json` scripts:
  - `dev`: `vp dev`
  - `build`: `vp build`
  - `preview`: `vp preview`
  - `test:unit`: `vp test`
- Update test imports from `vitest` to `vite-plus/test`.

### 2. ESLint → Oxlint

- Move lint configuration into `lint` inside `vite.config.ts`.
- Update `lint` script to `vp lint . --fix` (and pre-commit hooks to `vp staged` / `vp check --fix`).
- Remove `eslint`, ESLint plugins, `.eslintrc*`, `eslint.config.*`, and `.eslintignore`.

### 3. Prettier → Oxfmt

- Move formatting preferences (`semi`, `singleQuote`, etc.) into `fmt` inside `vite.config.ts`.
- Update `format` script to `vp fmt src/`.
- Remove `prettier`, `.prettierrc*`, and `.prettierignore`.

### 4. Prisma → Drizzle _(only when Prisma is present)_

- Install `drizzle-orm`, the matching DB driver, and `drizzle-kit` (dev).
- Add `drizzle.config.ts` pointing to the existing `DATABASE_URL` env var.
- Translate `prisma/schema.prisma` models, relations, indexes, and defaults into typed Drizzle schema files (`src/db/schema.ts` or `server/db/schema.ts`).
- Replace `@prisma/client` queries with `drizzle-orm` queries.
- Remove `prisma`, `@prisma/client`, `prisma/` schema/config once verified.

---

## Verification Checklist

- [ ] No legacy `eslint`, `prettier`, or `prisma` packages/configs remain (for each migrated tool).
- [ ] `package.json` scripts use `vp` (`dev`, `build`, `preview`, `lint`, `format`, `test:unit`).
- [ ] `bun run lint`, `bun run format`, `bun run test:unit`, and `bun run build` all pass with 0 errors.
- [ ] If Drizzle replaced Prisma: generated schema matches the existing database tables and queries pass end-to-end.