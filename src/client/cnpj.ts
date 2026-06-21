import { brasilApiGet } from "./http";
import type { Cnpj } from "../types/cnpj";

export const getCnpj = (cnpj: string) =>
  brasilApiGet<Cnpj>(`/cnpj/v1/${cnpj}`);
