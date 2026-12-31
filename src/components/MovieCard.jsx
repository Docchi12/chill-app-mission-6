import { useState } from "react";

export function Badge({ type }) {
  if (type === "new") {
    return (
      <span className="absolute left-2 top-2 rounded-full bg-primary-800 px-2 py-0.5 text-[10px] font-semibold">
        Episode Baru
      </span>
    );
  }
  if (type === "top") {
    return (
      <span className="absolute right-2 top-0 rounded-bl bg-red-700 px-1.5 py-1 text-center text-[10px] font-semibold leading-tight">
        Top
        <br />
        10
      </span>
    );
  }
  if (type === "premium") {
    return (
      <span className="absolute left-2 top-2 rounded-full bg-yellow-600 px-2 py-0.5 text-[10px] font-semibold">
        Premium
      </span>
    );
  }
  return null;
}

const circle =
  "flex h-9 w-9 items-center justify-center rounded-full transition hover:scale-110";
const outlineCircle = `${circle} border border-white/40 hover:border-white hover:bg-white/20`;

// Isi card detail, dipakai oleh hover (desktop) dan pop-up (HP)
function MovieDetail({ image, onAdd }) {
  return (
    <>
      <img src={image} alt="" className="aspect-video w-full object-cover" />
      <div className="space-y-3 p-4">
        <div className="flex gap-2">
          <button
            aria-label="Putar"
            className={`${circle} bg-white text-black hover:bg-light`}
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          </button>
          <button
            aria-label="Tambah ke daftar"
            onClick={onAdd}
            className={outlineCircle}
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M5 12l5 5L20 7" />
            </svg>
          </button>
          <button aria-label="Detail" className={`${outlineCircle} ml-auto`}>
            <img src="/images/chevron.png" alt="" className="w-3" />
          </button>
        </div>
        <p className="text-xs">
          <span className="mr-2 rounded-full bg-neutral-600 px-2 py-1">
            13+
          </span>
          16 Episode
        </p>
        <div className="flex items-center justify-between text-[11px] text-white/70">
          <span>Misteri</span>
          <span>•</span>
          <span>Kriminal</span>
          <span>•</span>
          <span>Fantasi</span>
        </div>
      </div>
    </>
  );
}

function MovieCard({
  title,
  image,
  hover,
  badge,
  rating,
  wide = false,
  onAdd,
}) {
  const [open, setOpen] = useState(false);

  const add = () => {
    onAdd?.({ title, image, hover, badge });
    setOpen(false);
  };

  // pop-up hanya untuk layar HP
  const openOnMobile = () => {
    if (window.matchMedia("(max-width: 767px)").matches) setOpen(true);
  };

  return (
    <div
      onClick={openOnMobile}
      className={`group relative shrink-0 cursor-pointer md:w-auto ${wide ? "w-64" : "w-24"}`}
    >
      <img
        src={image}
        alt={title}
        className={`w-full rounded-lg object-cover ${wide ? "aspect-video" : "aspect-2/3"}`}
      />
      <Badge type={badge} />

      {wide && (
        <div className="absolute inset-x-0 bottom-0 flex justify-between gap-2 rounded-b-lg bg-linear-to-t from-black p-3 text-xs">
          <span className="font-semibold">{title}</span>
          <span className="shrink-0">★ {rating}/5</span>
        </div>
      )}

      {/* desktop: hover */}
      <div
        className={`absolute top-1/2 z-20 hidden -translate-y-1/2 overflow-hidden rounded-lg bg-header shadow-2xl shadow-black md:group-hover:block ${wide ? "-left-[5%] w-[110%]" : "-left-[20%] w-[140%]"}`}
      >
        <MovieDetail image={hover ?? image} onAdd={add} />
      </div>

      {/* HP: ketuk, tutup dengan ketuk area gelap */}
      {open && (
        <div
          onClick={(e) => {
            e.stopPropagation();
            setOpen(false);
          }}
          className="fixed inset-0 z-40 flex items-center justify-center bg-black/70 p-6 md:hidden"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xs overflow-hidden rounded-lg bg-header shadow-2xl shadow-black"
          >
            <MovieDetail image={hover ?? image} onAdd={add} />
          </div>
        </div>
      )}
    </div>
  );
}

export default MovieCard;
