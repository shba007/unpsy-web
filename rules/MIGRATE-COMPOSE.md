# Migrating to the New `.env` & Docker Compose Structure

A reusable guideline for migrating projects from `env_file:` / hardcoded compose defaults to explicit per-service environment mapping, dedicated healthchecks, and clean separation between local build/test and cloud production stacks.

> **How to Apply This Rule (Required)**
>
> - **Do not skip this repo** if it does not match the Nuxt + PostgreSQL example below. Treat the example keys/services as a template and **adapt them** to the target repo's actual framework, env vars, and services (e.g., Nitro, Nuxt, Node/Bun, with or without PostgreSQL).
> - **Must update every applicable file:** `.env.example`, `docker-compose.yml` (local build & test), `docker-compose.prod.yml` (cloud / production Swarm), `Dockerfile`, and `README.md`.
> - **Enforce strict rules:**
>   1. Remove all `env_file:` entries and `:-fallback` defaults from both Compose files; map every required variable explicitly under `environment:` using `${VAR}`.
>   2. Keep `docker-compose.yml` for **local build & test** (everything must reference **local** targets: `build: .` instead of a remote registry image, local `ports:` for `localhost:<port>`, local named volumes/bind mounts instead of server paths like `/root/...`, and local env values). Keep `docker-compose.prod.yml` for **cloud / production** (Docker Swarm, prebuilt registry image, `expose:` only, overlay networks).
>   3. Add a dedicated `healthcheck` to every service that probes the service **itself** (e.g., `app` probing `http://127.0.0.1:3000/api/health`; DB services using their readiness command like `pg_isready`). For non-HTTP worker containers routed through a broker/engine, document why the probe targets the broker or use a local process check.
>   4. Keep `Dockerfile` non-root with `--chown` on copied build output and a matching `HEALTHCHECK`.
> - **Verify before finishing:** run `docker compose --env-file .env.example config --quiet` and `docker compose --env-file .env.example -f docker-compose.prod.yml config --quiet`.

---

## What Changed (Target Structure)

1. **No `env_file:` or hardcoded defaults in Compose files:**
   - Every service declares its required keys explicitly under `environment:`.
   - Values are read directly from `.env` via `${VAR}` interpolation (no `:-fallback` defaults for credentials or DB config).
2. **Organized `.env` & `.env.example`:**
   - Grouped into logical sections (`App`, `Auth`, `Database`, `Analytics`).
   - Removed deprecated/unused keys (e.g. `NUXT_SESSION_PASSWORD` replaced by `NUXT_APP_SECRET` in `nuxt-auth-utils` v0.6+).
3. **Dedicated `healthcheck` for every service:**
   - `app` probes `http://127.0.0.1:3000/api/health` (using `bun`).
   - `postgres` runs `pg_isready -U ${POSTGRES_USER}`.
4. **Local build & test vs. Cloud (production) separation:**
   - `docker-compose.yml` (**local build & test**): uses `build: .`, exposed host ports, and `depends_on: postgres (condition: service_healthy)` for building and testing locally.
   - `docker-compose.prod.yml` (**cloud / production**): Docker Swarm stack using a prebuilt registry image (no `build:`), `expose:` only, `postgres` included, `front-tier` (ingress) + internal `back-tier` (`internal: true`) network isolation, `replicas`, `placement.constraints`, and `restart_policy`.

---

## Step-by-Step Migration Checklist

### 1. Reorganize `.env` and `.env.example`

Group keys by concern and delete anything unused or deprecated:

```dotenv
# App
NUXT_PUBLIC_SITE_URL=
NUXT_APP_SECRET=

# Auth (Google OAuth)
NUXT_OAUTH_GOOGLE_CLIENT_ID=
NUXT_OAUTH_GOOGLE_CLIENT_SECRET=
NUXT_OAUTH_GOOGLE_REDIRECT_URL=

# Database (PostgreSQL)
DATABASE_URL=
POSTGRES_USER=
POSTGRES_PASSWORD=
POSTGRES_DB=

# Analytics
NUXT_PUBLIC_SCRIPTS_GOOGLE_ANALYTICS_ID=
```

- Generate `NUXT_APP_SECRET` (minimum 32 characters):
  ```bash
  openssl rand -base64 32
  ```
- Remove `NUXT_SESSION_PASSWORD` once `NUXT_APP_SECRET` is set.
- Keep `.env` gitignored; commit only `.env.example` with empty values.
- For `DATABASE_URL` inside Docker/Swarm, use the service hostname `postgres`:
  ```text
  postgresql://<POSTGRES_USER>:<POSTGRES_PASSWORD>@postgres:5432/<POSTGRES_DB>
  ```

### 2. Update `docker-compose.yml` (Local Build & Test)

Everything in `docker-compose.yml` must reference **local** targets so it runs standalone on a developer machine:

- Use `build: .` (never pull a remote registry image like `ghcr.io/...`).
- Use local `ports:` mappings so services are reachable on `localhost`.
- Use local named volumes or repo-relative bind mounts (never production/server paths like `/root/<app>/data`).
- Use local bridge networking (never Swarm `overlay` networks or `deploy:` placement constraints).
- Replace `env_file:` with explicit `environment:` mappings using `${VAR}` (no hardcoded `POSTGRES_*` values or `:-default` fallbacks).
- Add `depends_on` waiting on `postgres` health (when a database service exists).
- Add a dedicated `healthcheck` to every service.

```yaml
name: 'my-app-dev'
services:
  app:
    build: .
    restart: on-failure:3
    environment:
      DATABASE_URL: ${DATABASE_URL}
      NUXT_APP_SECRET: ${NUXT_APP_SECRET}
      NUXT_OAUTH_GOOGLE_CLIENT_ID: ${NUXT_OAUTH_GOOGLE_CLIENT_ID}
      NUXT_OAUTH_GOOGLE_CLIENT_SECRET: ${NUXT_OAUTH_GOOGLE_CLIENT_SECRET}
      NUXT_OAUTH_GOOGLE_REDIRECT_URL: ${NUXT_OAUTH_GOOGLE_REDIRECT_URL}
      NUXT_PUBLIC_SITE_URL: ${NUXT_PUBLIC_SITE_URL}
      NUXT_PUBLIC_SCRIPTS_GOOGLE_ANALYTICS_ID: ${NUXT_PUBLIC_SCRIPTS_GOOGLE_ANALYTICS_ID}
    depends_on:
      postgres:
        condition: service_healthy
    ports:
      - 4203:3000
    healthcheck:
      test: ['CMD', 'bun', '-e', "fetch('http://127.0.0.1:3000/api/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"]
      interval: 30s
      timeout: 5s
      retries: 3
      start_period: 10s

  postgres:
    image: postgres:17-alpine
    volumes:
      - db-data:/var/lib/postgresql/data
    ports:
      - '1003:5432'
    environment:
      POSTGRES_USER: ${POSTGRES_USER}
      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD}
      POSTGRES_DB: ${POSTGRES_DB}
    healthcheck:
      test: ['CMD-SHELL', 'pg_isready -U ${POSTGRES_USER}']
      interval: 10s
      timeout: 5s
      retries: 5

volumes:
  db-data:
```

### 3. Update `docker-compose.prod.yml` (Cloud / Production — Docker Swarm)

- Remove deprecated `version: '3.x'`.
- Mirror the same explicit `environment:` mappings and `healthcheck` blocks.
- Include `postgres` with a persistent named volume (`db-data`) and pin it to manager nodes (`node.role == manager`).
- Put `postgres` on an internal overlay network (`back-tier`, `internal: true`) and attach `app` to both `front-tier` and `back-tier`.

```yaml
services:
  app:
    image: ghcr.io/<owner>/<repo>:latest
    environment:
      DATABASE_URL: ${DATABASE_URL}
      NUXT_APP_SECRET: ${NUXT_APP_SECRET}
      NUXT_OAUTH_GOOGLE_CLIENT_ID: ${NUXT_OAUTH_GOOGLE_CLIENT_ID}
      NUXT_OAUTH_GOOGLE_CLIENT_SECRET: ${NUXT_OAUTH_GOOGLE_CLIENT_SECRET}
      NUXT_OAUTH_GOOGLE_REDIRECT_URL: ${NUXT_OAUTH_GOOGLE_REDIRECT_URL}
      NUXT_PUBLIC_SITE_URL: ${NUXT_PUBLIC_SITE_URL}
      NUXT_PUBLIC_SCRIPTS_GOOGLE_ANALYTICS_ID: ${NUXT_PUBLIC_SCRIPTS_GOOGLE_ANALYTICS_ID}
    expose:
      - 3000
    healthcheck:
      test: ['CMD', 'bun', '-e', "fetch('http://127.0.0.1:3000/api/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"]
      interval: 30s
      timeout: 5s
      retries: 3
      start_period: 10s
    networks:
      - front-tier
      - back-tier
    deploy:
      replicas: 2
      restart_policy:
        condition: on-failure
        max_attempts: 3

  postgres:
    image: postgres:17-alpine
    environment:
      POSTGRES_USER: ${POSTGRES_USER}
      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD}
      POSTGRES_DB: ${POSTGRES_DB}
    volumes:
      - db-data:/var/lib/postgresql/data
    healthcheck:
      test: ['CMD-SHELL', 'pg_isready -U ${POSTGRES_USER}']
      interval: 10s
      timeout: 5s
      retries: 5
    networks:
      - back-tier
    deploy:
      replicas: 1
      placement:
        constraints:
          - node.role == manager
      restart_policy:
        condition: on-failure
        max_attempts: 3

volumes:
  db-data:

networks:
  front-tier:
    driver: overlay
  back-tier:
    driver: overlay
    internal: true
```

### 4. Keep `Dockerfile` Aligned

- Run as non-root (`USER bun`) with `COPY --from=builder --chown=bun:bun /app/.output ./.output`.
- Use `NUXT_PUBLIC_*` env names for any values needed during client hydration.
- Include the same `HEALTHCHECK` against `/api/health`.

---

## Verification

```bash
# 1. Validate both compose files (should exit 0 with no missing-var warnings)
docker compose --env-file .env.example config --quiet
docker compose --env-file .env.example -f docker-compose.prod.yml config --quiet

# 2. Start local stack
docker compose up -d --build

# 3. Verify both services reach (healthy)
docker compose ps

# 4. Smoke-test endpoints
curl http://localhost:4203/api/health
curl -I http://localhost:4203/
curl -i http://localhost:4203/api/habit   # expect 401 when unauthenticated, not 500
```

---

## Common Gotchas

- **Swarm ignores `depends_on` and `.env`:** When running `docker stack deploy`, export `.env` into your shell first (e.g. `set -a; source .env; set +a; docker stack deploy -c docker-compose.prod.yml <stack>`).
- **Existing Postgres volumes:** `POSTGRES_USER`, `POSTGRES_PASSWORD`, and `POSTGRES_DB` are only applied on first initialization of an empty volume. Changing them on an existing `db-data` volume requires altering the role/db manually or recreating the volume.
- **Unauthenticated API returns `500`:** Almost always means `NUXT_APP_SECRET` is missing or shorter than 32 characters.