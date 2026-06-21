export interface FundoResumo {
  cnpj: string;
  denominacao_social: string;
  codigo_cvm: string;
  tipo_fundo: string;
  situacao: string;
}

export interface FundosListagem {
  data: FundoResumo[];
  page: number;
  size: number;
}

export interface FundoDetalhe {
  tipo_fundo: string;
  cnpj: string;
  denominacao_social: string;
  data_registro: string;
  data_constituicao: string;
  codigo_cvm: string;
  data_cancelamento: string | null;
  situacao: string;
  data_inicio_situacao: string;
  data_inicio_atividade: string | null;
  data_inicio_exercicio: string | null;
  data_fim_exercicio: string | null;
  classe: string | null;
  data_inicio_classe: string | null;
  rentabilidade: string | null;
  condominio: string | null;
  cotas: string | null;
  fundo_exclusivo: string | null;
  tributacao_longo_prazo: string | null;
  publico_alvo: string | null;
  entidade_investimento: string | null;
  taxa_performance: string | null;
  informacao_taxa_performance: string | null;
  taxa_administracao: string | null;
  informacao_taxa_administracao: string | null;
  valor_patrimonio_liquido: string | null;
  data_patrimonio_liquido: string | null;
  diretor: string | null;
  cnpj_administrador: string | null;
  administrador: string | null;
  tipo_pessoa_gestor: string | null;
  cpf_cnpj_gestor: string | null;
  gestor: string | null;
  cnpj_auditor: string | null;
  auditor: string | null;
  cnpj_custodiante: string | null;
  custodiante: string | null;
  cnpj_controlador: string | null;
  controlador: string | null;
  investimento_externo: string | null;
  classe_anbima: string | null;
}

export interface FundosQuery {
  page?: number;
  size?: number;
}
