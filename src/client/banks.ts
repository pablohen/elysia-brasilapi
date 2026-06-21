import { brasilApiGet } from "./http";
import type { Bank } from "../types/banks";

export const listBanks = () => brasilApiGet<Bank[]>("/banks/v1");

export const getBank = (code: number) =>
  brasilApiGet<Bank>(`/banks/v1/${code}`);
