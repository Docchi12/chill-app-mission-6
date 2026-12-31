import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import GenreDropdown from "../components/GenreDropdown";
import MovieRow from "../components/MovieRow";
import Footer from "../components/Footer";

function CatalogPage({ hero, rows, onAdd }) {
  return (
    <div className="min-h-screen bg-header text-white">
      <Navbar />
      <Hero {...hero}>
        <GenreDropdown />
      </Hero>
      <main className="space-y-8 py-8 md:space-y-12">
        {rows.map((row) => (
          <MovieRow key={row.title} {...row} onAdd={onAdd} />
        ))}
      </main>
      <Footer />
    </div>
  );
}

export default CatalogPage;
