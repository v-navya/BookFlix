import { useState } from "react";
import BookRow from "../Components/BookRow";
import "./Home.css";
import { useNavigate } from "react-router-dom";

const Home = ({ library, addToLibrary }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const books = [
    {
      id: 1,
      image: "https://covers.openlibrary.org/b/id/10523338-L.jpg",
      title: "Atomic Habits",
      author: "James Clear",
      rating: "4.8",
    },
    {
      id: 2,
      image: "https://covers.openlibrary.org/b/id/8231996-L.jpg",
      title: "The Alchemist",
      author: "Paulo Coelho",
      rating: "4.7",
    },
    {
      id: 3,
      image: "https://covers.openlibrary.org/b/id/240726-L.jpg",
      title: "Rich Dad Poor Dad",
      author: "Robert Kiyosaki",
      rating: "4.6",
    },
  ];

  const fantasyBooks = [
    {
      id: 1,
      image: "https://covers.openlibrary.org/b/id/10521270-L.jpg",
      title: "Harry Potter",
      author: "J.K. Rowling",
      rating: "4.9",
    },
    {
      id: 2,
      image: "https://covers.openlibrary.org/b/id/8319256-L.jpg",
      title: "The Hobbit",
      author: "J.R.R. Tolkien",
      rating: "4.8",
    },
  ];

  const selfHelpBooks = [
    {
      id: 1,
      image: "https://covers.openlibrary.org/b/id/10523338-L.jpg",
      title: "Atomic Habits",
      author: "James Clear",
      rating: "4.8",
    },
    {
      id: 2,
      image: "https://covers.openlibrary.org/b/id/8231996-L.jpg",
      title: "The Power of Now",
      author: "Eckhart Tolle",
      rating: "4.7",
    },
  ];

  const technologyBooks = [
    {
      id: 1,
      image: "https://covers.openlibrary.org/b/id/240726-L.jpg",
      title: "Clean Code",
      author: "Robert C. Martin",
      rating: "4.8",
    },
    {
      id: 2,
      image: "https://covers.openlibrary.org/b/id/11153223-L.jpg",
      title: "Design Patterns",
      author: "Gang of Four",
      rating: "4.7",
    },
  ];

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="home">
      <h2>Discover Your Next Favorite Book</h2>

      <p>
        Personalized recommendations based on your reading habits,
        reviews, and interests.
      </p>

      <p>
        Your one-stop destination for all your reading needs.
      </p>

      <input
  type="text"
  placeholder="🔍 Search books, authors, genres..."
  className="search-bar"
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
  onKeyDown={(e) => {
    if (e.key === "Enter" && searchTerm.trim() !== "") {
      navigate(`/search?q=${searchTerm}`);
    }
  }}
/>

      

      <BookRow
        title="Trending Books"
        books={filteredBooks}
        addToLibrary={addToLibrary}
      />

      <BookRow
        title="Fantasy Picks"
        books={fantasyBooks}
        addToLibrary={addToLibrary}
      />

      <BookRow
        title="Self Help"
        books={selfHelpBooks}
        addToLibrary={addToLibrary}
      />

      <BookRow
        title="Technology"
        books={technologyBooks}
        addToLibrary={addToLibrary}
      />
    </div>
  );
};

export default Home;