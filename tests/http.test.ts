import { afterEach, describe, expect, mock, test } from "bun:test";
import { BrasilApiError } from "../src/client/http";
import { installMockFetch, restoreFetch } from "./helpers/mock-fetch";

const defaultBaseUrl = "https://brasilapi.com.br/api";

describe("brasilApiGet", () => {
  afterEach(() => {
    restoreFetch();
    delete process.env.BRASILAPI_BASE_URL;
  });

  test("returns parsed JSON on success", async () => {
    const payload = { ok: true };
    installMockFetch((url) => {
      expect(url).toBe(`${defaultBaseUrl}/banks/v1`);
      return Response.json(payload);
    });

    const { brasilApiGet } = await import("../src/client/http");
    await expect(brasilApiGet("/banks/v1")).resolves.toEqual(payload);
  });

  test("throws BrasilApiError with status and body on failure", async () => {
    const errorBody = { message: "not found" };
    installMockFetch(() =>
      new Response(JSON.stringify(errorBody), {
        status: 404,
        headers: { "Content-Type": "application/json" },
      }),
    );

    const { brasilApiGet } = await import("../src/client/http");

    try {
      await brasilApiGet("/missing");
      expect.unreachable();
    } catch (error) {
      expect(error).toBeInstanceOf(BrasilApiError);
      const apiError = error as BrasilApiError;
      expect(apiError.status).toBe(404);
      expect(apiError.body).toEqual(errorBody);
    }
  });

  test("sets body to null when error response is not JSON", async () => {
    installMockFetch(() => new Response("not json", { status: 500 }));

    const { brasilApiGet } = await import("../src/client/http");

    try {
      await brasilApiGet("/broken");
      expect.unreachable();
    } catch (error) {
      expect(error).toBeInstanceOf(BrasilApiError);
      expect((error as BrasilApiError).body).toBeNull();
    }
  });

  test("serializes query params and skips nullish values", async () => {
    installMockFetch((url) => {
      expect(url).toBe(`${defaultBaseUrl}/tuss/v1/search?q=test&limit=5`);
      return Response.json({ items: [] });
    });

    const { brasilApiGet } = await import("../src/client/http");
    await brasilApiGet("/tuss/v1/search", {
      q: "test",
      limit: 5,
      name: undefined,
      offset: null,
    });
  });

  test("honors custom BRASILAPI_BASE_URL", async () => {
    mock.module("../src/client/config", () => ({
      BRASILAPI_BASE_URL: "https://custom.example/api",
    }));

    installMockFetch((url) => {
      expect(url).toBe("https://custom.example/api/banks/v1");
      return Response.json([]);
    });

    const { brasilApiGet } = await import("../src/client/http");
    await expect(brasilApiGet("/banks/v1")).resolves.toEqual([]);

    mock.module("../src/client/config", () => ({
      BRASILAPI_BASE_URL: defaultBaseUrl,
    }));
    mock.restore();
  });
});
