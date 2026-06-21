import { brasilApiGet } from "./http";
import type { Ddd } from "../types/ddd";

export const getDdd = (ddd: string) => brasilApiGet<Ddd>(`/ddd/v1/${ddd}`);
