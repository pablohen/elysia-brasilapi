export interface ErrorMessage {
  message: string;
  type?: string;
  name?: string;
}

export type QueryParams = Record<
  string,
  string | number | boolean | undefined | null
>;
