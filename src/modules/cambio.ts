import { Elysia, t } from "elysia";
import { getCotacao, listMoedas } from "../client/cambio";

export const cambio = new Elysia({ prefix: "/cambio", name: "cambio" })
  .get("/v1/moedas", () => listMoedas())
  .get(
    "/v1/cotacao/:moeda/:data",
    ({ params: { moeda, data } }) => getCotacao(moeda, data),
    {
      params: t.Object({
        moeda: t.String({ minLength: 3, maxLength: 3 }),
        data: t.String({ pattern: "^\\d{4}-\\d{2}-\\d{2}$" }),
      }),
    },
  );
