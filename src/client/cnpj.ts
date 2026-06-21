import type { Cnpj } from "../types/cnpj";
import { brasilApiGet } from "./http";

export const getCnpj = (cnpj: string) => brasilApiGet<Cnpj>(`/cnpj/v1/${cnpj}`);
