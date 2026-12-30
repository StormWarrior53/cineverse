import { useParams, Link } from 'react-router-dom'

import {
  Alert,
  CircularProgress,
  Chip,
} from '@mui/material'

import StarIcon from '@mui/icons-material/Star'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'

import { useMovieDetails  } from '../hooks/useMovies' 

import FavoriteIcon from '@mui/icons-material/Favorite'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'
import { IconButton } from '@mui/material'
import { useFavorites } from '../hooks/useFavorites'

const MovieDetails = () => {
  const { id } = useParams()

  const movieId = Number(id)

  if (!Number.isInteger(movieId) || movieId <= 0) {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center bg-[#090b13] px-5 text-center">
      <h1 className="mb-4 text-3xl font-bold text-white">
        Невалиден адрес
      </h1>

      <p className="mb-6 text-gray-400">
        Не съществува филм с този идентификатор.
      </p>

      <Link
        to="/movies"
        className="rounded-xl bg-violet-600 px-6 py-3 text-white transition hover:bg-violet-500"
      >
        Към филмите
      </Link>
    </div>
  )
}

  const {
    data: movie,
    isLoading,
    isError,
  } = useMovieDetails(movieId)

  const { toggleFavorite, isFavorite } = useFavorites()
  const favorite = movie ? isFavorite(movie.id, 'movie') : false

  // Зареждане
  if (isLoading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-[#090b13]">
        <CircularProgress sx={{ color: '#a78bfa' }} />
      </div>
    )
  }

  // Грешка
  if (isError || !movie) {
    return (
      <div className="min-h-[70vh] bg-[#090b13] px-5 py-20">
        <div className="mx-auto max-w-4xl">
          <Alert severity="error">
            Не успяхме да заредим информацията за този филм.
          </Alert>

          <Link
            to="/movies"
            className="mt-6 inline-block text-violet-400 hover:text-violet-300"
          >
            Обратно към филмите
          </Link>
        </div>
      </div>
    )
  }

  const director = movie.credits?.crew?.find(
    (person) => person.job === 'Director',
  )

  const backdropUrl = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
    : null

  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null

  const actors = movie.credits?.cast?.slice(0, 8) ?? []

  return (
    <main className="min-h-screen bg-[#090b13] text-white">

      {/* Hero секция */}
      <section
        className="relative min-h-[480px] bg-cover bg-center"
        style={
          backdropUrl
            ? { backgroundImage: `url(${backdropUrl})` }
            : undefined
        }
      >
        <div className="absolute inset-0 bg-gradient-to-t from-[#090b13] via-[#090b13]/80 to-black/40" />

        <div className="relative mx-auto flex max-w-7xl flex-col justify-end px-5 pb-12 pt-16 md:px-10">
          <Link
            to="/movies"
            className="mb-10 flex w-fit items-center gap-2 text-sm text-gray-300 transition hover:text-violet-400"
          >
            <ArrowBackIcon fontSize="small" />
            Обратно към каталога
          </Link>

          <div className="flex flex-col gap-8 md:flex-row md:items-end">

            {/* Постер */}
            <div className="w-48 shrink-0 overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
              {posterUrl ? (
                <img
                  src={posterUrl}
                  alt={movie.title}
                  className="w-full object-cover"
                />
              ) : (
                <div className="flex aspect-[2/3] items-center justify-center bg-[#252638] text-gray-400">
                  Няма постер
                </div>
              )}
            </div>

            {/* Информация */}
            <div className="max-w-3xl">
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.3em] text-violet-400">
                CineVerse
              </p>

              <h1 className="mb-3 text-4xl font-black md:text-6xl">
                {movie.title}
              </h1>

              {movie.tagline && (
                <p className="mb-5 italic text-gray-300">
                  {movie.tagline}
                </p>
              )}

              <div className="mb-5 flex flex-wrap items-center gap-4 text-sm text-gray-300">
                <span>
                  {movie.release_date?.slice(0, 4) || 'Няма дата'}
                </span>

                {movie.runtime && (
                  <span>{movie.runtime} мин.</span>
                )}

                <span className="flex items-center gap-1">
                  <StarIcon sx={{ color: '#facc15', fontSize: 19 }} />
                  {movie.vote_average.toFixed(1)} / 10
                </span>
              </div>

              <div className="mb-5 flex flex-wrap gap-2">
                {movie.genres.map((genre) => (
                  <Chip
                    key={genre.id}
                    label={genre.name}
                    variant="outlined"
                    sx={{
                      color: 'white',
                      borderColor: '#8b5cf6',
                    }}
                  />
                ))}
              </div>

              {director && (
                <p className="text-sm text-gray-300">
                  Режисьор:{' '}
                  <span className="font-semibold text-white">
                    {director.name}
                  </span>
                </p>
              )}
              <IconButton
                onClick={() => toggleFavorite(movie, 'movie')}
                aria-label={
                  favorite
                    ? 'Премахни от любими'
                    : 'Добави в любими'
                }
                sx={{
                  mt: 3,
                  width: 48,
                  height: 48,
                  color: favorite ? '#f43f5e' : 'white',
                  backgroundColor: '#252638',
                  '&:hover': {
                    backgroundColor: '#38334d',
                  },
                }}
              >
                {favorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
              </IconButton>
            </div>
          </div>
        </div>
      </section>

      {/* Описание */}
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-12 md:grid-cols-[2fr_1fr] md:px-10">

        <div>
          <h2 className="mb-5 text-2xl font-bold">
            За филма
          </h2>

          <p className="leading-8 text-gray-400">
            {movie.overview || 'Няма налично описание за този филм.'}
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#141622] p-6">
          <h2 className="mb-5 text-xl font-bold">
            Информация
          </h2>

          <div className="space-y-4 text-sm">
            <div>
              <p className="text-gray-500">Заглавие</p>
              <p className="mt-1 font-semibold">{movie.title}</p>
            </div>

            <div>
              <p className="text-gray-500">Дата на премиера</p>
              <p className="mt-1 font-semibold">
                {movie.release_date || 'Няма данни'}
              </p>
            </div>

            <div>
              <p className="text-gray-500">Продължителност</p>
              <p className="mt-1 font-semibold">
                {movie.runtime ? `${movie.runtime} мин.` : 'Няма данни'}
              </p>
            </div>

            <div>
              <p className="text-gray-500">Статус</p>
              <p className="mt-1 font-semibold">{movie.status}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Актьорски състав */}
      <section className="mx-auto max-w-7xl px-5 pb-16 md:px-10">
        <h2 className="mb-7 text-2xl font-bold">
          Актьорски състав
        </h2>

        {actors.length > 0 ? (
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8">
            {actors.map((actor) => (
              <div
                key={actor.id}
                className="overflow-hidden rounded-xl border border-white/10 bg-[#141622]"
              >
                {actor.profile_path ? (
                  <img
                    src={`https://image.tmdb.org/t/p/w185${actor.profile_path}`}
                    alt={actor.name}
                    className="aspect-[3/4] w-full object-cover"
                    loading="lazy"
                  />
                ) : (
                  <div className="flex aspect-[3/4] items-center justify-center bg-[#252638] text-xs text-gray-400">
                    Няма снимка
                  </div>
                )}

                <div className="p-3">
                  <p className="text-sm font-bold">
                    {actor.name}
                  </p>

                  <p className="mt-1 text-xs text-gray-400">
                    {actor.character || 'Роля'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-400">
            Няма налична информация за актьорския състав.
          </p>
        )}
      </section>

    </main>
  )
}

export default MovieDetails