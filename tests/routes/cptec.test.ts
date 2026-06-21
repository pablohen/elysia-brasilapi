import { describe } from "bun:test";
import { runRouteTests, UPSTREAM_BASE } from "../helpers/run-route-tests";

describe("cptec routes", () => {
  runRouteTests([
    {
      name: "list cptec cidades",
      path: "/api/cptec/v1/cidade",
      upstream: `${UPSTREAM_BASE}/cptec/v1/cidade`,
      body: [],
    },
    {
      name: "search cptec cidades",
      path: "/api/cptec/v1/cidade/Curitiba",
      upstream: `${UPSTREAM_BASE}/cptec/v1/cidade/Curitiba`,
      body: [],
    },
    {
      name: "get clima capital",
      path: "/api/cptec/v1/clima/capital",
      upstream: `${UPSTREAM_BASE}/cptec/v1/clima/capital`,
      body: [],
    },
    {
      name: "get clima aeroporto",
      path: "/api/cptec/v1/clima/aeroporto/SBGR",
      upstream: `${UPSTREAM_BASE}/cptec/v1/clima/aeroporto/SBGR`,
      body: { cidade: "São Paulo" },
    },
    {
      name: "get previsao",
      path: "/api/cptec/v1/clima/previsao/999",
      upstream: `${UPSTREAM_BASE}/cptec/v1/clima/previsao/999`,
      body: { cidade: "Curitiba" },
    },
    {
      name: "get previsao dias",
      path: "/api/cptec/v1/clima/previsao/999/3",
      upstream: `${UPSTREAM_BASE}/cptec/v1/clima/previsao/999/3`,
      body: { cidade: "Curitiba" },
    },
    {
      name: "get previsao semana",
      path: "/api/cptec/v1/clima/previsao/semana/-25.42/-49.27",
      upstream: `${UPSTREAM_BASE}/cptec/v1/clima/previsao/semana/-25.42/-49.27`,
      body: { cidade: "Curitiba" },
    },
    {
      name: "get ondas",
      path: "/api/cptec/v1/ondas/999",
      upstream: `${UPSTREAM_BASE}/cptec/v1/ondas/999`,
      body: { cidade: "Rio de Janeiro" },
    },
    {
      name: "get ondas dias",
      path: "/api/cptec/v1/ondas/999/2",
      upstream: `${UPSTREAM_BASE}/cptec/v1/ondas/999/2`,
      body: { cidade: "Rio de Janeiro" },
    },
  ]);
});
