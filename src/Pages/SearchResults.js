import { useEffect, useState } from "react";
import { fetchBooks } from "../services/bookService";
import "./SearchResults.css";
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const SearchResults = () => {
  const navigate = useNavigate();
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);

  const location = useLocation();

  const query =
    new URLSearchParams(location.search).get("q");

  useEffect(() => {
    const getBooks = async () => {
      setLoading(true);

      const data = await fetchBooks(
        query || "atomic habits"
      );

      setBooks(data);

      setLoading(false);
    };

    getBooks();
  }, [query]);

  return (
    <div className="search-results">
      <h1>Search Results</h1>

      <p>Total Books: {books.length}</p>

      {loading && <h2>🔍 Searching books...</h2>}

      {!loading && (
        <div className="results-grid">
        {books.map((book, index) => (
  <div
    key={index}
    className="result-card"
    onClick={() =>
      navigate("/book-details", {
        state: book,
      })
    }
  >
              <img
                src={
                  book.cover_i
                    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg`
                    : "https://via.placeholder.com/150"
                }
                alt={book.title}
              />

              <h3>{book.title}</h3>

              <p>
                {book.author_name?.join(", ")}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchResults;