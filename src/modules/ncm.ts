import { Elysia, t } from "elysia";
import { getNcm, listNcms } from "../client/ncm";

export const ncm = new Elysia({ prefix: "/ncm", name: "ncm" })
  .get(
    "/v1",
    ({ query }) => listNcms(query),
    {
      query: t.Object({
        search: t.Optional(t.String({ minLength: 1 })),
      }),
    },
  )
  .get(
    "/v1/:code",
    ({ params: { code } }) => getNcm(code),
    {
      params: t.Object({
        code: t.String({ minLength: 1 }),
      }),
    },
  );
