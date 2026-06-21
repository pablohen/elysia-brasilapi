import { describe } from "bun:test";
import { runRouteTests, UPSTREAM_BASE } from "../helpers/run-route-tests";

describe("ddd routes", () => {
  runRouteTests([
    {
      name: "get ddd",
      path: "/api/ddd/v1/11",
      upstream: `${UPSTREAM_BASE}/ddd/v1/11`,
      body: { state: "SP", cities: ["São Paulo"] },
    },
  ]);
});
