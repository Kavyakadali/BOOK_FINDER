#  Book Finder

A modern, responsive React application for searching and discovering books using the Open Library API. Features infinite scrolling, multiple search types, and detailed book information.

##  Features

- Multiple Search Types: Search by title, author, or subject
- Infinite Scroll: Automatically loads more books as you scroll
- Responsive Design: Optimized for mobile, tablet, and desktop
- Book Details Modal: View comprehensive information about each book
- Real-time Search: Search with Enter key or click
- Beautiful UI: Gradient background with smooth animations

##  Technologies Used

- React (with TypeScript)
- Lucide React - Icon library
- Open Library API - Book data source
- Tailwind CSS - Styling
- Intersection Observer API - Infinite scroll implementation

##  Project Structure

```
src/
├── api/
│   └── books.ts           # API functions and types
├── components/
│   ├── BookCard.tsx       # Individual book card component
│   ├── BookModal.tsx      # Book details modal
│   └── Loader.tsx         # Loading spinner component
└── pages/
    └── BookFinder.tsx     # Main application page
```

##  API Reference


##  Usage

### Basic Search

1. Select search type (Title, Author, or Subject)
2. Enter your search term
3. Press Enter or click Search button
4. Scroll to load more results automatically

### View Book Details

Click on any book card to open a modal with detailed information including:
- Full title and authors
- Publication year
- Available languages
- Cover image (if available)

##  API Endpoint

The application uses the Open Library Search API:

```
https://openlibrary.org/search.json?{param}={query}&limit={limit}&offset={offset}
```

Parameters:
- `title` - Search by book title
- `author` - Search by author name
- `subject` - Search by subject/genre


### BookFinder (Main Component)

State Management:
- `query` - Current search input
- `activeQuery` - Active search term
- `type` - Search type (title/author/subject)
- `books` - Array of loaded books
- `page` - Current pagination offset
- `total` - Total number of results
- `loading` - Initial loading state
- `loadingMore` - Loading more results state
- `selectedBook` - Currently selected book for modal

Key Features:
- Infinite scroll using Intersection Observer
- Loads 10 books at a time
- Default search for "fiction" on load
- Sticky header for easy access to search

##  Infinite Scroll Implementation

The app uses the Intersection Observer API to detect when the user reaches the bottom of the page:

```typescript
useEffect(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting && !loading && !loadingMore) {
        if (books.length < total) loadBooks(false);
      }
    },
    { threshold: 1 }
  );
  // ...
}, [books, total, loading, loadingMore]);
```

##  Error Handling

- Network errors display user-friendly messages
- Failed API calls show error banner
- Empty results show "No books found" message

##  Styling

Built with Tailwind CSS featuring:
- Gradient backgrounds (`from-blue-50 via-indigo-50 to-purple-50`)
- Smooth hover effects on cards and buttons
- Responsive grid layouts
- Shadow and border utilities for depth

##  License

This project uses the Open Library API, which is open and free to use.

##  Contributing

Feel free to submit issues and enhancement requests!

##  Support

For questions or issues, please refer to the [Open Library API documentation](https://openlibrary.org/developers/api).

---

Finally Done with React and Open Library API
