import type { Isbn } from "../types/isbn";
import { brasilApiGet } from "./http";

export const getIsbn = (isbn: string) => brasilApiGet<Isbn>(`/isbn/v1/${isbn}`);
