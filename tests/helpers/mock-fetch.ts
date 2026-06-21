const originalFetch = globalThis.fetch;

export type FetchHandler = (url: string) => Response | Promise<Response>;

export function installMockFetch(handler: FetchHandler): void {
  globalThis.fetch = ((input: RequestInfo | URL) => {
    const url = typeof input === "string" ? input : input.toString();
    return handler(url);
  }) as typeof fetch;
}

export function restoreFetch(): void {
  globalThis.fetch = originalFetch;
}
