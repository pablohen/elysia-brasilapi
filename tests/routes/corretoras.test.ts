import { describe } from "bun:test";
import { runRouteTests, UPSTREAM_BASE } from "../helpers/run-route-tests";

describe("corretoras routes", () => {
  runRouteTests([
    {
      name: "list corretoras",
      path: "/api/cvm/corretoras/v1",
      upstream: `${UPSTREAM_BASE}/cvm/corretoras/v1`,
      body: [],
    },
    {
      name: "get corretora by cnpj",
      path: "/api/cvm/corretoras/v1/19131243000197",
      upstream: `${UPSTREAM_BASE}/cvm/corretoras/v1/19131243000197`,
      body: { cnpj: "19131243000197", nome_social: "Example Corretora" },
    },
  ]);
});
