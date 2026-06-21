import { describe } from "bun:test";
import { runRouteTests, UPSTREAM_BASE } from "../helpers/run-route-tests";

describe("fundos routes", () => {
  runRouteTests([
    {
      name: "list fundos",
      path: "/api/cvm/fundos/v1",
      upstream: `${UPSTREAM_BASE}/cvm/fundos/v1`,
      body: { page: 1, totalPages: 1, items: [] },
    },
    {
      name: "list fundos with query",
      path: "/api/cvm/fundos/v1?page=1&size=10",
      upstream: `${UPSTREAM_BASE}/cvm/fundos/v1?page=1&size=10`,
      body: { page: 1, totalPages: 1, items: [] },
    },
    {
      name: "get fundo by cnpj",
      path: "/api/cvm/fundos/v1/19131243000197",
      upstream: `${UPSTREAM_BASE}/cvm/fundos/v1/19131243000197`,
      body: { cnpj: "19131243000197", nome: "Example Fundo" },
    },
  ]);
});
