# elysia-brasilapi

Typed [Elysia](https://elysiajs.com/) wrapper for [Brasil API](https://brasilapi.com.br/docs). Provides both a local HTTP mirror and an importable typed client.

## Requirements

- [Bun](https://bun.sh)

## Architecture

Each Brasil API domain is implemented in three layers:

- `src/client/` — typed `fetch` helpers that call the upstream API
- `src/modules/` — Elysia route plugins that expose those helpers over HTTP
- `src/types/` — response shapes for each domain
- `src/plugins/` — shared middleware (error handling)

```mermaid
flowchart TB
  subgraph http [HTTP mirror]
    App["app.ts"]
    Modules["modules/*.ts"]
    ErrorHandler["plugins/error-handler.ts"]
  end
  Client["client/*.ts"]
  BrasilAPI["brasilapi.com.br/api"]

  App --> Modules
  Modules --> ErrorHandler
  Modules --> Client
  Client --> BrasilAPI
```

## Getting started

```bash
bun install
bun run dev
```

- Server: http://localhost:3000
- Swagger docs: http://localhost:3000/docs
- API routes: http://localhost:3000/api/...

## Usage

### Standalone server

Run the bundled server with `bun run dev` (hot reload) or `bun run start`. All routes are mounted under `/api` and documented at `/docs`.

### Typed client

Import client functions directly without running the server:

```ts
import { listBanks, getCepV2 } from "elysia-brasilapi/client";

const banks = await listBanks();
const address = await getCepV2("01310930");
```

Upstream errors are thrown as `BrasilApiError` with the original status code and response body:

```ts
import { BrasilApiError, getCepV2 } from "elysia-brasilapi/client";

try {
  await getCepV2("00000000");
} catch (error) {
  if (error instanceof BrasilApiError) {
    console.error(error.status, error.body);
  }
}
```

For endpoints not yet wrapped, use the low-level helper:

```ts
import { brasilApiGet } from "elysia-brasilapi/client";

const data = await brasilApiGet<unknown>("/some/path");
```

### Embed in your Elysia app

Mount the full app (includes Swagger, error handling, and all domains):

```ts
import { Elysia } from "elysia";
import { app } from "elysia-brasilapi/app";

new Elysia().use(app).listen(3000);
```

Or cherry-pick individual modules:

```ts
import { Elysia } from "elysia";
import { cep, errorHandler, ibge } from "elysia-brasilapi/modules";

new Elysia()
  .group("/api", (api) => api.use(errorHandler).use(cep).use(ibge))
  .listen(3000);
```

When using `app`, error handling is already applied. When cherry-picking modules, include `errorHandler` so upstream failures return the correct status and body.

## Configuration

Override the upstream base URL:

```bash
BRASILAPI_BASE_URL=https://brasilapi.com.br/api bun run dev
```

The same variable is read by the typed client at runtime.

## Endpoint coverage

All documented GET endpoints from [brasilapi.com.br/docs](https://brasilapi.com.br/docs) are supported:

| Domain | Routes |
|--------|--------|
| Banks | `GET /api/banks/v1`, `/api/banks/v1/:code` |
| Câmbio | `GET /api/cambio/v1/moedas`, `/api/cambio/v1/cotacao/:moeda/:data` |
| CEP | `GET /api/cep/v1/:cep`, `/api/cep/v2/:cep` |
| CNPJ | `GET /api/cnpj/v1/:cnpj` |
| Corretoras | `GET /api/cvm/corretoras/v1`, `/api/cvm/corretoras/v1/:cnpj` |
| CPTEC | `GET /api/cptec/v1/cidade`, `/api/cptec/v1/cidade/:cityName`, `/api/cptec/v1/clima/capital`, `/api/cptec/v1/clima/aeroporto/:icaoCode`, `/api/cptec/v1/clima/previsao/:cityCode`, `/api/cptec/v1/clima/previsao/:cityCode/:days`, `/api/cptec/v1/clima/previsao/semana/:lat/:long`, `/api/cptec/v1/ondas/:cityCode`, `/api/cptec/v1/ondas/:cityCode/:days` |
| DDD | `GET /api/ddd/v1/:ddd` |
| Feriados | `GET /api/feriados/v1/:ano` |
| FIPE | `GET /api/fipe/marcas/v1/:tipoVeiculo`, `/api/fipe/preco/v1/:codigoFipe`, `/api/fipe/tabelas/v1`, `/api/fipe/veiculos/v1/:tipoVeiculo/:codigoMarca` |
| Fundos | `GET /api/cvm/fundos/v1`, `/api/cvm/fundos/v1/:cnpj` |
| IBGE | `GET /api/ibge/uf/v1`, `/api/ibge/uf/v1/:code`, `/api/ibge/municipios/v1/:siglaUF` |
| ISBN | `GET /api/isbn/v1/:isbn` |
| NCM | `GET /api/ncm/v1`, `/api/ncm/v1/:code` |
| PIX | `GET /api/pix/v1/participants` |
| Registro.br | `GET /api/registrobr/v1/:domain` |
| Taxas | `GET /api/taxas/v1`, `/api/taxas/v1/:sigla` |
| Tickers | `GET /api/tickers/b3/acoes/v1`, `/api/tickers/b3/fundos/v1/:typeFund` |
| TUSS | `GET /api/tuss/v1`, `/api/tuss/v1/:tuss`, `/api/tuss/v1/search`, `/api/tuss/v1/autocomplete` |

## Project structure

```
src/
├── app.ts           # Composed Elysia app with Swagger and all modules
├── index.ts         # Server entrypoint (listens on port 3000)
├── client/          # Typed fetch helpers per domain
├── modules/         # Elysia route plugins per domain
├── types/           # Response types per domain
└── plugins/         # Shared middleware (error handler)
```

## Scripts

| Script | Description |
|--------|-------------|
| `bun run dev` | Start dev server with hot reload |
| `bun run start` | Start production server |
| `bun run typecheck` | Run TypeScript type checking |
| `bun run check` | Run Biome check with auto-fix |
| `bun run lint` | Run Biome linter |
| `bun run format` | Format code with Biome |
| `bun run test` | Run the full mocked test suite |
| `bun run test:watch` | Run tests in watch mode |

## Testing

Tests live under `tests/` and use Bun's built-in runner (`bun:test`). No network is required — `fetch` is mocked at the HTTP client layer.

Route tests exercise the full stack via `app.handle()` (module → client → `brasilApiGet`). Shared utilities are in `tests/helpers/`; per-domain route matrices are in `tests/routes/`.

```bash
bun run test
bun run test:watch
```
