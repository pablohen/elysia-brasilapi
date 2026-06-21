import { brasilApiGet } from "./http";
import type { Isbn } from "../types/isbn";

export const getIsbn = (isbn: string) =>
  brasilApiGet<Isbn>(`/isbn/v1/${isbn}`);
