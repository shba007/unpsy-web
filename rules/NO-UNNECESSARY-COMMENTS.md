# No Unnecessary Comments

A strict guideline to keep code, config, and workflow files clean and self-documenting by removing unnecessary comments and never introducing new ones.

> **How to Apply This Rule (Required)**
>
> - **Never add new comments** that restate what the code or config already says (e.g., `# Local build & test`, `// Get user`, `# Install dependencies`).
> - **Remove existing unnecessary comments** whenever you touch or audit a file.
> - **Prefer self-documenting code** — clear names, small functions, and explicit types over explanatory comments.

---

## Exceptions

Leave every comment in these folders as it is, including commented-out code and section headings:

- `server/utils/scale/type/`
- `test/fixtures/`

---

## Remove (Unnecessary Comments)

- Restating the obvious or describing _what_ the next line does (`// increment counter`, `# Expose port`).
- Section dividers and banners (`// === Helpers ===`, `# --- Config ---`).
- Commented-out dead code, old snippets, or disabled config blocks (use Git history instead).
- Auto-generated or redundant JSDoc/TSDoc that just repeats parameter or return types.
- Notes explaining routine structure that filenames, variable names, or schemas already convey.

## Keep (Only When Truly Needed)

- **Why**, not _what_ — non-obvious invariants, workarounds for upstream bugs, or subtle race/ordering constraints.
- Required tool/runtime directives (e.g., `// @ts-expect-error`, `# eslint-disable-next-line`, shebangs `#!/usr/bin/env sh`, license headers).
- Type or lint errors that cannot be fixed properly — try a real fix first, then suppress only the affected line and state the cause (e.g., `// @ts-expect-error <package> types omit <option>`). Use `@ts-expect-error`, not `@ts-ignore`, so the comment is flagged once the error is gone.
- Security, performance, or deployment gotchas that cannot be expressed in code alone.

## Checklist

1. Scan modified files (and the target repo when auditing) for redundant, divider, or commented-out code comments.
2. Delete every unnecessary comment without changing behavior.
3. Verify the change doesn't break directives, shebangs, or builds/lint/tests.
4. Confirm every suppressed error states its cause and is still needed.