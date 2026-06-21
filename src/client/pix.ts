import type { PixParticipant } from "../types/pix";
import { brasilApiGet } from "./http";

export const listPixParticipants = () => brasilApiGet<PixParticipant[]>("/pix/v1/participants");
