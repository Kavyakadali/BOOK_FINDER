import { BookOpen } from "lucide-react";
import type { Book } from "../api/books";

interface BookCardProps {
  book: Book;
  onClick: () => void;
}

const BookCard: React.FC<BookCardProps> = ({ book, onClick }) => {
  const cover = book.cover_i
    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
    : null;

  return (
    <div
      onClick={onClick}
      className="cursor-pointer bg-white rounded-xl shadow-md hover:shadow-lg hover:-translate-y-1 transition-all overflow-hidden"
    >
      <div className="aspect-[2/3] bg-gray-100 relative">
        {cover ? (
          <img
            src={cover}
            alt={book.title}
            className="w-full h-full object-cover"
            onError={(e) =>
              ((e.target as HTMLImageElement).style.display = "none")
            }
          />
        ) : (
          <div className="flex items-center justify-center h-full text-gray-400">
            <BookOpen className="w-12 h-12" />
          </div>
        )}
      </div>
      <div className="p-3">
        <h3 className="font-semibold text-gray-800 text-sm line-clamp-2">
          {book.title}
        </h3>
        <p className="text-xs text-gray-600 line-clamp-1">
          {book.author_name?.join(", ") || "Unknown"}
        </p>
      </div>
    </div>
  );
};

export default BookCard;
