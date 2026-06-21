export interface Isbn {
  isbn: string;
  title: string;
  subtitle: string | null;
  authors: string[];
  publisher: string;
  synopsis: string;
  dimensions: {
    width: number;
    height: number;
    unit: string;
  };
  year: number;
  format: string;
  page_count: number;
  subjects: string[];
  location: string;
  retail_price: string;
  cover_url: string;
  provider: string;
}
