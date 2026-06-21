export type FipeTipoVeiculo = "carros" | "motos" | "caminhoes";

export interface FipeMarca {
  nome: string;
  valor: string;
  codigo: string;
}

export interface FipeTabela {
  codigo: number;
  mes: string;
}

export interface FipeVeiculo {
  modelo: string;
  codigo: number;
}

export interface FipePreco {
  valor: string;
  marca: string;
  modelo: string;
  anoModelo: number;
  combustivel: string;
  codigoFipe: string;
  mesReferencia: string;
  tipoVeiculo: number;
  siglaCombustivel: string;
  dataConsulta: string;
}
