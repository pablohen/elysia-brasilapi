export interface TickerAcao {
  stock: string;
  name: string;
  close: number;
  change: number;
  volume: number;
  market_cap: number | null;
  logo: string;
  sector: string | null;
  type: string;
}

export interface TickerFundo {
  id: number;
  type_name: string;
  acronym: string;
  fund_name: string;
  trading_name: string;
}

export type TickerFundoType = "fii" | "etf" | "bdr";
