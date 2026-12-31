const img = (name) => `/images/${name}.jpg`;

const movie = (title, file, extra = {}) => ({
  title,
  image: img(file),
  ...extra,
});

const allOfUs = movie("All of Us Are Dead", "all-of-us-are-dead", {
  hover: img("hover-all-of-us-are-dead"),
});

export const continueWatching = [
  movie("Don't Look Up", "continue-dont-look-up", { rating: "4.5" }),
  movie("The Batman", "continue-batman", { rating: "4.2" }),
  movie("Blue Lock", "continue-blue-lock", { rating: "4.6", badge: "new" }),
  movie("A Man Called Otto", "continue-otto", { rating: "4.4" }),
];

export const topRating = [
  movie("Suzume", "suzume", { badge: "new" }),
  movie("Jurassic World", "jurassic-world"),
  movie("Sonic", "sonic"),
  allOfUs,
  movie("Big Hero 6", "big-hero-6", { badge: "top" }),
];

export const trending = [
  movie("The Tomorrow War", "tomorrow-war", { badge: "top" }),
  movie("Quantumania", "quantumania", { badge: "top" }),
  movie("Guardians of the Galaxy", "guardians", { badge: "top" }),
  movie("A Man Called Otto", "otto", { badge: "top" }),
  movie("The Little Mermaid", "little-mermaid", { badge: "top" }),
];

export const newRelease = [
  movie("The Little Mermaid", "little-mermaid", { badge: "top" }),
  movie("Duty After School", "duty-after-school", { badge: "new" }),
  movie("Big Hero 6", "big-hero-6", { badge: "top" }),
  { ...allOfUs, badge: "new" },
  movie("Missing", "missing"),
];

const saved = (title, file, badge) => movie(title, file, { id: title, badge });

export const myListData = [
  saved("All of Us Are Dead", "all-of-us-are-dead", "new"),
  saved("Baymax!", "baymax"),
  saved("My Hero Academia", "my-hero-academia", "new"),
  saved("Blue Lock", "blue-lock", "new"),
  saved("Ted Lasso", "ted-lasso", "new"),
  saved("Duty After School", "duty-after-school", "new"),
  saved("Suzume", "suzume", "top"),
  saved("Guardians of the Galaxy", "guardians", "top"),
  saved("Spider-Man", "spiderman"),
  saved("Sonic", "sonic"),
  saved("Megan", "megan"),
  saved("Dilan", "dilan"),
];
