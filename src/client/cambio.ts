import type { CambioCotacao, Moeda } from "../types/cambio";
import { brasilApiGet } from "./http";

export const listMoedas = () => brasilApiGet<Moeda[]>("/cambio/v1/moedas");

export const getCotacao = (moeda: string, data: string) =>
  brasilApiGet<CambioCotacao>(`/cambio/v1/cotacao/${moeda}/${data}`);
