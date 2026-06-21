export interface CptecCidade {
  nome: string;
  estado: string;
  regiao: string;
  id: number;
}

export interface CptecClimaCapital {
  codigo_icao: string;
  atualizado_em: string;
  pressao_atmosferica: string;
  visibilidade: string;
  vento: number;
  direcao_vento: number;
  umidade: number;
  condicao: string;
  condicao_Desc: string;
  temp: number;
}

export interface CptecPrevisaoDia {
  data: string;
  temp_min: number;
  temp_max: number;
  umidade_min: number;
  umidade_max: number;
  descricao: string;
  condicao: string;
}

export interface CptecPrevisao {
  cidade: string;
  estado: string;
  atualizado_em: string;
  clima: CptecPrevisaoDia[];
}

export interface CptecOndaDia {
  data: string;
  agitacao: string;
  altura: string;
  direcao: string;
  vento: number;
  direcao_vento: string;
}

export interface CptecOndas {
  cidade: string;
  estado: string;
  atualizado_em: string;
  ondas: CptecOndaDia[];
}
