import { brasilApiGet } from "./http";
import type {
  CptecCidade,
  CptecClimaCapital,
  CptecOndas,
  CptecPrevisao,
} from "../types/cptec";

export const listCptecCidades = () =>
  brasilApiGet<CptecCidade[]>("/cptec/v1/cidade");

export const searchCptecCidades = (cityName: string) =>
  brasilApiGet<CptecCidade[]>(`/cptec/v1/cidade/${encodeURIComponent(cityName)}`);

export const getClimaCapital = () =>
  brasilApiGet<CptecClimaCapital[]>("/cptec/v1/clima/capital");

export const getClimaAeroporto = (icaoCode: string) =>
  brasilApiGet<CptecClimaCapital>(
    `/cptec/v1/clima/aeroporto/${encodeURIComponent(icaoCode)}`,
  );

export const getPrevisao = (cityCode: number) =>
  brasilApiGet<CptecPrevisao>(`/cptec/v1/clima/previsao/${cityCode}`);

export const getPrevisaoDias = (cityCode: number, days: number) =>
  brasilApiGet<CptecPrevisao>(
    `/cptec/v1/clima/previsao/${cityCode}/${days}`,
  );

export const getPrevisaoSemana = (lat: string, long: string) =>
  brasilApiGet<CptecPrevisao>(
    `/cptec/v1/clima/previsao/semana/${lat}/${long}`,
  );

export const getOndas = (cityCode: number) =>
  brasilApiGet<CptecOndas>(`/cptec/v1/ondas/${cityCode}`);

export const getOndasDias = (cityCode: number, days: number) =>
  brasilApiGet<CptecOndas>(`/cptec/v1/ondas/${cityCode}/${days}`);
