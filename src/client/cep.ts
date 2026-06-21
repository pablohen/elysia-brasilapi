import type { CepV1, CepV2 } from "../types/cep";
import { brasilApiGet } from "./http";

export const getCepV1 = (cep: string) => brasilApiGet<CepV1>(`/cep/v1/${cep}`);

export const getCepV2 = (cep: string) => brasilApiGet<CepV2>(`/cep/v2/${cep}`);
