# Nuxt Official Testing Setup & CI Guideline

A reusable rule for configuring fast, reliable unit and Nuxt runtime tests using the official Nuxt testing stack (`@nuxt/test-utils`, `vitest`, `@vue/test-utils`, `happy-dom`) and running them automatically in CI.

> **How to Apply This Rule (Required)**
>
> - **Use the official Nuxt testing modules:** `@nuxt/test-utils`, `vitest`, `@vue/test-utils`, and `happy-dom`.
> - **Split tests into two Vitest projects** (`unit` for pure Node logic, `nuxt` for runtime/component tests via `defineVitestProject`).
> - **Make test scripts non-interactive by default:** use `vitest run` for `test`, `test:unit`, `test:nuxt`, and `test:coverage`; keep `test:watch` for interactive development.
> - **Run tests in CI and fail on error** — never leave the test step commented out or swallowed with `|| true`.

---

## 1. Vitest Project Structure

Configure `vitest.config.ts` with two isolated projects:

| Project    | Include Pattern          | Environment          | Best For                                                                     |
| :--------- | :----------------------- | :------------------- | :--------------------------------------------------------------------------- |
| **`unit`** | `test/unit/**/*.test.ts` | `node`               | Pure utilities, Zod schemas, server helpers, parsers                         |
| **`nuxt`** | `test/nuxt/**/*.test.ts` | `nuxt` (`happy-dom`) | Vue components (`mountSuspended`), composables, plugins, runtime integration |

```ts
import { defineConfig } from 'vitest/config'
import { defineVitestProject } from '@nuxt/test-utils/config'

export default defineConfig({
  test: {
    projects: [
      {
        test: {
          name: 'unit',
          include: ['test/unit/**/*.test.ts'],
          environment: 'node',
        },
      },
      await defineVitestProject({
        test: {
          name: 'nuxt',
          include: ['test/nuxt/**/*.test.ts'],
          environment: 'nuxt',
          environmentOptions: {
            nuxt: {
              domEnvironment: 'happy-dom',
            },
          },
        },
      }),
    ],
  },
})
```

---

## 2. Package Scripts

```json
{
  "scripts": {
    "test": "vitest run",
    "test:watch": "vitest",
    "test:coverage": "vitest run --coverage",
    "test:unit": "vitest run --project unit",
    "test:nuxt": "vitest run --project nuxt"
  }
}
```

---

## 3. CI Workflow Integration

In `.github/workflows/integrate.yml`, always execute `bun run test` directly so failures block the workflow:

```yaml
- name: Test Code
  run: bun run test
```

---

## 4. Verification Checklist

- [ ] `vitest.config.ts` defines both `unit` and `nuxt` projects.
- [ ] `test/unit/` covers shared utilities, validation schemas, and server helpers.
- [ ] `test/nuxt/` uses `mountSuspended` from `@nuxt/test-utils/runtime` for component/runtime tests.
- [ ] `bun run test`, `bun run test:unit`, and `bun run test:nuxt` exit `0` non-interactively.
- [ ] CI workflow runs `bun run test` without `|| true` or commenting it out.