import type { Bank } from "../types/banks";
import { brasilApiGet } from "./http";

export const listBanks = () => brasilApiGet<Bank[]>("/banks/v1");

export const getBank = (code: number) => brasilApiGet<Bank>(`/banks/v1/${code}`);
