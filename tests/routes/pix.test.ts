import { describe } from "bun:test";
import { runRouteTests, UPSTREAM_BASE } from "../helpers/run-route-tests";

describe("pix routes", () => {
  runRouteTests([
    {
      name: "list pix participants",
      path: "/api/pix/v1/participants",
      upstream: `${UPSTREAM_BASE}/pix/v1/participants`,
      body: [],
    },
  ]);
});
