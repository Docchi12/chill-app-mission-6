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

function HomePage() {
  return (
    <div className="min-h-screen bg-[#181A1C] text-white">
      <Navbar />
      <Hero />
      <main className="space-y-8 py-8 md:space-y-12">
        <MovieRow
          title="Melanjutkan Tonton Film"
          movies={continueWatching}
          wide
        />
        <MovieRow
          title="Top Rating Film dan Series Hari ini"
          movies={topRating}
        />
        <MovieRow title="Film Trending" movies={trending} />
        <MovieRow title="Rilis Baru" movies={newRelease} />
      </main>
      <Footer />
    </div>
  );
}

export default HomePage;
