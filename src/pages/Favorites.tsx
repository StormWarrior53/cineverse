import { Link } from 'react-router-dom'

import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'

import MovieCard from '../components/MovieCard'
import { useFavorites } from '../hooks/useFavorites'

const Favorites = () => {
  const { favorites } = useFavorites()

  return (
    <main className="min-h-screen bg-[#090b13] px-5 py-12 text-white md:px-10">

      <div className="mx-auto max-w-7xl">

        <p className="mb-3 text-sm font-bold uppercase tracking-[0.3em] text-violet-400">
          CineVerse Collection
        </p>

        <h1 className="mb-4 text-4xl font-black md:text-5xl">
          Любими филми
        </h1>

        <p className="mb-10 text-gray-400">
          Твоята лична колекция от любими заглавия.
        </p>

        {favorites.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#141622] px-5 py-20 text-center">

            <FavoriteBorderIcon
              sx={{
                fontSize: 65,
                color: '#8b5cf6',
                mb: 3,
              }}
            />

            <h2 className="mb-3 text-2xl font-bold">
              Все още нямаш любими филми
            </h2>

            <p className="mb-7 max-w-md text-gray-400">
              Разгледай каталога и добави филмите,
              които искаш да запазиш тук.
            </p>

            <Link
              to="/movies"
              className="rounded-xl bg-violet-600 px-6 py-3 font-bold transition hover:bg-violet-500"
            >
              Разгледай филмите
            </Link>

          </div>
        ) : (
          <>
            <p className="mb-6 text-sm text-gray-400">
              Общо любими филми: {favorites.length}
            </p>

            <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
              {favorites.map((movie) => (
                <MovieCard
                  key={movie.id}
                  id={movie.id}
                  title={movie.title}
                  detailsPath={
                    movie.mediaType === 'tv'
                      ? `/series/${movie.id}`
                      : `/movies/${movie.id}`
                  }
                  mediaType={movie.mediaType}
                  year={
                    movie.release_date?.slice(0, 4) || 'Няма данни'
                  }
                  genre="Любим филм"
                  rating={movie.vote_average.toFixed(1)}
                  color="from-violet-900 to-indigo-950"
                  posterUrl={
                    movie.poster_path
                      ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                      : null
                  }
                  movie={movie}
                />
              ))}
            </div>
          </>
        )}

      </div>
    </main>
  )
}

export default Favorites