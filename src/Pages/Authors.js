import "./Authors.css";
const Authors = () => {
  const authors = [
    "James Clear",
    "J.K. Rowling",
    "Paulo Coelho",
    "Robert C. Martin"
  ];

  return (
    <div className="authors-page">
      <h1>Popular Authors</h1>

      {authors.map((author, index) => (
        <div key={index} className="author-card">
          {author}
        </div>
      ))}
    </div>
  );
};

export default Authors;