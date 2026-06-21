import { describe } from "bun:test";
import { runRouteTests, UPSTREAM_BASE } from "../helpers/run-route-tests";

describe("tuss routes", () => {
  runRouteTests([
    {
      name: "list tuss",
      path: "/api/tuss/v1",
      upstream: `${UPSTREAM_BASE}/tuss/v1`,
      body: { items: [], total: 0 },
    },
    {
      name: "search tuss",
      path: "/api/tuss/v1/search?q=test",
      upstream: `${UPSTREAM_BASE}/tuss/v1/search?q=test`,
      body: { items: [], total: 0 },
    },
    {
      name: "autocomplete tuss",
      path: "/api/tuss/v1/autocomplete?q=test",
      upstream: `${UPSTREAM_BASE}/tuss/v1/autocomplete?q=test`,
      body: [],
    },
    {
      name: "get tuss by code",
      path: "/api/tuss/v1/10101012",
      upstream: `${UPSTREAM_BASE}/tuss/v1/10101012`,
      body: { tuss: "10101012", name: "Example procedure" },
    },
  ]);
});
