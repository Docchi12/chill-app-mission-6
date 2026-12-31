import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import MovieRow from "../components/MovieRow";
import {
  continueWatching,
  topRating,
  trending,
  newRelease,
} from "../data/movies";
import Footer from "../components/Footer";
import MyList from "../components/MyList";

function HomePage({ myList, onAdd, onUpdate, onDelete }) {
  return (
    <div className="min-h-screen bg-header text-white">
      <Navbar />
      <Hero />
      <main className="space-y-8 py-8 md:space-y-12">
        <MyList movies={myList} onUpdate={onUpdate} onDelete={onDelete} />
        <MovieRow
          title="Melanjutkan Tonton Film"
          movies={continueWatching}
          onAdd={onAdd}
          wide
        />
        <MovieRow
          title="Top Rating Film dan Series Hari ini"
          movies={topRating}
          onAdd={onAdd}
        />
        <MovieRow title="Film Trending" movies={trending} onAdd={onAdd} />
        <MovieRow title="Rilis Baru" movies={newRelease} onAdd={onAdd} />
      </main>
      <Footer />
    </div>
  );
}

export default HomePage;
