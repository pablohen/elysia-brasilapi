import { brasilApiGet } from "./http";
import type { CambioCotacao, Moeda } from "../types/cambio";

export const listMoedas = () => brasilApiGet<Moeda[]>("/cambio/v1/moedas");

export const getCotacao = (moeda: string, data: string) =>
  brasilApiGet<CambioCotacao>(`/cambio/v1/cotacao/${moeda}/${data}`);
