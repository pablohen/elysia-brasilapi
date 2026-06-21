import { afterEach, beforeEach, expect, test } from "bun:test";
import { installMockFetch, restoreFetch } from "./mock-fetch";
import { request } from "./test-app";

export const UPSTREAM_BASE = "https://brasilapi.com.br/api";

export type RouteCase = {
  name: string;
  path: string;
  upstream: string;
  body?: unknown;
};

export function runRouteTests(routes: RouteCase[]) {
  beforeEach(() => {
    process.env.BRASILAPI_BASE_URL = UPSTREAM_BASE;
  });

  afterEach(() => {
    restoreFetch();
  });

  for (const route of routes) {
    test(`${route.name} returns upstream body`, async () => {
      const body = route.body ?? {};
      installMockFetch((url) => {
        expect(url).toBe(route.upstream);
        return Response.json(body);
      });
      const response = await request(route.path);
      expect(response.status).toBe(200);
      expect(await response.json()).toEqual(body);
    });
  }
}
