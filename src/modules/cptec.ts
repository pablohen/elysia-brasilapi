import { Elysia, t } from "elysia";
import {
  getClimaAeroporto,
  getClimaCapital,
  getOndas,
  getOndasDias,
  getPrevisao,
  getPrevisaoDias,
  getPrevisaoSemana,
  listCptecCidades,
  searchCptecCidades,
} from "../client/cptec";

export const cptec = new Elysia({ prefix: "/cptec", name: "cptec" })
  .get("/v1/cidade", () => listCptecCidades())
  .get(
    "/v1/cidade/:cityName",
    ({ params: { cityName } }) => searchCptecCidades(cityName),
    {
      params: t.Object({
        cityName: t.String({ minLength: 1 }),
      }),
    },
  )
  .get("/v1/clima/capital", () => getClimaCapital())
  .get(
    "/v1/clima/aeroporto/:icaoCode",
    ({ params: { icaoCode } }) => getClimaAeroporto(icaoCode),
    {
      params: t.Object({
        icaoCode: t.String({ minLength: 4, maxLength: 4 }),
      }),
    },
  )
  .get(
    "/v1/clima/previsao/:cityCode",
    ({ params: { cityCode } }) => getPrevisao(Number(cityCode)),
    {
      params: t.Object({
        cityCode: t.Numeric({ minimum: 1 }),
      }),
    },
  )
  .get(
    "/v1/clima/previsao/:cityCode/:days",
    ({ params: { cityCode, days } }) =>
      getPrevisaoDias(Number(cityCode), Number(days)),
    {
      params: t.Object({
        cityCode: t.Numeric({ minimum: 1 }),
        days: t.Numeric({ minimum: 1, maximum: 6 }),
      }),
    },
  )
  .get(
    "/v1/clima/previsao/semana/:lat/:long",
    ({ params: { lat, long } }) => getPrevisaoSemana(lat, long),
    {
      params: t.Object({
        lat: t.String(),
        long: t.String(),
      }),
    },
  )
  .get(
    "/v1/ondas/:cityCode",
    ({ params: { cityCode } }) => getOndas(Number(cityCode)),
    {
      params: t.Object({
        cityCode: t.Numeric({ minimum: 1 }),
      }),
    },
  )
  .get(
    "/v1/ondas/:cityCode/:days",
    ({ params: { cityCode, days } }) =>
      getOndasDias(Number(cityCode), Number(days)),
    {
      params: t.Object({
        cityCode: t.Numeric({ minimum: 1 }),
        days: t.Numeric({ minimum: 1, maximum: 6 }),
      }),
    },
  );
