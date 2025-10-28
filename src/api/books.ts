export interface Book {
  key: string;
  title: string;
  author_name?: string[];
  cover_i?: number;
  first_publish_year?: number;
  language?: string[];
}

export interface BooksResponse {
  numFound: number;
  docs: Book[];
}

export const fetchBooksPage = async (
  query: string,
  type: "title" | "author" | "subject" = "title",
  offset = 0,
  limit = 20
): Promise<BooksResponse> => {
  const param =
    type === "author" ? "author" : type === "subject" ? "subject" : "title";

  const res = await fetch(
    `https://openlibrary.org/search.json?${param}=${encodeURIComponent(
      query
    )}&limit=${limit}&offset=${offset}`
  );

  if (!res.ok) throw new Error("Failed to fetch books");
  return res.json();
};
