import { Elysia, t } from "elysia";
import { getIsbn } from "../client/isbn";

export const isbn = new Elysia({ prefix: "/isbn", name: "isbn" }).get(
  "/v1/:isbn",
  ({ params: { isbn: isbnCode } }) => getIsbn(isbnCode),
  {
    params: t.Object({
      isbn: t.String({ minLength: 10, maxLength: 17 }),
    }),
  },
);
