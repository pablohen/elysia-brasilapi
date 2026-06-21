import { describe } from "bun:test";
import { runRouteTests, UPSTREAM_BASE } from "../helpers/run-route-tests";

describe("cambio routes", () => {
  runRouteTests([
    {
      name: "list moedas",
      path: "/api/cambio/v1/moedas",
      upstream: `${UPSTREAM_BASE}/cambio/v1/moedas`,
      body: [],
    },
    {
      name: "get cotacao",
      path: "/api/cambio/v1/cotacao/USD/2024-01-01",
      upstream: `${UPSTREAM_BASE}/cambio/v1/cotacao/USD/2024-01-01`,
      body: { moeda: "USD", data: "2024-01-01", valor: 4.9 },
    },
  ]);
});
