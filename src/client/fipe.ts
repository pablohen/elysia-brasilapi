import { brasilApiGet } from "./http";
import type {
  FipeMarca,
  FipePreco,
  FipeTabela,
  FipeTipoVeiculo,
  FipeVeiculo,
} from "../types/fipe";

export const listFipeMarcas = (tipoVeiculo: FipeTipoVeiculo) =>
  brasilApiGet<FipeMarca[]>(`/fipe/marcas/v1/${tipoVeiculo}`);

export const getFipePreco = (codigoFipe: string) =>
  brasilApiGet<FipePreco[]>(`/fipe/preco/v1/${codigoFipe}`);

export const listFipeTabelas = () =>
  brasilApiGet<FipeTabela[]>("/fipe/tabelas/v1");

export const listFipeVeiculos = (
  tipoVeiculo: FipeTipoVeiculo,
  codigoMarca: string,
) =>
  brasilApiGet<FipeVeiculo[]>(
    `/fipe/veiculos/v1/${tipoVeiculo}/${codigoMarca}`,
  );
