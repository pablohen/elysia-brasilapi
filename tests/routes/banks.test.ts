import { describe } from "bun:test";
import { runRouteTests, UPSTREAM_BASE } from "../helpers/run-route-tests";

describe("banks routes", () => {
  runRouteTests([
    {
      name: "list banks",
      path: "/api/banks/v1",
      upstream: `${UPSTREAM_BASE}/banks/v1`,
      body: [],
    },
    {
      name: "get bank by code",
      path: "/api/banks/v1/1",
      upstream: `${UPSTREAM_BASE}/banks/v1/1`,
      body: { ispb: "00000000", name: "Banco do Brasil", code: 1, fullName: "Banco do Brasil S.A." },
    },
  ]);
});
