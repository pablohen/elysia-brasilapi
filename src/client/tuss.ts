import type {
  TussAutocompleteQuery,
  TussListagem,
  TussListQuery,
  TussSearchQuery,
  TussTermo,
} from "../types/tuss";
import { brasilApiGet } from "./http";

export const listTuss = (query?: TussListQuery) => brasilApiGet<TussListagem>("/tuss/v1", query);

export const getTuss = (tuss: string) => brasilApiGet<TussTermo>(`/tuss/v1/${tuss}`);

export const searchTuss = (query?: TussSearchQuery) =>
  brasilApiGet<TussListagem>("/tuss/v1/search", query);

export const autocompleteTuss = (query?: TussAutocompleteQuery) =>
  brasilApiGet<TussTermo[]>("/tuss/v1/autocomplete", query);
