import { describe } from "bun:test";
import { runRouteTests, UPSTREAM_BASE } from "../helpers/run-route-tests";

describe("tickers routes", () => {
  runRouteTests([
    {
      name: "list tickers acoes",
      path: "/api/tickers/b3/acoes/v1",
      upstream: `${UPSTREAM_BASE}/tickers/b3/acoes/v1`,
      body: [],
    },
    {
      name: "list tickers fundos",
      path: "/api/tickers/b3/fundos/v1/fii",
      upstream: `${UPSTREAM_BASE}/tickers/b3/fundos/v1/fii`,
      body: [],
    },
  ]);
});
