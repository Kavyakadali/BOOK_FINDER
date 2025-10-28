import { X, User, Calendar, Globe } from "lucide-react";
import type { Book } from "../api/books";

interface BookModalProps {
  book: Book;
  onClose: () => void;
}

const BookModal: React.FC<BookModalProps> = ({ book, onClose }) => {
  const cover = book.cover_i
    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg`
    : null;

  return (
    <div
      className="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-xl p-6 max-w-3xl w-full shadow-2xl overflow-y-auto max-h-[90vh]"
      >
        <div className="flex justify-between items-center border-b pb-3 mb-4">
          <h2 className="text-xl font-bold text-gray-900">{book.title}</h2>
          <button onClick={onClose}>
            <X className="w-6 h-6 text-gray-500 hover:text-gray-700" />
          </button>
        </div>
        <div className="flex flex-col md:flex-row gap-6">
          {cover && (
            <img src={cover} alt={book.title} className="w-48 h-auto rounded" />
          )}
          <div className="space-y-3 text-gray-700">
            {book.author_name && (
              <p className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>{book.author_name.join(", ")}</span>
              </p>
            )}
            {book.first_publish_year && (
              <p className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>First published: {book.first_publish_year}</span>
              </p>
            )}
            {book.language && (
              <p className="flex items-center gap-2">
                <Globe className="w-4 h-4" />
                <span>Languages: {book.language.join(", ").toUpperCase()}</span>
              </p>
            )}
            {book.key && (
              <a
                href={`https://openlibrary.org${book.key}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-3 bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
              >
                View on Open Library
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookModal;
