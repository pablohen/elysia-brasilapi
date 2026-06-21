import { describe } from "bun:test";
import { runRouteTests, UPSTREAM_BASE } from "../helpers/run-route-tests";

describe("cnpj routes", () => {
  runRouteTests([
    {
      name: "get cnpj",
      path: "/api/cnpj/v1/19131243000197",
      upstream: `${UPSTREAM_BASE}/cnpj/v1/19131243000197`,
      body: { cnpj: "19131243000197", razao_social: "OPEN KNOWLEDGE BRASIL" },
    },
  ]);
});
