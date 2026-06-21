export interface Moeda {
  simbolo: string;
  nome: string;
  tipo_moeda: string;
}

export interface Cotacao {
  paridade_compra: number;
  paridade_venda: number;
  cotacao_compra: number;
  cotacao_venda: number;
  data_hora_cotacao: string;
  tipo_boletim: string;
}

export interface CambioCotacao {
  cotacoes: Cotacao[];
  moeda: string;
  data: string;
}
