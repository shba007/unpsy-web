<p align="center">
  <img src="./public/logo.svg" alt="Unpsy Logo" width="80" height="80" />
</p>

<h1 align="center">Unpsy</h1>

<p align="center">
  <strong>Score psychological assessment scales from paper answer sheets</strong>
</p>

<p align="center">
  <a href="https://github.com/Algostract/unpsy-web/releases"><img src="https://img.shields.io/github/v/release/Algostract/unpsy-web?style=flat-square&color=37B1A7" alt="GitHub Release" /></a>
  <a href="https://github.com/Algostract/unpsy-web/actions/workflows/integrate.yml"><img src="https://img.shields.io/github/actions/workflow/status/Algostract/unpsy-web/integrate.yml?style=flat-square&label=CI" alt="CI Status" /></a>
  <a href="https://github.com/Algostract/unpsy-web/actions/workflows/deploy.yml"><img src="https://img.shields.io/github/actions/workflow/status/Algostract/unpsy-web/deploy.yml?style=flat-square&label=CD" alt="CD Status" /></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-LGPL--3.0-37B1A7?style=flat-square" alt="License: LGPL-3.0" /></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Nuxt-4.7-000000?style=flat-square&logo=nuxt&logoColor=white" alt="Nuxt" />
  <img src="https://img.shields.io/badge/Tauri-2-000000?style=flat-square&logo=tauri&logoColor=white" alt="Tauri" />
  <img src="https://img.shields.io/badge/Bun-1.5-000000?style=flat-square&logo=bun&logoColor=white" alt="Bun" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.4-000000?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/TypeScript-6.0-000000?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
</p>

---

**Unpsy** is a tool for psychologists. Key in the answers from a paper sheet, get every subscale scored, and print the result. It is built with Nuxt 4 and Tauri 2, runs on the web, desktop, and Android, and stores users and reports in Notion.

<p align="center">
  <img src="./public/preview/demo.gif" alt="UnPsy demo: landing page, scale list and answer entry" width="800" />
</p>

### Features

- **11 Scales**: EPQ, EPQ-R, JTCI, MACI, MCMI-3, MMPI-RF, MPQ, TCI, SCL-90R, DSMD-A, and DSMD-C.
- **Keyboard Entry**: Type a whole answer sheet without the mouse, with missing items highlighted.
- **Automatic Scoring**: Subscale scores on screen and ready to print, each saved as a report.
- **Email and Google Sign-In**: A one-time code or magic link by email, or Google, with a profile that can be filled in later.
- **Reports**: Every scored scale is kept, ready to view and print again.
- **Dark theme**: One calm dark theme, with printed reports on white paper.
- **Coming Soon**: Report management, patient history, and a built-in scanner are planned, not yet available.
- **MCP Server**: Read-only `list-scales` tool at `/mcp`.

---

## Quick Start

1. **Clone the repository:**

   ```bash
   git clone https://github.com/Algostract/unpsy-web.git
   cd unpsy-web
   ```

2. **Install dependencies and configure the environment:**

   ```bash
   bun install
   cp .env.example .env
   ```

3. **Start development:**

   | Target           | Command                    | Notes                             |
   | :--------------- | :------------------------- | :-------------------------------- |
   | Web (SSR)        | `bun run dev`              | Runs at `http://localhost:3000`   |
   | Desktop (Tauri)  | `bun run tauri:dev`        | Launches a native window with HMR |
   | Mobile (Android) | `bun run tauri:dev:mobile` | Runs on a device or emulator      |
   | Tests            | `bun run test`             | Scoring and entry tests           |

> [!NOTE]
> Scoring requires the signed-in user's `Status` to be `Active` in the Notion user database.

---

## Server Endpoints

| Endpoint                | Method |   Auth   | Purpose                             |
| :---------------------- | :----: | :------: | :---------------------------------- |
| `/api/health`           | `GET`  |  Public  | Status and build information        |
| `/auth/google`          | `GET`  |  Public  | Google sign-in and session          |
| `/api/auth/otp`         | `POST` |  Public  | Emails a sign-in code and link      |
| `/api/auth/verify`      | `POST` |  Public  | Verifies the code or link           |
| `/api/report`           | `GET`  | Required | Lists saved reports                 |
| `/api/report/{id}`      | `GET`  | Required | Reads one report                    |
| `/api/scale`            | `GET`  |  Public  | Scale catalogue from `scales.yml`   |
| `/api/scale`            | `POST` | Required | Scores answers and saves the report |
| `/api/user`             | `GET`  | Required | Reads the profile                   |
| `/api/user`             | `POST` | Required | Updates the profile                 |
| `/api/feedback`         | `POST` | Required | Saves feedback                      |
| `/api/__sitemap__/urls` | `GET`  |  Public  | Dynamic sitemap entries             |
| `/mcp`                  | `POST` |  Public  | MCP server (`list-scales`)          |

The Postman workspace is in `postman/`; see [`WORKSPACE-README.md`](./postman/documents/WORKSPACE-README.md).

---

## Code Signing & Release Setup

### Desktop Updater (Minisign)

1. Generate keypair: `bunx @tauri-apps/cli signer generate -w ./src-tauri/app-sign.key`
2. Paste the public key into `src-tauri/tauri.conf.json` under `plugins.updater.pubkey`.
3. Add `TAURI_SIGNING_PRIVATE_KEY` and `TAURI_SIGNING_PRIVATE_KEY_PASSWORD` to GitHub repository secrets.

### Android Release Keystore

1. Generate keystore: `cd src-tauri/gen/android && keytool -genkey -v -keystore release-keystore.jks -keyalg RSA -keysize 2048 -validity 10000 -alias release-key`
2. Base64-encode `release-keystore.jks` into `ANDROID_KEY_BASE64`, and set `ANDROID_KEY_ALIAS` and `ANDROID_KEY_PASSWORD`.
3. For local Android builds, create `src-tauri/gen/android/keystore.properties` with `keyAlias`, `password`, and `storeFile=../release-keystore.jks`.

### GitHub Actions Secrets & Variables

| Name                                 |   Type   | Description                                |
| :----------------------------------- | :------: | :----------------------------------------- |
| `USERNAME`                           | Variable | Container registry username                |
| `SITE_URL`                           | Variable | Production URL for Docker and Tauri builds |
| `GH_PAT`                             |  Secret  | GitHub token for release creation          |
| `TAURI_SIGNING_PRIVATE_KEY`          |  Secret  | Minisign private key for desktop updates   |
| `TAURI_SIGNING_PRIVATE_KEY_PASSWORD` |  Secret  | Passphrase for the Minisign private key    |
| `ANDROID_KEY_ALIAS`                  |  Secret  | Alias inside `release-keystore.jks`        |
| `ANDROID_KEY_PASSWORD`               |  Secret  | Keystore password                          |
| `ANDROID_KEY_BASE64`                 |  Secret  | Base64-encoded `release-keystore.jks`      |

---

## Docker Deployment

Copy `.env.example` to `.env` and fill it in.

| Variable                                  | Required | Description                                |
| :---------------------------------------- | :------: | :----------------------------------------- |
| `NODE_ENV`                                |   Yes    | `development` or `production`              |
| `NUXT_PUBLIC_SITE_URL`                    |   Yes    | Public URL                                 |
| `NUXT_APP_SECRET`                         |   Yes    | Secret of at least 32 characters           |
| `NUXT_OAUTH_GOOGLE_CLIENT_ID`             |   Yes    | Google OAuth client ID                     |
| `NUXT_OAUTH_GOOGLE_CLIENT_SECRET`         |   Yes    | Google OAuth client secret                 |
| `NUXT_OAUTH_GOOGLE_REDIRECT_URL`          |   Yes    | Authorized redirect URL                    |
| `NOTION_API_KEY`                          |   Yes    | Notion integration token                   |
| `NUXT_MAIL_HOST`                          |    No    | SMTP server, for email sign-in             |
| `NUXT_MAIL_PORT`                          |    No    | SMTP port, 587 or 465, for email sign-in   |
| `NUXT_MAIL_USER`                          |    No    | SMTP username, for email sign-in           |
| `NUXT_MAIL_PASSWORD`                      |    No    | SMTP password, for email sign-in           |
| `NUXT_MAIL_FROM`                          |    No    | Sender address, for email sign-in          |
| `NUXT_PRIVATE_NOTION_DB_ID`               |   Yes    | Data source IDs for user, feedback, report |
| `NUXT_PUBLIC_SCRIPTS_GOOGLE_ANALYTICS_ID` | Optional | Google Analytics measurement ID            |

```bash
docker compose up -d --build
curl http://localhost:3000/api/health
```

For production, export `.env` and run `docker stack deploy -c docker-compose.prod.yml unpsy`.

> [!WARNING]
> `static/` is a volume, so it hides the `scales.yml` inside a new image. Copy the updated file to the host volume when you deploy.

---

<details>
<summary><strong>Local Development Notes</strong></summary>

- Bun 1.5 and Node 22.11+ or 24.14+.
- `bun run lint` and `bun run format` use Vite+; Git hooks run through Husky with Conventional Commits.
- Design and asset rules are in `rules/`.

</details>

---

## License

[LGPL-3.0-or-later](./LICENSE)