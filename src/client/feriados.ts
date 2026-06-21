import type { Feriado } from "../types/feriados";
import { brasilApiGet } from "./http";

export const getFeriados = (ano: number) => brasilApiGet<Feriado[]>(`/feriados/v1/${ano}`);
