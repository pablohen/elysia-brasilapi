import { brasilApiGet } from "./http";
import type { Feriado } from "../types/feriados";

export const getFeriados = (ano: number) =>
  brasilApiGet<Feriado[]>(`/feriados/v1/${ano}`);
