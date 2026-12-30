const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-[#0d0f18] px-5 py-10">

      <div className="mx-auto max-w-7xl">

        <div className="flex flex-col items-center justify-between gap-5 md:flex-row">

          <div className="text-center md:text-left">
            <p className="text-2xl font-bold">
              Cine<span className="text-violet-400">Verse</span>
            </p>

            <p className="mt-2 text-sm text-gray-500">
              Твоят свят на киното.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-400">
            <a href="/" className="transition hover:text-violet-400">
              Начало
            </a>

            <a href="/movies" className="transition hover:text-violet-400">
              Филми
            </a>

            <a href="/series" className="transition hover:text-violet-400">
              Сериали
            </a>

            <a href="/favorites" className="transition hover:text-violet-400">
              Любими
            </a>
          </div>

          <p className="text-sm text-gray-500">
            © 2026 CineVerse
          </p>

        </div>

        <div className="mt-8 border-t border-white/10 pt-6 text-center">

          <p className="text-xs leading-relaxed text-gray-500">
            This product uses the TMDB API but is not endorsed or certified by TMDB.
          </p>

          <p className="mt-3 text-xs text-gray-600">
            Movie and TV show information provided by TMDB.
          </p>

        </div>

      </div>

    </footer>
  )
}

export default Footer