import { BRASILAPI_BASE_URL } from "./config";
import type { QueryParams } from "../types/common";

export class BrasilApiError extends Error {
  constructor(
    public readonly status: number,
    public readonly body: unknown,
  ) {
    super(`Brasil API request failed with status ${status}`);
    this.name = "BrasilApiError";
  }
}

function buildQueryString(query?: QueryParams): string {
  if (!query) return "";

  const params = new URLSearchParams();

  for (const [key, value] of Object.entries(query)) {
    if (value === undefined || value === null) continue;
    params.set(key, String(value));
  }

  const serialized = params.toString();
  return serialized ? `?${serialized}` : "";
}

export async function brasilApiGet<T>(
  path: string,
  query?: QueryParams,
): Promise<T> {
  const url = `${BRASILAPI_BASE_URL}${path}${buildQueryString(query)}`;
  const response = await fetch(url);

  if (!response.ok) {
    const body = await response.json().catch(() => null);
    throw new BrasilApiError(response.status, body);
  }

  return response.json() as Promise<T>;
}
