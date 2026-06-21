import { Elysia, t } from "elysia";
import { getCorretora, listCorretoras } from "../client/corretoras";

export const corretoras = new Elysia({
  prefix: "/cvm/corretoras",
  name: "corretoras",
})
  .get("/v1", () => listCorretoras())
  .get(
    "/v1/:cnpj",
    ({ params: { cnpj } }) => getCorretora(cnpj),
    {
      params: t.Object({
        cnpj: t.String({ minLength: 14, maxLength: 18 }),
      }),
    },
  );
