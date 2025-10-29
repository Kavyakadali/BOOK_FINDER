import { useState, useEffect, useRef } from "react";
import { Search } from "lucide-react";
import BookModal from "../components/BookModal";
import Loader from "../components/Loader";
import BookCard from "../components/BookCard";
import { fetchBooksPage, type Book } from "../api/books";

const BookFinder: React.FC = () => {
  const defaultQuery = "fiction";
  const [query, setQuery] = useState("");
  const [activeQuery, setActiveQuery] = useState(defaultQuery);
  const [type, setType] = useState<"title" | "author" | "subject">("title");
  const [books, setBooks] = useState<Book[]>([]);
  const [page, setPage] = useState(0);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const observerRef = useRef<HTMLDivElement | null>(null);

  // Fetch books (either for search or default query)
  const loadBooks = async (reset: boolean = true) => {
    try {
      if (reset) {
        setLoading(true);
        setBooks([]);
        setPage(0);
        setError(null); // Clear error on new search
      } else {
        setLoadingMore(true);
      }

      const offset = reset ? 0 : page + 10; // 🔹 load 10 at a time
      const data = await fetchBooksPage(activeQuery, type, offset, 10); // limit=10
      setTotal(data.numFound);

      if (reset) setBooks(data.docs);
      else setBooks((prev) => [...prev, ...data.docs]);

      setPage(offset);
      setError(null); // Clear error on success
    } catch (err) {
      setError("Failed to fetch books");
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  // Handle search click
  const handleSearch = () => {
    if (!query.trim()) return;
    setActiveQuery(query);
  };

  // Fetch when search type or query changes
  useEffect(() => {
    loadBooks(true);
  }, [activeQuery, type]);

  // Infinite Scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !loading && !loadingMore) {
          if (books.length < total) loadBooks(false);
        }
      },
      { threshold: 1 }
    );

    const ref = observerRef.current;
    if (ref) observer.observe(ref);
    return () => {
      if (ref) observer.unobserve(ref);
    };
  }, [books, total, loading, loadingMore]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 py-4 sm:py-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-indigo-700 mb-3 sm:mb-4 text-center sm:text-left">
            📚 Book Finder
          </h1>
          <div className="flex flex-col sm:flex-row gap-2 w-full">
            <select
              value={type}
              onChange={(e) =>
                setType(e.target.value as "title" | "author" | "subject")
              }
              className="border border-gray-300 rounded-lg px-3 py-2 w-full sm:w-40"
            >
              <option value="title">Title</option>
              <option value="author">Author</option>
              <option value="subject">Subject</option>
            </select>
            <div className="flex gap-2 w-full sm:flex-1">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search books..."
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                className="border border-gray-300 rounded-lg px-3 py-2 flex-1"
              />
              <button
                onClick={handleSearch}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <Search className="w-4 h-4" />
                <span className="hidden lg:block">Search</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-7xl mx-auto px-2 py-8">
        {error && (
          <div className="bg-red-100 text-red-600 p-3 rounded mb-4">
            {error}
          </div>
        )}

        {loading && <Loader text="Loading books..." />}

        {!loading && books.length === 0 && !error && (
          <p className="text-center text-gray-600 mt-10">
            No books found. Try another search term!
          </p>
        )}

        {/* Book Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {books.map((book, i) => (
            <BookCard
              key={i}
              book={book}
              onClick={() => setSelectedBook(book)}
            />
          ))}
        </div>

        {/* Infinite Scroll Trigger */}
        <div ref={observerRef} className="flex justify-center py-8">
          {loadingMore && <Loader text="Loading more books..." />}
          {!loadingMore && books.length >= total && books.length > 0 && (
            <p className="text-gray-500">🎉 You've reached the end!</p>
          )}
        </div>
      </main>

      {/* Book Details Modal */}
      {selectedBook && (
        <BookModal book={selectedBook} onClose={() => setSelectedBook(null)} />
      )}
    </div>
  );
};

export default BookFinder;
