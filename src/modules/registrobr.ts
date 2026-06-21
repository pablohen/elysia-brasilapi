import { Elysia, t } from "elysia";
import { getRegistroBr } from "../client/registrobr";

export const registrobr = new Elysia({
  prefix: "/registrobr",
  name: "registrobr",
}).get(
  "/v1/:domain",
  ({ params: { domain } }) => getRegistroBr(domain),
  {
    params: t.Object({
      domain: t.String({ minLength: 1 }),
    }),
  },
);
