import { Elysia, t } from "elysia";
import { getDdd } from "../client/ddd";

export const ddd = new Elysia({ prefix: "/ddd", name: "ddd" }).get(
  "/v1/:ddd",
  ({ params: { ddd: dddCode } }) => getDdd(dddCode),
  {
    params: t.Object({
      ddd: t.String({ pattern: "^\\d{2}$" }),
    }),
  },
);
