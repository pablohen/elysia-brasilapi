import { Elysia } from "elysia";
import { swagger } from "@elysiajs/swagger";
import { errorHandler } from "./plugins/error-handler";
import {
  banks,
  cambio,
  cep,
  cnpj,
  corretoras,
  cptec,
  ddd,
  feriados,
  fipe,
  fundos,
  ibge,
  isbn,
  ncm,
  pix,
  registrobr,
  taxas,
  tickers,
  tuss,
} from "./modules";

export const app = new Elysia()
  .get("/", () => ({
    name: "elysia-brasilapi",
    docs: "/docs",
    api: "/api",
  }))
  .use(
    swagger({
      path: "/docs",
      documentation: {
        info: {
          title: "elysia-brasilapi",
          version: "1.0.0",
          description:
            "Typed Elysia wrapper for Brasil API (https://brasilapi.com.br/docs)",
        },
      },
    }),
  )
  .group("/api", (api) =>
    api
      .use(errorHandler)
      .use(banks)
      .use(cambio)
      .use(cep)
      .use(cnpj)
      .use(corretoras)
      .use(cptec)
      .use(ddd)
      .use(feriados)
      .use(fipe)
      .use(fundos)
      .use(ibge)
      .use(isbn)
      .use(ncm)
      .use(pix)
      .use(registrobr)
      .use(taxas)
      .use(tickers)
      .use(tuss),
  );
