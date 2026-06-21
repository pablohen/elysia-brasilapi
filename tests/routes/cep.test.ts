import { describe } from "bun:test";
import { runRouteTests, UPSTREAM_BASE } from "../helpers/run-route-tests";

describe("cep routes", () => {
  runRouteTests([
    {
      name: "get cep v1",
      path: "/api/cep/v1/01310930",
      upstream: `${UPSTREAM_BASE}/cep/v1/01310930`,
      body: { cep: "01310930", state: "SP", city: "São Paulo", neighborhood: "Bela Vista", street: "Avenida Paulista" },
    },
    {
      name: "get cep v2",
      path: "/api/cep/v2/01310930",
      upstream: `${UPSTREAM_BASE}/cep/v2/01310930`,
      body: { cep: "01310930", state: "SP", city: "São Paulo", neighborhood: "Bela Vista", street: "Avenida Paulista" },
    },
  ]);
});
