import { useState } from "react";
import Logo from "./Logo";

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
const helps = ["FAQ", "Kontak Kami", "Privasi", "Syarat & Ketentuan"];

function FooterMenu({ title, items, listClass }) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full justify-between py-1 font-bold md:pointer-events-none"
      >
        {title}
        <span className="md:hidden">{open ? "⌄" : "›"}</span>
      </button>
      <ul
        className={`mt-2 gap-x-10 gap-y-2 text-white/60 md:grid ${listClass} ${open ? "grid" : "hidden"}`}
      >
        {items.map((item) => (
          <li key={item}>
            <a href="#">{item}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Footer() {
  return (
    <footer className="flex flex-col gap-6 border-t border-white/20 px-4 py-6 text-sm md:flex-row md:justify-between md:px-16 md:py-10">
      <div className="flex flex-col items-start gap-2">
        <Logo />
        <p className="text-white/60">@2023 Chill All Rights Reserved.</p>
      </div>
      <FooterMenu
        title="Genre"
        items={genres}
        listClass="grid-cols-2 md:grid-cols-4"
      />
      <FooterMenu title="Bantuan" items={helps} listClass="grid-cols-1" />
    </footer>
  );
}

export default Footer;
