import { Elysia, t } from "elysia";
import { getCnpj } from "../client/cnpj";

export const cnpj = new Elysia({ prefix: "/cnpj", name: "cnpj" }).get(
  "/v1/:cnpj",
  ({ params: { cnpj: cnpjCode } }) => getCnpj(cnpjCode),
  {
    params: t.Object({
      cnpj: t.String({ minLength: 14, maxLength: 18 }),
    }),
  },
);
