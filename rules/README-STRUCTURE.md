# README Structure Guideline

A reusable guideline for writing clean, scannable, and consistent `README.md` files across projects following this repository structure.

> **How to Apply This Rule (Required)**
>
> - **Adapt sections to the actual repository** — include optional sections (e.g., _Project Customization_, _Programmatic API_, _Code Signing_, _Docker Deployment_) only when applicable.
> - **Preview media:** Embed **only `public/preview/demo.gif`** in the README hero. Do **not** include static Landscape/Portrait screenshot tables in `README.md`.
> - **Logo & preview paths:** Use relative paths (`./public/logo.svg`, `./public/preview/demo.gif`) so media renders both locally in Markdown previews and on GitHub.
> - **Accurate references:** Every script, env key, file path, workflow secret, and badge must match the current repository.

---

## 1. Canonical Section Order

1. **Centered Hero Header**
   - Brand logo (`80×80`, `public/logo.svg`)
   - Project name (`<h1>`) + one-line value proposition (`<strong>`)
   - Status badges row (latest release, CI, CD, license — `style=flat-square`)
   - Tech-stack badges row (framework, runtime, styling, tooling — `style=flat-square`)
2. **Overview & Demo**
   - 1 concise paragraph describing the project, stack, and purpose.
   - Centered animated demo GIF (`public/preview/demo.gif`, `width="800"`).
   - **No static screenshot tables.**
3. **Features (`### Features`)**
   - Scannable bullet list (`**Feature Name**: concise one-line description.`).
4. **Quick Start (`## Quick Start`)**
   - Numbered steps: Scaffold/Clone → Install dependencies → Start development (table of targets/commands).
5. **Project Customization (`## Project Customization`)** _(templates only)_
   - Table mapping `File` → `Target Fields / Keys` → `Purpose`.
6. **Programmatic API (`## Programmatic API`)** _(optional)_
   - Short usage snippet + options/return-value tables for key composables, hooks, or helpers.
7. **Code Signing & Release Setup (`## Code Signing & Release Setup`)** _(optional)_
   - Signing steps (desktop/mobile) and a summary table of CI/CD Secrets & Variables.
8. **Docker Deployment (`## Docker Deployment`)** _(when `Dockerfile` / Compose files exist)_
   - `.env.example` → `.env` setup.
   - Local build & test commands (`docker-compose.yml` + healthcheck verification).
   - Production / Swarm deployment commands (`docker-compose.prod.yml`, exporting `.env` first).
   - Short bullet summary of builder stage, non-root runner, server config, and explicit env mapping.
9. **Local Development & Architecture Notes (`<details>`)**
   - Collapsible block for system requirements, git hooks, and code style/formatting conventions.
10. **License (`## License`)**
    - Link to `LICENSE` + optional contributors badge (`contrib.rocks`).

_(Do **not** include an `NPM Scripts` table duplicating `package.json`.)_

---

## 2. Formatting Conventions

- Use Markdown tables for structured mappings (commands, env vars, secrets, API options, customization points).
- Separate major top-level sections with horizontal rules (`---`).
- Use GitHub alerts (`> [!NOTE]`, `> [!TIP]`, `> [!WARNING]`) sparingly for critical caveats.
- Keep descriptions concise and concrete — avoid filler prose or duplicated documentation.

---

## 3. Verification Checklist

- [ ] Header logo (`./public/logo.svg`) and demo (`./public/preview/demo.gif`) use relative paths and render locally.
- [ ] Only `demo.gif` is embedded in the README (no static Landscape/Portrait screenshot tables).
- [ ] All script names, env keys, versions, and badges match the current codebase.
- [ ] Docker section matches `rules/MIGRATE-COMPOSE.md` (if Docker is present).
- [ ] Internal links and external badge URLs resolve cleanly.