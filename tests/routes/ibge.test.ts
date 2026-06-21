import { describe } from "bun:test";
import { runRouteTests, UPSTREAM_BASE } from "../helpers/run-route-tests";

describe("ibge routes", () => {
  runRouteTests([
    {
      name: "list ufs",
      path: "/api/ibge/uf/v1",
      upstream: `${UPSTREAM_BASE}/ibge/uf/v1`,
      body: [],
    },
    {
      name: "get uf by code",
      path: "/api/ibge/uf/v1/35",
      upstream: `${UPSTREAM_BASE}/ibge/uf/v1/35`,
      body: { id: 35, sigla: "SP", nome: "São Paulo" },
    },
    {
      name: "list municipios",
      path: "/api/ibge/municipios/v1/SP",
      upstream: `${UPSTREAM_BASE}/ibge/municipios/v1/SP`,
      body: [],
    },
    {
      name: "list municipios with providers query",
      path: "/api/ibge/municipios/v1/SP?providers=dados-abertos-br",
      upstream: `${UPSTREAM_BASE}/ibge/municipios/v1/SP?providers=dados-abertos-br`,
      body: [],
    },
  ]);
});
