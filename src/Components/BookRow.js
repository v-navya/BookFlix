
import "./BookRow.css";
import BookCard from "./BookCard";

const BookRow = ({ title, books, addToLibrary }) => {
  return (
    <div className="book-row-section">
      <h2>{title}</h2>

      <div className="book-row">
        {books.map((book) => (
          <BookCard
            key={book.id}
            image={book.image}
            title={book.title}
            author={book.author}
            rating={book.rating}
            addToLibrary={addToLibrary}
          />
        ))}
      </div>
    </div>
  );
};

export default BookRow;