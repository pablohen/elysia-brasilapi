import { describe } from "bun:test";
import { runRouteTests, UPSTREAM_BASE } from "../helpers/run-route-tests";

describe("fipe routes", () => {
  runRouteTests([
    {
      name: "list fipe marcas",
      path: "/api/fipe/marcas/v1/carros",
      upstream: `${UPSTREAM_BASE}/fipe/marcas/v1/carros`,
      body: [],
    },
    {
      name: "get fipe preco",
      path: "/api/fipe/preco/v1/001004-9",
      upstream: `${UPSTREAM_BASE}/fipe/preco/v1/001004-9`,
      body: [],
    },
    {
      name: "list fipe tabelas",
      path: "/api/fipe/tabelas/v1",
      upstream: `${UPSTREAM_BASE}/fipe/tabelas/v1`,
      body: [],
    },
    {
      name: "list fipe veiculos",
      path: "/api/fipe/veiculos/v1/carros/59",
      upstream: `${UPSTREAM_BASE}/fipe/veiculos/v1/carros/59`,
      body: [],
    },
  ]);
});
