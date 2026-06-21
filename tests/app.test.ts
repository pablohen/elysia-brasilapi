import { describe, expect, test } from "bun:test";
import { request } from "./helpers/test-app";

describe("app", () => {
  test("GET / returns metadata", async () => {
    const response = await request("/");

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({
      name: "elysia-brasilapi",
      docs: "/docs",
      api: "/api",
    });
  });
});
