# Unpsy

HTTP API and MCP server built into the Unpsy Nuxt app.

## Quick start

1. Start the target and select its environment.
2. Run `RESTful API` or `MCP` from Collections.

| Environment | Start with                     | `base_url`                                    |
| ----------- | ------------------------------ | --------------------------------------------- |
| Development | `bun run dev`                  | `http://localhost:3000`                       |
| Stage       | `docker compose up -d --build` | `http://localhost:3000`                       |
| Production  | Cloud Docker deployment        | Placeholder in Git; never commit the real URL |

## Signed-in requests

`Score Scale`, `List Reports`, `Get Report`, `Get User Profile`, `Update User Profile` and `Submit Feedback` need a session, created by Google sign-in or by `Verify Sign In Code`. `Request Sign In Code` needs SMTP settings on the target and returns 503 without them. Without one they return 401 and their tests accept that. With a session they write to the Notion workspace of the target, so use test data.

## What is here

| Item                   | Purpose                                                   |
| ---------------------- | --------------------------------------------------------- |
| Collection RESTful API | Runnable HTTP requests, tests, and response examples      |
| Collection MCP         | Native MCP requests against `/mcp`                        |
| Spec RESTful API       | OpenAPI contract for the HTTP routes                      |
| Mock RESTful API       | Local stand-in for the HTTP API, generated from the spec  |
| Toolset MCP            | Tool names, descriptions, and schemas with static responses |

## Run without the app

```bash
postman mock run "./postman/mocks/restful-api"
```

The mock listens on `http://localhost:4500`. Send `x-mock-response-code: 401` to get a documented error response.
