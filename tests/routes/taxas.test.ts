import { describe } from "bun:test";
import { runRouteTests, UPSTREAM_BASE } from "../helpers/run-route-tests";

describe("taxas routes", () => {
  runRouteTests([
    {
      name: "list taxas",
      path: "/api/taxas/v1",
      upstream: `${UPSTREAM_BASE}/taxas/v1`,
      body: [],
    },
    {
      name: "get taxa by sigla",
      path: "/api/taxas/v1/selic",
      upstream: `${UPSTREAM_BASE}/taxas/v1/selic`,
      body: { nome: "Selic", valor: 10.5 },
    },
  ]);
});
