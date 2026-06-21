import type { RegistroBr } from "../types/registrobr";
import { brasilApiGet } from "./http";

export const getRegistroBr = (domain: string) =>
  brasilApiGet<RegistroBr>(`/registrobr/v1/${domain}`);
