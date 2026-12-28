# Migrating from Gitleaks to Betterleaks

A reusable rule for replacing `gitleaks` secret scanning with `betterleaks` consistently across scripts, git hooks, ignore/config files, CI workflows, and documentation.

> **How to Apply This Rule (Required)**
>
> - **Search the entire repository first** for every reference to `gitleaks` (`package.json`, `.husky/*`, `.github/workflows/*`, `.gitleaks*`, `README.md`, and `rules/*`).
> - **Replace completely — no duplicate scanners:** Remove old `gitleaks` commands and obsolete config/ignore filenames once migrated to `betterleaks`.
> - **Verify before finishing:** Run the secret-scan script and trigger/test the pre-commit scan against staged diffs.

---

## Target Mapping

| Legacy (`gitleaks`)                    | Replacement (`betterleaks`)                | Notes                                                                                                                              |
| :------------------------------------- | :----------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------- |
| `gitleaks` CLI binary                  | `betterleaks` CLI binary                   | Replace all command invocations in scripts, hooks, and CI.                                                                         |
| `gitleaks git --verbose`               | `betterleaks git`                          | Full git-history secret scan (`detect` script; `betterleaks` v2 prints findings by default without `--verbose`).                   |
| `gitleaks stdin --no-banner --verbose` | `betterleaks stdin --no-banner --git-diff` | Staged diff scan inside `.husky/pre-commit` (add `--ignore-file .betterleaksignore` if present; ignore files are not auto-loaded). |
| `.gitleaksignore`                      | `.betterleaksignore`                       | Rename file and migrate any valid fingerprints (re-verify against `betterleaks`).                                                  |
| `.gitleaks.toml`                       | `.betterleaks.toml`                        | Rename and update config if custom rules/allowlists exist.                                                                         |

---

## Step-by-Step Migration Checklist

### 1. Update `package.json` Scripts

- Replace `gitleaks` with `betterleaks` in the secret-scan script (e.g. `"detect": "betterleaks git"` — remove `--verbose`, which is not a flag in `betterleaks` v2).

### 2. Update `.husky/pre-commit`

- Replace `command -v gitleaks` with `command -v betterleaks`.
- Replace the `gitleaks stdin ...` command with `betterleaks stdin --no-banner --verbose`.
- Update warning text to reference `betterleaks`.

```sh
# Scan the staged diff when betterleaks is available.
if command -v betterleaks >/dev/null 2>&1; then
  if [ -f .betterleaksignore ]; then
    git diff --cached --no-ext-diff --binary |
      betterleaks stdin --no-banner --git-diff --ignore-file .betterleaksignore
  else
    git diff --cached --no-ext-diff --binary |
      betterleaks stdin --no-banner --git-diff
  fi
else
  echo "⚠️ betterleaks not found; skipping secret scan"
fi
```

### 3. Migrate Config & Ignore Files

- Rename `.gitleaksignore` → `.betterleaksignore` (if present).
- Rename `.gitleaks.toml` → `.betterleaks.toml` (if present).
- Re-check any existing fingerprints with `betterleaks` and drop obsolete entries.

### 4. Update CI Workflows & Documentation

- Replace `gitleaks` actions/steps in `.github/workflows/*` (if any) with `betterleaks`.
- Update `README.md` (requirements, git hooks description, and any command references) to reference `betterleaks`.

---

## Verification Checklist

- [ ] No stale `gitleaks` references remain in `package.json`, `.husky/`, `.github/workflows/`, or `README.md`.
- [ ] `.gitleaksignore` / `.gitleaks.toml` are renamed to `.betterleaksignore` / `.betterleaks.toml` (if present).
- [ ] `betterleaks` runs cleanly on git history (`bun run detect`) and staged diffs when installed.
- [ ] `bun run lint`, `bun run test:unit`, and `bun run build` still pass.