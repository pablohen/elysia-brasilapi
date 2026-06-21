export interface TussTermo {
  tuss: string;
  name: string;
}

export interface TussListagem {
  total: number;
  limit: number;
  offset: number;
  items: TussTermo[];
}

export interface TussListQuery {
  name?: string;
  tuss?: string;
  limit?: number;
  offset?: number;
}

export interface TussSearchQuery {
  q?: string;
  name?: string;
  tuss?: string;
  match?: "prefix" | "exact";
  sort?: "tuss" | "name";
  order?: "asc" | "desc";
  fields?: string;
  limit?: number;
  offset?: number;
}

export interface TussAutocompleteQuery {
  q?: string;
  name?: string;
  tuss?: string;
  limit?: number;
}
