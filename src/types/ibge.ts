export interface IbgeUf {
  id: number;
  sigla: string;
  nome: string;
  regiao: {
    id: number;
    sigla: string;
    nome: string;
  };
}

export interface IbgeMunicipio {
  nome: string;
  codigo_ibge: string;
}

export interface IbgeMunicipiosQuery {
  providers?: string;
}
