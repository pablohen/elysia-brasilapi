import { Elysia, t } from "elysia";
import { getCepV1, getCepV2 } from "../client/cep";

export const cep = new Elysia({ prefix: "/cep", name: "cep" })
  .get(
    "/v1/:cep",
    ({ params: { cep: cepCode } }) => getCepV1(cepCode),
    {
      params: t.Object({
        cep: t.String({ minLength: 8, maxLength: 9 }),
      }),
    },
  )
  .get(
    "/v2/:cep",
    ({ params: { cep: cepCode } }) => getCepV2(cepCode),
    {
      params: t.Object({
        cep: t.String({ minLength: 8, maxLength: 9 }),
      }),
    },
  );
