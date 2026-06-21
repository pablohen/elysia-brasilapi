import { brasilApiGet } from "./http";
import type {
  IbgeMunicipio,
  IbgeMunicipiosQuery,
  IbgeUf,
} from "../types/ibge";

export const listUfs = () => brasilApiGet<IbgeUf[]>("/ibge/uf/v1");

export const getUf = (code: string | number) =>
  brasilApiGet<IbgeUf>(`/ibge/uf/v1/${code}`);

export const listMunicipios = (
  siglaUF: string,
  query?: IbgeMunicipiosQuery,
) =>
  brasilApiGet<IbgeMunicipio[]>(
    `/ibge/municipios/v1/${siglaUF}`,
    query,
  );
