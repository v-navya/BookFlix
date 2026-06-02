import "./BookDetails.css";
import { useState } from "react";
import { useLocation } from "react-router-dom";

const BookDetails = () => {
  const location = useLocation();
  const book = location.state;

  const [newReview, setNewReview] = useState("");

  const [reviews, setReviews] = useState([
    {
      user: "Navya",
      comment: "Very practical and easy to follow.",
      rating: 5,
    },
    {
      user: "Reader123",
      comment: "Helped me build better habits.",
      rating: 4,
    },
  ]);

  const handleReviewSubmit = () => {
    if (newReview.trim() === "") return;

    const review = {
      user: "Guest User",
      comment: newReview,
      rating: 5,
    };

    setReviews([...reviews, review]);
    setNewReview("");
  };

  const recommendedBooks = [
    {
      id: 1,
      title: "The Alchemist",
      author: "Paulo Coelho",
    },
    {
      id: 2,
      title: "Rich Dad Poor Dad",
      author: "Robert Kiyosaki",
    },
    {
      id: 3,
      title: "The Power of Now",
      author: "Eckhart Tolle",
    },
  ];

  return (
    <div className="book-details">
      <img
        className="details-cover"
        src={
          book?.cover_i
            ? `https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg`
            : "https://via.placeholder.com/200"
        }
        alt={book?.title}
      />

      <h1>{book?.title}</h1>

      <p className="book-info">
        Author: {book?.author_name?.join(", ")}
      </p>

      <p className="book-info">
        First Published: {book?.first_publish_year}
      </p>

      <textarea
        placeholder="Write your review..."
        value={newReview}
        onChange={(e) => setNewReview(e.target.value)}
      />

      <button
        className="submit-btn"
        onClick={handleReviewSubmit}
      >
        Submit Review
      </button>

      <h2 className="review-title">Reviews</h2>

      {reviews.map((review, index) => (
        <div key={index} className="review-card">
          <h4>{review.user}</h4>
          <p>{review.comment}</p>
          <p className="review-rating">
            ⭐ {review.rating}
          </p>
        </div>
      ))}

      <h2 className="review-title">
        You May Also Like
      </h2>

      <div className="recommendation-container">
        {recommendedBooks.map((book) => (
          <div
            key={book.id}
            className="recommendation-card"
          >
            <h3>{book.title}</h3>
            <p>{book.author}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BookDetails;