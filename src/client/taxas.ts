import type { Taxa } from "../types/taxas";
import { brasilApiGet } from "./http";

export const listTaxas = () => brasilApiGet<Taxa[]>("/taxas/v1");

export const getTaxa = (sigla: string) => brasilApiGet<Taxa>(`/taxas/v1/${sigla}`);
