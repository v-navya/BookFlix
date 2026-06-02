import "./BookCard.css";
import { Link } from "react-router-dom";

function BookCard(props) {
  return (
    <div className="book-card">

      <Link
        to="/book-details"
        style={{ textDecoration: "none", color: "inherit" }}
      >
        <img
          src={props.image}
          alt={props.title}
          className="book-image"
        />

        <h3>{props.title}</h3>

        <p className="author">{props.author}</p>

        <p className="rating">⭐ {props.rating}</p>
      </Link>

      <button
        className="fav-btn"
        onClick={() => props.addToLibrary(props)}
      >
        ❤️ Add to Library
      </button>

    </div>
  );
}

export default BookCard;