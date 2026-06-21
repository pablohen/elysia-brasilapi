import { Elysia, t } from "elysia";
import { getFundo, listFundos } from "../client/fundos";

export const fundos = new Elysia({ prefix: "/cvm/fundos", name: "fundos" })
  .get(
    "/v1",
    ({ query }) => listFundos(query),
    {
      query: t.Object({
        page: t.Optional(t.Numeric({ minimum: 1 })),
        size: t.Optional(t.Numeric({ minimum: 1, maximum: 200 })),
      }),
    },
  )
  .get(
    "/v1/:cnpj",
    ({ params: { cnpj } }) => getFundo(cnpj),
    {
      params: t.Object({
        cnpj: t.String({ minLength: 14, maxLength: 18 }),
      }),
    },
  );
