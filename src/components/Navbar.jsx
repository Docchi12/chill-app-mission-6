import { useState } from "react";
import { Link } from "react-router";
import Logo from "./Logo";

const menus = [
  { label: "Series", to: "/series" },
  { label: "Film", to: "/film" },
  { label: "Daftar Saya", to: "/daftar-saya" },
];

const profileMenus = [
  {
    label: "Profil Saya",
    icon: "/images/profile.png",
    to: "/home",
    color: "text-blue-500",
  },
  { label: "Ubah Premium", icon: "/images/star.png", to: "/home" },
  { label: "Keluar", icon: "/images/logout.png", to: "/" },
];

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="relative z-30 flex items-center justify-between bg-header px-4 py-3 md:px-16 md:py-5">
      <div className="flex items-center gap-4 md:gap-12">
        <Link to="/home">
          <img
            src="/images/logo-icon.png"
            alt="CHILL"
            className="h-5 w-auto md:hidden"
          />
        </Link>
        <Link to="/home">
          <div className="hidden md:block">
            <Logo />
          </div>
        </Link>
        <ul className="flex gap-4 text-xs md:gap-12 md:text-base">
          {menus.map((menu) => (
            <li key={menu.to}>
              <Link to={menu.to}>{menu.label}</Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative">
        <button
          onClick={() => setOpen(!open)}
          className="flex cursor-pointer items-center gap-2"
        >
          <img
            src="/images/avatar.png"
            alt="Profil"
            className="h-7 w-7 rounded-full md:h-10 md:w-10"
          />
          <img
            src="/images/chevron.png"
            alt=""
            className={`w-3 transition ${open ? "rotate-180" : ""}`}
          />
        </button>

        {open && (
          <div className="absolute right-0 top-full mt-2 w-40 rounded bg-header p-3 text-sm shadow-lg">
            {profileMenus.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className={`flex items-center gap-2 py-1.5 ${item.color ?? ""}`}
              >
                <img src={item.icon} alt="" className="h-4 w-4" />
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
