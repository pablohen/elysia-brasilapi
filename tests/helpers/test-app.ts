import { app } from "../../src/app";

export async function request(path: string) {
  return app.handle(new Request(`http://localhost${path}`));
}
