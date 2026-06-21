import { Elysia, t } from "elysia";
import { getBank, listBanks } from "../client/banks";

export const banks = new Elysia({ prefix: "/banks", name: "banks" })
  .get("/v1", () => listBanks())
  .get(
    "/v1/:code",
    ({ params: { code } }) => getBank(Number(code)),
    {
      params: t.Object({
        code: t.Numeric({ minimum: 1 }),
      }),
    },
  );
