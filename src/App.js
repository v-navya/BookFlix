import { useState } from "react";

import Navbar from './Components/Navbar';
import Home from './Pages/Home';
import BookDetails from './Pages/BookDetails';
import Login from "./Pages/Login";
import MyLibrary from "./Pages/MyLibrary";
import Authors from "./Pages/Authors";
import SearchResults from "./Pages/SearchResults";

import { Routes, Route } from 'react-router-dom';

function App() {

  const [library, setLibrary] = useState([]);

  const addToLibrary = (book) => {
    setLibrary([...library, book]);
  };

  return (
    <div className="App">
      <Navbar />

      <div className="content">
        <Routes>

          <Route
            path="/"
            element={
              <Home
                library={library}
                addToLibrary={addToLibrary}
              />
            }
          />

          <Route
            path="/book-details"
            element={<BookDetails />}
          />

          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/mylibrary"
            element={<MyLibrary library={library} />}
          />

          <Route
            path="/authors"
            element={<Authors />}
          />
          <Route
            path="/search"
            element={<SearchResults />}
          />

        </Routes>
      </div>
    </div>
  );
}

export default App;