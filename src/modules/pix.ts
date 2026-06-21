import { Elysia } from "elysia";
import { listPixParticipants } from "../client/pix";

export const pix = new Elysia({ prefix: "/pix", name: "pix" }).get(
  "/v1/participants",
  () => listPixParticipants(),
);
