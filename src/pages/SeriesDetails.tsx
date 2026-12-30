import { Link, useParams } from 'react-router-dom'

import {
  Alert,
  CircularProgress,
  Chip,
  IconButton,
} from '@mui/material'

import StarIcon from '@mui/icons-material/Star'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import FavoriteIcon from '@mui/icons-material/Favorite'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'

import { useSeriesDetails } from '../hooks/useSeries'
import { useFavorites } from '../hooks/useFavorites'

import type { Movie } from '../types/movie'

const SeriesDetails = () => {
  const { id } = useParams()
  const seriesId = Number(id)
  if (!Number.isInteger(seriesId) || seriesId <= 0) {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center bg-[#090b13] px-5 text-center">
      <h1 className="mb-4 text-3xl font-bold text-white">
        Невалиден адрес
      </h1>

      <p className="mb-6 text-gray-400">
        Не съществува сериал с този идентификатор.
      </p>

      <Link
        to="/series"
        className="rounded-xl bg-violet-600 px-6 py-3 text-white transition hover:bg-violet-500"
      >
        Към сериалите
      </Link>
    </div>
  )
}

  const {
    data: series,
    isLoading,
    isError,
  } = useSeriesDetails(seriesId)

  const { toggleFavorite, isFavorite } = useFavorites()

  // Зареждане
  if (isLoading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-[#090b13]">
        <CircularProgress sx={{ color: '#a78bfa' }} />
      </div>
    )
  }

  // Грешка
  if (isError || !series) {
    return (
      <div className="min-h-[70vh] bg-[#090b13] px-5 py-20">
        <div className="mx-auto max-w-4xl">
          <Alert severity="error">
            Не успяхме да заредим информацията за този сериал.
          </Alert>

          <Link
            to="/series"
            className="mt-6 inline-block text-violet-400 hover:text-violet-300"
          >
            Обратно към сериалите
          </Link>
        </div>
      </div>
    )
  }

  // Преобразуваме сериала в обект Movie,
  // за да използваме съществуващата система за любими.
  const favoriteSeries: Movie = {
    id: series.id,
    title: series.name,
    overview: series.overview,
    poster_path: series.poster_path,
    backdrop_path: series.backdrop_path,
    release_date: series.first_air_date,
    vote_average: series.vote_average,
    genre_ids: series.genre_ids,
  }

  const favorite = isFavorite(series.id, 'tv')

  const backdropUrl = series.backdrop_path
    ? `https://image.tmdb.org/t/p/original${series.backdrop_path}`
    : null

  const posterUrl = series.poster_path
    ? `https://image.tmdb.org/t/p/w500${series.poster_path}`
    : null

  const actors = series.credits?.cast?.slice(0, 8) ?? []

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
            to="/series"
            className="mb-10 flex w-fit items-center gap-2 text-sm text-gray-300 transition hover:text-violet-400"
          >
            <ArrowBackIcon fontSize="small" />
            Обратно към сериалите
          </Link>

          <div className="flex flex-col gap-8 md:flex-row md:items-end">

            {/* Постер */}
            <div className="w-48 shrink-0 overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
              {posterUrl ? (
                <img
                  src={posterUrl}
                  alt={series.name}
                  className="w-full object-cover"
                />
              ) : (
                <div className="flex aspect-[2/3] items-center justify-center bg-[#252638] text-gray-400">
                  Няма постер
                </div>
              )}
            </div>

            {/* Основна информация */}
            <div className="max-w-3xl">

              <p className="mb-3 text-sm font-bold uppercase tracking-[0.3em] text-violet-400">
                CineVerse Series
              </p>

              <h1 className="mb-3 text-4xl font-black md:text-6xl">
                {series.name}
              </h1>

              {series.tagline && (
                <p className="mb-5 italic text-gray-300">
                  {series.tagline}
                </p>
              )}

              <div className="mb-5 flex flex-wrap items-center gap-4 text-sm text-gray-300">

                <span>
                  {series.first_air_date?.slice(0, 4) || 'Няма дата'}
                </span>

                <span className="flex items-center gap-1">
                  <StarIcon sx={{ color: '#facc15', fontSize: 19 }} />
                  {series.vote_average.toFixed(1)} / 10
                </span>

                <span>
                  {series.number_of_seasons} сезона
                </span>

                <span>
                  {series.number_of_episodes} епизода
                </span>

              </div>

              {/* Жанрове */}
              <div className="mb-5 flex flex-wrap gap-2">
                {series.genres.map((genre) => (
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

              {/* Създатели */}
              <div>
                <h3 className="mb-2 text-lg font-bold">Създатели</h3>

                {series.created_by?.length ? (
                    <div className="flex flex-wrap gap-2">
                    {series.created_by.map((creator) => (
                        <span
                        key={creator.id}
                        className="rounded-lg bg-white/10 px-3 py-2 text-sm"
                        >
                        {creator.name}
                        </span>
                    ))}
                    </div>
                ) : (
                    <p className="text-sm text-gray-400">
                    Няма налична информация за създателите.
                    </p>
                )}
                </div>

              {/* Любими */}
              <IconButton
                onClick={() => toggleFavorite(favoriteSeries, 'tv')}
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

      {/* Описание и информация */}
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-12 md:grid-cols-[2fr_1fr] md:px-10">

        <div>
          <h2 className="mb-5 text-2xl font-bold">
            За сериала
          </h2>

          <p className="leading-8 text-gray-400">
            {series.overview || 'Няма налично описание за този сериал.'}
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#141622] p-6">

          <h2 className="mb-5 text-xl font-bold">
            Информация
          </h2>

          <div className="space-y-4 text-sm">

            <div>
              <p className="text-gray-500">Заглавие</p>
              <p className="mt-1 font-semibold">{series.name}</p>
            </div>

            <div>
              <p className="text-gray-500">Първо излъчване</p>
              <p className="mt-1 font-semibold">
                {series.first_air_date || 'Няма данни'}
              </p>
            </div>

            <div>
              <p className="text-gray-500">Последно излъчване</p>
              <p className="mt-1 font-semibold">
                {series.last_air_date || 'Няма данни'}
              </p>
            </div>

            <div>
              <p className="text-gray-500">Брой сезони</p>
              <p className="mt-1 font-semibold">
                {series.number_of_seasons}
              </p>
            </div>

            <div>
              <p className="text-gray-500">Брой епизоди</p>
              <p className="mt-1 font-semibold">
                {series.number_of_episodes}
              </p>
            </div>

            <div>
              <p className="text-gray-500">Продължителност на епизод</p>
              <p className="mt-1 font-semibold">
                {series.episode_run_time?.length > 0
                  ? `${series.episode_run_time[0]} мин.`
                  : 'Няма данни'}
              </p>
            </div>

            <div>
              <p className="text-gray-500">Статус</p>
              <p className="mt-1 font-semibold">{series.status}</p>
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

export default SeriesDetails