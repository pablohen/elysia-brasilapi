import { brasilApiGet } from "./http";
import type { RegistroBr } from "../types/registrobr";

export const getRegistroBr = (domain: string) =>
  brasilApiGet<RegistroBr>(`/registrobr/v1/${domain}`);
