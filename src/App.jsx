import { useState } from "react";
import { Routes, Route } from "react-router";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import HomePage from "./pages/HomePage";
import DaftarSayaPage from "./pages/DaftarSayaPage";
import CatalogPage from "./pages/CatalogPage";
import Toast from "./components/Toast";
import { myListData } from "./data/movies";
import { seriesPage, filmPage } from "./data/pages";

function App() {
  const [myList, setMyList] = useState(myListData);
  const [toast, setToast] = useState(null);

  const notify = (message, type = "success") => setToast({ message, type });

  // CREATE
  const addMovie = (movie) => {
    if (myList.some((item) => item.id === movie.title)) {
      notify(`${movie.title} sudah ada di Daftar Saya`, "info");
      return;
    }
    setMyList([...myList, { ...movie, id: movie.title }]);
    notify(`${movie.title} ditambahkan`);
  };

  // UPDATE
  const updateMovie = (id, changes) => {
    setMyList(
      myList.map((item) => (item.id === id ? { ...item, ...changes } : item)),
    );
    notify("Perubahan disimpan");
  };

  // DELETE
  const deleteMovie = (id) => {
    setMyList(myList.filter((item) => item.id !== id));
    notify("Film dihapus dari Daftar Saya", "danger");
  };

  return (
    <>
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
        <Route
          path="/daftar-saya"
          element={
            <DaftarSayaPage
              myList={myList}
              onUpdate={updateMovie}
              onDelete={deleteMovie}
            />
          }
        />
        <Route
          path="/series"
          element={
            <CatalogPage key="series" {...seriesPage} onAdd={addMovie} />
          }
        />
        <Route
          path="/film"
          element={<CatalogPage key="film" {...filmPage} onAdd={addMovie} />}
        />
      </Routes>
      <Toast toast={toast} onClose={setToast} />
    </>
  );
}

export default App;
