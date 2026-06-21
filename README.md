# elysia-brasilapi

Typed [Elysia](https://elysiajs.com/) wrapper for [Brasil API](https://brasilapi.com.br/docs). Provides both a local HTTP mirror and an importable typed client.

## Getting started

```bash
bun install
bun run dev
```

- Server: http://localhost:3000
- Swagger docs: http://localhost:3000/docs
- API routes: http://localhost:3000/api/...

## Typed client

Import client functions directly without running the server:

```ts
import { listBanks, getCepV2 } from "elysia-brasilapi/client";

const banks = await listBanks();
const address = await getCepV2("01310930");
```

Override the upstream base URL:

```bash
BRASILAPI_BASE_URL=https://brasilapi.com.br/api bun run dev
```

## Endpoint coverage

All documented GET endpoints from [brasilapi.com.br/docs](https://brasilapi.com.br/docs) are supported:

| Domain | Routes |
|--------|--------|
| Banks | `GET /api/banks/v1`, `/api/banks/v1/:code` |
| Câmbio | `GET /api/cambio/v1/moedas`, `/api/cambio/v1/cotacao/:moeda/:data` |
| CEP | `GET /api/cep/v1/:cep`, `/api/cep/v2/:cep` |
| CNPJ | `GET /api/cnpj/v1/:cnpj` |
| Corretoras | `GET /api/cvm/corretoras/v1`, `/api/cvm/corretoras/v1/:cnpj` |
| CPTEC | 9 routes under `/api/cptec/v1/...` |
| DDD | `GET /api/ddd/v1/:ddd` |
| Feriados | `GET /api/feriados/v1/:ano` |
| FIPE | 4 routes under `/api/fipe/...` |
| Fundos | `GET /api/cvm/fundos/v1`, `/api/cvm/fundos/v1/:cnpj` |
| IBGE | `GET /api/ibge/uf/v1`, `/api/ibge/uf/v1/:code`, `/api/ibge/municipios/v1/:siglaUF` |
| ISBN | `GET /api/isbn/v1/:isbn` |
| NCM | `GET /api/ncm/v1`, `/api/ncm/v1/:code` |
| PIX | `GET /api/pix/v1/participants` |
| Registro.br | `GET /api/registrobr/v1/:domain` |
| Taxas | `GET /api/taxas/v1`, `/api/taxas/v1/:sigla` |
| Tickers | `GET /api/tickers/b3/acoes/v1`, `/api/tickers/b3/fundos/v1/:typeFund` |
| TUSS | `GET /api/tuss/v1`, `/api/tuss/v1/:tuss`, `/api/tuss/v1/search`, `/api/tuss/v1/autocomplete` |

## Scripts

| Script | Description |
|--------|-------------|
| `bun run dev` | Start dev server with hot reload |
| `bun run start` | Start production server |
| `bun run typecheck` | Run TypeScript type checking |

## License

MIT
