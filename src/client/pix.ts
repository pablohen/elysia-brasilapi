import { brasilApiGet } from "./http";
import type { PixParticipant } from "../types/pix";

export const listPixParticipants = () =>
  brasilApiGet<PixParticipant[]>("/pix/v1/participants");
