import { continueWatching, topRating, trending, newRelease } from "./movies";

const item = (title, file, extra = {}) => ({
  title,
  image: `/images/${file}.jpg`,
  ...extra,
});

const premium = newRelease.map((movie) => ({ ...movie, badge: "premium" }));

export const seriesPage = {
  hero: {
    title: "Happiness",
    image: "/images/hero-series.jpg",
    description:
      "Mengisahkan tentang kelompok orang yang berjuang untuk bertahan hidup di dalam sebuah gedung apartemen yang penuh dengan zombie.",
  },
  rows: [
    {
      title: "Melanjutkan Tonton Series",
      wide: true,
      movies: [
        item("Alice in Borderland", "continue-alice", {
          rating: "4.5",
          badge: "new",
        }),
        item("My Perfect Stranger", "continue-stranger", {
          rating: "4.6",
          badge: "new",
        }),
        item("All of Us Are Dead", "hover-all-of-us-are-dead", {
          rating: "4.2",
          badge: "new",
        }),
        item("Ted Lasso", "continue-ted-lasso", {
          rating: "4.6",
          badge: "new",
        }),
      ],
    },
    { title: "Series Persembahan Chill", movies: premium },
    { title: "Top Rating Series Hari ini", movies: topRating },
    { title: "Series Trending", movies: trending },
    { title: "Rilis Baru", movies: newRelease },
  ],
};

export const filmPage = {
  hero: {
    title: "Avatar",
    image: "/images/hero-film.jpg",
    description:
      "Di planet Pandora, manusia dan bangsa Na'vi berseteru memperebutkan sumber daya, sementara para Na'vi bersatu melindungi tanah mereka.",
  },
  rows: [
    { title: "Melanjutkan Tonton Film", wide: true, movies: continueWatching },
    { title: "Film Persembahan Chill", movies: premium },
    { title: "Top Rating Film Hari ini", movies: topRating },
    { title: "Film Trending", movies: trending },
    { title: "Rilis Baru", movies: newRelease },
  ],
};
