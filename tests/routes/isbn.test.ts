import { describe } from "bun:test";
import { runRouteTests, UPSTREAM_BASE } from "../helpers/run-route-tests";

describe("isbn routes", () => {
  runRouteTests([
    {
      name: "get isbn",
      path: "/api/isbn/v1/9788535914849",
      upstream: `${UPSTREAM_BASE}/isbn/v1/9788535914849`,
      body: { isbn: "9788535914849", title: "Example Book" },
    },
  ]);
});
