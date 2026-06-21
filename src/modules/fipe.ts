import { Elysia, t } from "elysia";
import {
  getFipePreco,
  listFipeMarcas,
  listFipeTabelas,
  listFipeVeiculos,
} from "../client/fipe";
import type { FipeTipoVeiculo } from "../types/fipe";

const tipoVeiculoSchema = t.Union([
  t.Literal("carros"),
  t.Literal("motos"),
  t.Literal("caminhoes"),
]);

export const fipe = new Elysia({ prefix: "/fipe", name: "fipe" })
  .get(
    "/marcas/v1/:tipoVeiculo",
    ({ params: { tipoVeiculo } }) =>
      listFipeMarcas(tipoVeiculo as FipeTipoVeiculo),
    {
      params: t.Object({
        tipoVeiculo: tipoVeiculoSchema,
      }),
    },
  )
  .get(
    "/preco/v1/:codigoFipe",
    ({ params: { codigoFipe } }) => getFipePreco(codigoFipe),
    {
      params: t.Object({
        codigoFipe: t.String({ minLength: 1 }),
      }),
    },
  )
  .get("/tabelas/v1", () => listFipeTabelas())
  .get(
    "/veiculos/v1/:tipoVeiculo/:codigoMarca",
    ({ params: { tipoVeiculo, codigoMarca } }) =>
      listFipeVeiculos(tipoVeiculo as FipeTipoVeiculo, codigoMarca),
    {
      params: t.Object({
        tipoVeiculo: tipoVeiculoSchema,
        codigoMarca: t.String({ minLength: 1 }),
      }),
    },
  );
