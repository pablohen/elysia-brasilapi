import { brasilApiGet } from "./http";
import type { Ncm, NcmQuery } from "../types/ncm";

export const listNcms = (query?: NcmQuery) =>
  brasilApiGet<Ncm[]>("/ncm/v1", query);

export const getNcm = (code: string) =>
  brasilApiGet<Ncm>(`/ncm/v1/${code}`);
