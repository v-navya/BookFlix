import "./MyLibrary.css";

const MyLibrary = ({ library }) => {
  return (
    <div className="library-page">
  <h1>My Library</h1>

  <div className="library-grid">
    {library.map((book, index) => (
      <div key={index} className="saved-book">
        <img src={book.image} alt={book.title} />

        <h3>{book.title}</h3>

        <p>{book.author}</p>

        <p>⭐ {book.rating}</p>
      </div>
    ))}
  </div>
</div>
  );
};

export default MyLibrary;