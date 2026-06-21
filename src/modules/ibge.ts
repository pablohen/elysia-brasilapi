import { Elysia, t } from "elysia";
import { getUf, listMunicipios, listUfs } from "../client/ibge";

export const ibge = new Elysia({ prefix: "/ibge", name: "ibge" })
  .get("/uf/v1", () => listUfs())
  .get(
    "/uf/v1/:code",
    ({ params: { code } }) => getUf(code),
    {
      params: t.Object({
        code: t.String({ minLength: 1 }),
      }),
    },
  )
  .get(
    "/municipios/v1/:siglaUF",
    ({ params: { siglaUF }, query }) => listMunicipios(siglaUF, query),
    {
      params: t.Object({
        siglaUF: t.String({ pattern: "^[A-Z]{2}$" }),
      }),
      query: t.Object({
        providers: t.Optional(t.String({ minLength: 1 })),
      }),
    },
  );
