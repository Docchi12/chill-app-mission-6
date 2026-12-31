import MovieCard from "./MovieCard";

const arrow =
  "absolute top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-neutral-800 md:flex";

function MovieRow({ title, movies, wide = false, onAdd }) {
  return (
    <section className="px-4 md:px-16">
      <h2 className="mb-3 text-base font-bold md:mb-5 md:text-2xl">{title}</h2>
      <div className="relative">
        <div
          className={`flex gap-3 overflow-x-auto md:grid md:gap-5 md:overflow-visible ${wide ? "md:grid-cols-4" : "md:grid-cols-5"}`}
        >
          {movies.map((movie) => (
            <MovieCard
              key={movie.id ?? movie.title}
              {...movie}
              wide={wide}
              onAdd={onAdd}
            />
          ))}
        </div>
        <button aria-label="Sebelumnya" className={`${arrow} -left-5`}>
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
        </button>
        <button aria-label="Berikutnya" className={`${arrow} -right-5`}>
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </section>
  );
}

export default MovieRow;
