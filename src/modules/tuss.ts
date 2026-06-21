import { Elysia, t } from "elysia";
import {
  autocompleteTuss,
  getTuss,
  listTuss,
  searchTuss,
} from "../client/tuss";

const matchSchema = t.Union([t.Literal("prefix"), t.Literal("exact")]);
const sortSchema = t.Union([t.Literal("tuss"), t.Literal("name")]);
const orderSchema = t.Union([t.Literal("asc"), t.Literal("desc")]);

export const tuss = new Elysia({ prefix: "/tuss", name: "tuss" })
  .get(
    "/v1",
    ({ query }) => listTuss(query),
    {
      query: t.Object({
        name: t.Optional(t.String()),
        tuss: t.Optional(t.String()),
        limit: t.Optional(t.Numeric({ minimum: 1 })),
        offset: t.Optional(t.Numeric({ minimum: 0 })),
      }),
    },
  )
  .get(
    "/v1/search",
    ({ query }) => searchTuss(query),
    {
      query: t.Object({
        q: t.Optional(t.String()),
        name: t.Optional(t.String()),
        tuss: t.Optional(t.String()),
        match: t.Optional(matchSchema),
        sort: t.Optional(sortSchema),
        order: t.Optional(orderSchema),
        fields: t.Optional(t.String()),
        limit: t.Optional(t.Numeric({ minimum: 1 })),
        offset: t.Optional(t.Numeric({ minimum: 0 })),
      }),
    },
  )
  .get(
    "/v1/autocomplete",
    ({ query }) => autocompleteTuss(query),
    {
      query: t.Object({
        q: t.Optional(t.String()),
        name: t.Optional(t.String()),
        tuss: t.Optional(t.String()),
        limit: t.Optional(t.Numeric({ minimum: 1, maximum: 20 })),
      }),
    },
  )
  .get(
    "/v1/:tuss",
    ({ params: { tuss: tussCode } }) => getTuss(tussCode),
    {
      params: t.Object({
        tuss: t.String({ pattern: "^\\d+$" }),
      }),
    },
  );
