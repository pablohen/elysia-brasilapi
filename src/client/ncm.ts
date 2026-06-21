import type { Ncm, NcmQuery } from "../types/ncm";
import { brasilApiGet } from "./http";

export const listNcms = (query?: NcmQuery) => brasilApiGet<Ncm[]>("/ncm/v1", query);

export const getNcm = (code: string) => brasilApiGet<Ncm>(`/ncm/v1/${code}`);
