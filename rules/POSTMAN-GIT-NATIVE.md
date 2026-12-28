# Postman Git-Native Workspace (v3 YAML)

A reusable guideline for storing, linting, testing, and keeping API collections, environments, specs, mocks, toolsets, documents, datasets, and flows in sync inside Git using Postman's native YAML format (Collection Format v3 / Postman v12+) grounded in the **Postman CLI**.

> **How to Apply This Rule (Required)**
>
> - **Stay grounded in the Postman CLI:** do not guess YAML schemas or file paths from memory. When creating or updating collections, environments, or examples, use or verify against the installed `postman` CLI (`postman collection lint`, `postman environment lint`, `postman collection example list`).
> - **Never commit monolithic v2.1 JSON exports** when starting or migrating a repo; use the modular YAML layout under `postman/`.
> - **Keep in sync with code on every change:** whenever an endpoint, route, RPC method, or MCP tool is added, renamed, modified, or removed, update the matching `*.request.yaml` and its response examples in the **same commit / PR**.
> - **Use every Postman item the project needs, and only those:** follow [Choosing Postman Items](#choosing-postman-items). Never add an empty or placeholder item to fill a panel.
> - **Separate collections per protocol:** HTTP routes go in `RESTful API`; MCP operations go in `MCP` as native `mcp-request` files, never as `http-request` POSTs to `/mcp`. Create each one only when the project serves that protocol.
> - **Response examples are mandatory for HTTP:** every `http-request` **must** have `*.example.yaml` files covering **every possible response** (success, client-error, validation, auth, not-found, and server-error responses). Postman has no MCP example kind, so cover MCP error cases with their own `mcp-request` files.
> - **Never commit secrets** (API keys, tokens, passwords, or production URLs) in collections or environments. Reference variables via `{{var_name}}`.
> - **Follow `NO-UNNECESSARY-COMMENTS.md`:** keep YAML files clean and self-documenting.

---

## Choosing Postman Items

| Item         | Add it when                                                                 | Skip it when                                   |
| ------------ | --------------------------------------------------------------------------- | ---------------------------------------------- |
| Collections  | Always: one per protocol the project serves                                 | Never                                          |
| Environments | Always: `Development`, `Stage`, and `Production`                            | Never                                          |
| Documents    | Always: `WORKSPACE-README.md` explains how to run and use the workspace     | Never                                          |
| Specs        | The project serves an HTTP, GraphQL, gRPC, or event API                     | It only serves MCP                             |
| Mocks        | A spec exists; clients, demos, or tests can then run without the app        | There is no HTTP API                           |
| Toolsets     | The project serves MCP tools; mirror their names, descriptions, and schemas | It has no MCP tools                            |
| Datasets     | Requests take inputs worth testing over many rows, or need queried data     | Requests take no input, or one or two cases do |
| Flows        | A workflow chains several requests, branches, or needs a callable webhook   | Requests are independent                       |

- The spec is the source of truth for HTTP. Change it first, then regenerate the mock and update the collection's requests and examples.
- For MCP, the server code is the source of truth. Update the `MCP` collection and toolset to match it.
- Record examples from real responses, including errors, instead of inventing them.
- Create flows in the Postman app; do not hand-write their JSON.

---

## Standard Directory Layout (Postman CLI v3)

```text
postman/
├── collections/
│   ├── RESTful API/               # only with an HTTP API
│   │   ├── .resources/
│   │   │   ├── definition.yaml
│   │   │   └── <Request Name>.resources/
│   │   │       └── examples/
│   │   │           ├── 200 OK.example.yaml
│   │   │           └── <Status> <Name>.example.yaml
│   │   └── <Request Name>.request.yaml
│   └── MCP/                       # only with MCP
│       ├── .resources/
│       │   └── definition.yaml
│       └── <Request Name>.request.yaml
├── environments/
│   ├── Development.environment.yaml
│   ├── Stage.environment.yaml
│   └── Production.environment.yaml
├── specs/                         # only with an HTTP API
│   └── RESTful API/
│       └── index.yaml
├── mocks/                         # only with an HTTP API
│   └── restful-api/
│       ├── config.yaml
│       └── default.js
├── toolsets/                      # only with MCP
│   └── mcp/
│       ├── .resources/
│       │   └── definition.yaml
│       └── tools/
│           └── <tool>.yaml
├── documents/
│   └── WORKSPACE-README.md
├── datasets/                      # only when needed
│   └── <name>/<name>.dataset.yaml
└── flows/                         # only when needed
```

- Group requests in subfolders only when a collection grows; each folder then has its own `.resources/`.
- HTTP examples live under **`.resources/<Request Name>.resources/examples/*.example.yaml`** (`<Request Name>` must exactly match both the request's `name:` field and its `<Request Name>.request.yaml` filename).
- Environment files **must** end in `.environment.yaml` (or `.environment.yml` / `.environment.json`).
- When linked to a Postman Cloud workspace (`postman init`), `.postman/resources.yaml` maps local paths to cloud resource IDs.

---

## File Formats

### Collection Definition (`postman/collections/<Collection Name>/.resources/definition.yaml`)

```yaml
$kind: collection
name: <RESTful API | MCP>
description: <short description>
variables:
  - key: base_url
    value: http://localhost:<dev port>
```

### HTTP Request (`postman/collections/RESTful API/<Request Name>.request.yaml`)

```yaml
$kind: http-request
name: <Request Name>
method: GET
url: '{{base_url}}/<path>'
order: 1000
headers:
  - key: Accept
    value: application/json
scripts:
  - type: afterResponse
    language: text/javascript
    code: |
      pm.test("Status code is 200", function () {
        pm.response.to.have.status(200);
      });
```

- For JSON bodies, use:
  ```yaml
  body:
    type: json
    content: |
      {
        "key": "value"
      }
  ```

### MCP Request (`postman/collections/MCP/<Request Name>.request.yaml`)

```yaml
$kind: mcp-request
name: <Request Name>
transport: sse
url: '{{base_url}}/mcp'
order: 1000
message: |-
  {
    "jsonrpc": "2.0",
    "id": 1,
    "method": "tools/call",
    "params": {
      "name": "<tool>",
      "arguments": {}
    }
  }
scripts:
  - type: afterResponse
    language: text/javascript
    code: |
      pm.test("Tool call succeeds", function () {
        pm.expect(pm.response.result.isError).to.not.eql(true);
      });
```

- `transport` is `sse` for a URL or `stdio` for a local command; there are no other values.
- Script types are `beforeConnect`, `afterConnect`, `afterResponse`, and `afterDisconnect`. MCP results are read from `pm.response.result`, not an HTTP status or body.

### HTTP Response Example (`.resources/<Request Name>.resources/examples/<Example Name>.example.yaml`)

```yaml
$kind: http-example
name: 200 OK
request:
  method: GET
  url: '{{base_url}}/<path>'
  headers:
    - key: Accept
      value: application/json
response:
  statusCode: 200
  statusText: OK
  headers:
    - key: Content-Type
      value: application/json
  body:
    type: json
    content: |
      {
        "status": "OK"
      }
```

### Environments (`postman/environments/<Environment>.environment.yaml`)

Every environment defines the same variable keys; only the values differ. Environment values override the collection-level defaults.

| Environment   | Target                                         | `base_url`                                    |
| ------------- | ---------------------------------------------- | --------------------------------------------- |
| `Development` | The project's dev command (e.g. `bun run dev`) | `http://localhost:<dev port>`                 |
| `Stage`       | Local Docker (`docker-compose.yml`)            | `http://localhost:<published host port>`      |
| `Production`  | Cloud Docker (`docker-compose.prod.yml`)       | Placeholder in Git; never commit the real URL |

- Read the ports from the project's own config and Compose files; do not copy them from another project.
- When `Development` and `Stage` publish the same port, keep both environments but run only one target at a time.

```yaml
name: Development
values:
  - key: base_url
    value: http://localhost:<dev port>
    enabled: true
    type: default
    description: <how to start this target>
```

### Spec (`postman/specs/RESTful API/index.yaml`)

OpenAPI 3.1. Every operation needs an `operationId`, a summary, a schema, and an example for each response. List only local servers; never commit the production URL.

### Mock (`postman/mocks/restful-api/`)

Generated from the spec; do not edit `default.js` by hand unless the mock must keep state. Send `x-mock-response-code: <status>` to pick a documented response. Keep spaces out of the folder name: `--use-mock` cannot read a path that contains one.

### Toolset (`postman/toolsets/mcp/`)

The CLI (1.75.0) has no toolset command, so check the result in the Postman app.

```yaml
# .resources/definition.yaml
id: <uuid>
name: MCP
description: <short description>
```

```yaml
# tools/<tool>.yaml
version: 1
id: <uuid>
name: <tool>
title: <Tool Title>
description: <same description as the server>
inputSchema:
  type: object
  properties: {}
implementation:
  type: static
  response:
    type: json
    value:
      status: OK
```

### Document (`postman/documents/WORKSPACE-README.md`)

Plain Markdown: how to start each environment, what each item is for, and how to run the mock.

### Dataset (`postman/datasets/<name>/<name>.dataset.yaml`)

Create it with `postman dataset create`, attach files with `postman dataset source add`, and never store database credentials in it.

- Give each row its inputs and its expected result, so one request covers valid, boundary, and invalid cases.
- Save one view per run. Views used for a run cannot take parameters.
- Keep generated engine files (`data.db`, `meta.db`, `daemon.log`) out of Git: ignore `*.log` and `postman/datasets/**/.resources/**/*.db`.

---

## Mandatory CLI Verification & Sync

Skip the steps for items the project does not have.

1. **Scaffold with CLI when unsure of schema:**
   ```bash
   postman collection new "<Collection Name>"
   postman environment new Development
   postman spec create "./postman/specs/RESTful API/index.yaml" -n "RESTful API"
   postman collection example add "<Example Name>" \
     --collection "./postman/collections/RESTful API" \
     --request "<Request Name>"
   ```
2. **Lint collections, environments, and specs (must pass with 0 errors and 0 warnings):**
   ```bash
   postman collection lint "./postman/collections/RESTful API"
   postman collection lint "./postman/collections/MCP" # only with MCP
   postman environment lint ./postman/environments
   postman spec lint "./postman/specs/RESTful API/index.yaml" --issueType syntax
   ```
3. **Confirm examples are discovered for every HTTP request:**
   ```bash
   postman collection example list \
     --collection "./postman/collections/RESTful API" \
     --request "<Request Name>"
   ```
4. **Regenerate the mock after a spec change, then run the collection against it:**
   ```bash
   postman mock generate "./postman/specs/RESTful API/index.yaml" --update "./postman/mocks/restful-api"
   postman collection run "./postman/collections/RESTful API" \
     --use-mock "{{base_url}} mock:postman/mocks/restful-api"
   ```
5. **Run data-driven requests over their dataset, and check that the iteration count equals the view's row count:**
   ```bash
   postman collection run "./postman/collections/RESTful API" \
     --environment "./postman/environments/Development.environment.yaml" \
     --iteration-data-dataset "./postman/datasets/<name>/<name>.dataset.yaml" \
     --iteration-data-view "<view>"
   ```
6. **Route audit checklist (same PR as code changes):**
   - Every HTTP route and MCP tool / RPC operation has a matching `*.request.yaml`, with examples (HTTP) or error-case requests (MCP) for all possible responses.
   - Every HTTP route is in the spec, and every MCP tool is in the toolset.
   - Removed or renamed routes have obsolete requests and examples deleted or updated.
7. **Run and sync in CI / local:**
   ```bash
   postman collection run "./postman/collections/RESTful API" \
     --environment "./postman/environments/Development.environment.yaml"
   postman workspace push
   ```
   - With MCP, run `MCP` the same way, but check that its requests executed: older CLIs (seen in 1.75.0) skip `mcp-request` items and still finish without a failure.