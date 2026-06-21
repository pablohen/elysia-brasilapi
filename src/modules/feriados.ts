import { Elysia, t } from "elysia";
import { getFeriados } from "../client/feriados";

export const feriados = new Elysia({ prefix: "/feriados", name: "feriados" }).get(
  "/v1/:ano",
  ({ params: { ano } }) => getFeriados(Number(ano)),
  {
    params: t.Object({
      ano: t.Numeric({ minimum: 1900, maximum: 2199 }),
    }),
  },
);
