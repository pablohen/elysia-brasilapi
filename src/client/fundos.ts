import { brasilApiGet } from "./http";
import type {
  FundoDetalhe,
  FundosListagem,
  FundosQuery,
} from "../types/fundos";

export const listFundos = (query?: FundosQuery) =>
  brasilApiGet<FundosListagem>("/cvm/fundos/v1", query);

export const getFundo = (cnpj: string) =>
  brasilApiGet<FundoDetalhe>(`/cvm/fundos/v1/${cnpj}`);
