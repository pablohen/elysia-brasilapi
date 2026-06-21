import { describe, expect, test } from "bun:test";
import { Elysia } from "elysia";
import { BrasilApiError } from "../src/client/http";
import { errorHandler } from "../src/plugins/error-handler";

describe("errorHandler", () => {
  test("maps BrasilApiError to status and body", async () => {
    const app = new Elysia()
      .use(errorHandler)
      .get("/fail", () => {
        throw new BrasilApiError(404, { message: "not found" });
      });

    const response = await app.handle(new Request("http://localhost/fail"));

    expect(response.status).toBe(404);
    expect(await response.json()).toEqual({ message: "not found" });
  });

  test("does not handle non-BrasilApiError errors", async () => {
    const app = new Elysia()
      .use(errorHandler)
      .get("/boom", () => {
        throw new Error("unexpected");
      });

    const response = await app.handle(new Request("http://localhost/boom"));

    expect(response.status).toBe(500);
  });
});
