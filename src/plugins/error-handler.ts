import { Elysia } from "elysia";
import { BrasilApiError } from "../client/http";

export const errorHandler = new Elysia({ name: "error-handler" }).onError(
  { as: "global" },
  ({ error, set }) => {
    if (error instanceof BrasilApiError) {
      set.status = error.status;
      return error.body;
    }
  },
);
