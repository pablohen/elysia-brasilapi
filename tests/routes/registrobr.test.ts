import { describe } from "bun:test";
import { runRouteTests, UPSTREAM_BASE } from "../helpers/run-route-tests";

describe("registrobr routes", () => {
  runRouteTests([
    {
      name: "get registrobr domain",
      path: "/api/registrobr/v1/example.com.br",
      upstream: `${UPSTREAM_BASE}/registrobr/v1/example.com.br`,
      body: { status_code: 2, status: "REGISTERED", fqdn: "example.com.br" },
    },
  ]);
});
