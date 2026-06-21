import { Elysia, t } from "elysia";
import { getTaxa, listTaxas } from "../client/taxas";

export const taxas = new Elysia({ prefix: "/taxas", name: "taxas" })
  .get("/v1", () => listTaxas())
  .get(
    "/v1/:sigla",
    ({ params: { sigla } }) => getTaxa(sigla),
    {
      params: t.Object({
        sigla: t.String({ minLength: 1 }),
      }),
    },
  );
