import type { Corretora } from "../types/corretoras";
import { brasilApiGet } from "./http";

export const listCorretoras = () => brasilApiGet<Corretora[]>("/cvm/corretoras/v1");

export const getCorretora = (cnpj: string) => brasilApiGet<Corretora>(`/cvm/corretoras/v1/${cnpj}`);
