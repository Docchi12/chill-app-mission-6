import { useState } from "react";
import { Badge } from "./MovieCard";

function MyListCard({ movie, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(movie.title);
  const [badge, setBadge] = useState(movie.badge ?? "");

  const startEdit = () => {
    setTitle(movie.title);
    setBadge(movie.badge ?? "");
    setEditing(true);
  };

  const save = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onUpdate(movie.id, { title: title.trim(), badge });
    setEditing(false);
  };

  return (
    <div>
      <div className="relative">
        <img
          src={movie.image}
          alt={movie.title}
          className="aspect-2/3 w-full rounded-lg object-cover"
        />
        <Badge type={movie.badge} />
      </div>

      {editing ? (
        <form onSubmit={save} className="mt-2 space-y-2 text-xs">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            aria-label="Judul film"
            className="w-full rounded border border-white/25 bg-paper px-2 py-1"
          />
          <select
            value={badge}
            onChange={(e) => setBadge(e.target.value)}
            aria-label="Label film"
            className="w-full rounded border border-white/25 bg-paper px-2 py-1"
          >
            <option value="">Tanpa label</option>
            <option value="new">Episode Baru</option>
            <option value="top">Top 10</option>
            <option value="premium">Premium</option>
          </select>
          <div className="flex gap-1">
            <button
              type="submit"
              className="flex-1 rounded-full bg-primary-800 py-1 font-bold"
            >
              Simpan
            </button>
            <button
              type="button"
              onClick={() => setEditing(false)}
              className="flex-1 rounded-full bg-extra py-1"
            >
              Batal
            </button>
          </div>
        </form>
      ) : (
        <div className="mt-2 text-xs">
          <p className="truncate font-bold">{movie.title}</p>
          <div className="mt-1 flex gap-1">
            <button
              onClick={startEdit}
              className="flex-1 rounded-full bg-extra py-1"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(movie.id)}
              className="flex-1 rounded-full border border-red-500 py-1 text-red-400"
            >
              Hapus
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function MyList({ movies, onUpdate, onDelete }) {
  return (
    <section className="px-4 md:px-16">
      <h2 className="mb-3 text-base font-bold md:mb-5 md:text-2xl">
        Daftar Saya
      </h2>
      {movies.length === 0 ? (
        <p className="text-sm text-white/60">
          Daftar Saya masih kosong. Tambahkan film dengan tombol ✓.
        </p>
      ) : (
        <div className="grid grid-cols-3 gap-3 md:grid-cols-6 md:gap-5">
          {movies.map((movie) => (
            <MyListCard
              key={movie.id}
              movie={movie}
              onUpdate={onUpdate}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default MyList;
