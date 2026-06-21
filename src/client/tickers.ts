import { brasilApiGet } from "./http";
import type { TickerAcao, TickerFundo, TickerFundoType } from "../types/tickers";

export const listTickersAcoes = () =>
  brasilApiGet<TickerAcao[]>("/tickers/b3/acoes/v1");

export const listTickersFundos = (typeFund: TickerFundoType) =>
  brasilApiGet<TickerFundo[]>(`/tickers/b3/fundos/v1/${typeFund}`);
