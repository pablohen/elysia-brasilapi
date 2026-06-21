import type { Ddd } from "../types/ddd";
import { brasilApiGet } from "./http";

export const getDdd = (ddd: string) => brasilApiGet<Ddd>(`/ddd/v1/${ddd}`);
