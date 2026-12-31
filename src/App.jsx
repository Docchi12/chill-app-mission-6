import { useState } from "react";
import { Routes, Route } from "react-router";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import HomePage from "./pages/HomePage";

function App() {
  const [myList, setMyList] = useState([]);

  // CREATE
  const addMovie = (movie) => {
    setMyList((list) =>
      list.some((item) => item.id === movie.title)
        ? list
        : [...list, { ...movie, id: movie.title }],
    );
  };

  // UPDATE
  const updateMovie = (id, changes) => {
    setMyList((list) =>
      list.map((item) => (item.id === id ? { ...item, ...changes } : item)),
    );
  };

  // DELETE
  const deleteMovie = (id) => {
    setMyList((list) => list.filter((item) => item.id !== id));
  };

  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route
        path="/home"
        element={
          <HomePage
            myList={myList}
            onAdd={addMovie}
            onUpdate={updateMovie}
            onDelete={deleteMovie}
          />
        }
      />
    </Routes>
  );
}

export default App;
