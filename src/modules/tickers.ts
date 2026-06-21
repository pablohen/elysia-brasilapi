import { Elysia, t } from "elysia";
import { listTickersAcoes, listTickersFundos } from "../client/tickers";
import type { TickerFundoType } from "../types/tickers";

const typeFundSchema = t.Union([
  t.Literal("fii"),
  t.Literal("etf"),
  t.Literal("bdr"),
]);

export const tickers = new Elysia({ prefix: "/tickers", name: "tickers" })
  .get("/b3/acoes/v1", () => listTickersAcoes())
  .get(
    "/b3/fundos/v1/:typeFund",
    ({ params: { typeFund } }) =>
      listTickersFundos(typeFund as TickerFundoType),
    {
      params: t.Object({
        typeFund: typeFundSchema,
      }),
    },
  );
