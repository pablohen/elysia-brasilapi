import type { TickerAcao, TickerFundo, TickerFundoType } from "../types/tickers";
import { brasilApiGet } from "./http";

export const listTickersAcoes = () => brasilApiGet<TickerAcao[]>("/tickers/b3/acoes/v1");

export const listTickersFundos = (typeFund: TickerFundoType) =>
  brasilApiGet<TickerFundo[]>(`/tickers/b3/fundos/v1/${typeFund}`);
