function Hero({
  title = "Duty After School",
  description = "Sebuah benda tak dikenal mengambil alih dunia. Dalam keputusasaan, Departemen Pertahanan mulai merekrut lebih banyak tentara, termasuk siswa sekolah menengah. Mereka pun segera menjadi pejuang garis depan dalam perang.",
  image = "/images/hero.jpg",
  children,
}) {
  return (
    <header
      className="relative h-64 bg-cover bg-center md:h-[600px]"
      style={{ backgroundImage: `url(${image})` }}
    >
      <div className="absolute inset-0 bg-linear-to-t from-header to-transparent" />
      <div className="absolute left-4 top-4 z-20 md:left-16">{children}</div>
      <div className="absolute inset-x-0 bottom-0 px-4 pb-4 md:px-16 md:pb-10">
        <h1 className="text-2xl font-bold md:text-5xl">{title}</h1>
        <p className="mt-2 line-clamp-2 max-w-xl text-xs md:line-clamp-none md:text-base">
          {description}
        </p>

        <div className="mt-3 flex items-center gap-2 text-xs md:mt-6 md:text-base">
          <button className="rounded-full bg-primary-800 px-4 py-1.5 font-semibold">
            Mulai
          </button>
          <button className="flex items-center gap-2 rounded-full bg-neutral-800 px-4 py-1.5 font-semibold">
            <img src="/images/info.png" alt="" className="h-4 w-4" />
            Selengkapnya
          </button>
          <span className="rounded-full border border-white/40 px-3 py-1.5">
            18+
          </span>
          <button
            aria-label="Suara"
            className="ml-auto rounded-full border border-white/40 p-2"
          >
            <img src="/images/mute.png" alt="" className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Hero;
