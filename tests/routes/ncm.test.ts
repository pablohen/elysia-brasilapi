import { describe } from "bun:test";
import { runRouteTests, UPSTREAM_BASE } from "../helpers/run-route-tests";

describe("ncm routes", () => {
  runRouteTests([
    {
      name: "list ncms",
      path: "/api/ncm/v1",
      upstream: `${UPSTREAM_BASE}/ncm/v1`,
      body: [],
    },
    {
      name: "list ncms with search query",
      path: "/api/ncm/v1?search=boi",
      upstream: `${UPSTREAM_BASE}/ncm/v1?search=boi`,
      body: [],
    },
    {
      name: "get ncm by code",
      path: "/api/ncm/v1/01012100",
      upstream: `${UPSTREAM_BASE}/ncm/v1/01012100`,
      body: { codigo: "01012100", descricao: "Cavalos reprodutores" },
    },
  ]);
});
