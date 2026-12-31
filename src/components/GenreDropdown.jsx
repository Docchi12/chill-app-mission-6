import { useState } from "react";

const genres = [
  "Aksi",
  "Anak-anak",
  "Anime",
  "Britania",
  "Drama",
  "Fantasi Ilmiah & Fantasi",
  "Kejahatan",
  "KDrama",
  "Komedi",
  "Petualangan",
  "Perang",
  "Romantis",
  "Sains & Alam",
  "Thriller",
];

function GenreDropdown() {
  const [open, setOpen] = useState(false);

  return (
    <div className="text-xs md:text-sm">
      <button
        onClick={() => setOpen(!open)}
        className="rounded bg-header px-4 py-2"
      >
        Genre {open ? "▴" : "▾"}
      </button>
      {open && (
        <ul className="mt-1 grid w-72 grid-cols-2 rounded bg-paper p-2">
          {genres.map((genre) => (
            <li key={genre} className="cursor-pointer px-2 py-1 hover:bg-extra">
              {genre}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default GenreDropdown;
