import { brasilApiGet } from "./http";
import type { Corretora } from "../types/corretoras";

export const listCorretoras = () =>
  brasilApiGet<Corretora[]>("/cvm/corretoras/v1");

export const getCorretora = (cnpj: string) =>
  brasilApiGet<Corretora>(`/cvm/corretoras/v1/${cnpj}`);
