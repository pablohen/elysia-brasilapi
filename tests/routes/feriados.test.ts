import { describe } from "bun:test";
import { runRouteTests, UPSTREAM_BASE } from "../helpers/run-route-tests";

describe("feriados routes", () => {
  runRouteTests([
    {
      name: "get feriados by year",
      path: "/api/feriados/v1/2024",
      upstream: `${UPSTREAM_BASE}/feriados/v1/2024`,
      body: [{ date: "2024-01-01", name: "Confraternização mundial", type: "national" }],
    },
  ]);
});
