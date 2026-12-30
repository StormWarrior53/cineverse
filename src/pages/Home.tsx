import { Link } from 'react-router-dom'

import PlayArrowIcon from '@mui/icons-material/PlayArrow'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'

import MovieCard from '../components/MovieCard'
import { usePopularMovies } from '../hooks/useMovies'
import { usePopularSeries } from '../hooks/useSeries'

const Home = () => {

  const { data, isLoading, isError } = usePopularMovies()
  const featuredMovie = data?.results?.[0]
  const {
  data: seriesData,
  isLoading: seriesLoading,
  isError: seriesError,
} = usePopularSeries()

  return (
    <main>

      {/* Hero Section */}

      <section className="relative overflow-hidden bg-gradient-to-br from-[#21133d] via-[#111426] to-[#090b13]">

        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-24 md:grid-cols-2 md:py-32">

          <div>

            <span className="mb-6 inline-block rounded-full border border-violet-400/30 bg-violet-400/10 px-4 py-2 text-sm text-violet-300">
              Твоят свят на киното
            </span>

            <h1 className="mb-6 text-5xl font-extrabold leading-tight md:text-7xl">
              Открий следващия си
              <span className="block text-violet-400">
                любим филм.
              </span>
            </h1>

            <p className="mb-8 max-w-lg text-lg leading-relaxed text-gray-400">
              Разглеждай филми и сериали, откривай нови заглавия
              и създавай собствена колекция от любими истории.
            </p>

            <Link
              to="/movies"
              className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3 font-semibold transition hover:bg-violet-500"
            >
              <PlayArrowIcon />
              Разгледай филмите
            </Link>

          </div>

          <div className="relative flex min-h-72 items-center justify-center">

  <div className="absolute h-72 w-72 rounded-full bg-violet-600/20 blur-3xl" />

  {featuredMovie && (
    <Link
      to={`/movies/${featuredMovie.id}`}
      className="group relative block w-full max-w-sm overflow-hidden rounded-3xl border border-white/10 shadow-2xl transition duration-300 hover:-translate-y-2 hover:border-violet-400/50"
    >
      {featuredMovie.poster_path ? (
        <img
          src={`https://image.tmdb.org/t/p/w780${featuredMovie.poster_path}`}
          alt={`Постер на ${featuredMovie.title}`}
          className="aspect-[2/3] w-full object-cover"
        />
      ) : (
        <div className="flex aspect-[2/3] items-center justify-center bg-gradient-to-br from-violet-900 to-indigo-950">
          <span className="text-3xl font-black">CINEVERSE</span>
        </div>
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

      <div className="absolute bottom-0 left-0 right-0 p-6">
        <span className="mb-3 inline-block rounded-full bg-violet-600 px-3 py-1 text-xs font-semibold">
          Популярен филм
        </span>

        <h2 className="text-2xl font-bold text-white">
          {featuredMovie.title}
        </h2>

        <p className="mt-2 line-clamp-3 text-sm text-gray-300">
          {featuredMovie.overview || 'Няма налично описание.'}
        </p>

        <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-violet-300">
          Виж подробности
          <ArrowForwardIcon fontSize="small" />
        </div>
      </div>
    </Link>
  )}

</div>

        </div>

      </section>

      {/* Popular Movies */}

      <section className="mx-auto max-w-7xl px-5 py-20">

        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">

          <div>

            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-violet-400">
              Подбрани заглавия
            </p>

            <h2 className="text-3xl font-bold md:text-4xl">
              Популярни филми
            </h2>

          </div>

          <Link
            to="/movies"
            className="flex items-center gap-2 text-violet-400 hover:text-violet-300"
          >
            Всички филми
            <ArrowForwardIcon />
          </Link>

        </div>



        {/* Loading */}

        {isLoading && (
          <div className="py-16 text-center">

            <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-violet-500 border-t-transparent" />

            <p className="text-gray-400">
              Зареждане на филмите...
            </p>

          </div>
        )}

        {/* Error */}

        {isError && (
          <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-6 text-center">

            <p className="mb-2 font-semibold text-red-400">
              Възникна грешка!
            </p>

            <p className="text-sm text-gray-400">
              Не успяхме да заредим филмите. Провери интернет
              връзката и API настройките.
            </p>

          </div>
        )}

        {/* Movies */}

        {data && (
          <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">

            {data.results.slice(0, 8).map((movie) => (

              <MovieCard
                key={movie.id}
                id={movie.id}
                title={movie.title}
                movie={movie}
                year={movie.release_date?.slice(0, 4) || 'Няма данни'}
                genre="Филм"
                rating={movie.vote_average.toFixed(1)}
                color="from-gray-900 to-violet-900"
                posterUrl={
                  movie.poster_path
                    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                    : null
                }
              />

            ))}

          </div>
        )}

      </section>

      {/* Popular Series */}

<section className="mx-auto max-w-7xl px-5 py-20">

  <div className="mb-10 flex flex-wrap items-center justify-between gap-4">

    <div>
      <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-violet-400">
        Сериали, които си заслужава да гледаш
      </p>

      <h2 className="text-3xl font-bold md:text-4xl">
        Популярни сериали
      </h2>
    </div>

    <Link
      to="/series"
      className="flex items-center gap-2 text-violet-400 hover:text-violet-300"
    >
      Всички сериали
      <ArrowForwardIcon />
    </Link>

  </div>

  {/* Loading */}

  {seriesLoading && (
    <div className="py-16 text-center">

      <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-violet-500 border-t-transparent" />

      <p className="text-gray-400">
        Зареждане на сериалите...
      </p>

    </div>
  )}

  {/* Error */}

  {seriesError && (
    <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-6 text-center">

      <p className="mb-2 font-semibold text-red-400">
        Възникна грешка!
      </p>

      <p className="text-sm text-gray-400">
        Не успяхме да заредим сериалите. Провери интернет връзката и API настройките.
      </p>

    </div>
  )}

  {/* Series */}

  {seriesData && (
    <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">

      {seriesData.results.slice(0, 8).map((series) => (

        <MovieCard
          key={series.id}
          id={series.id}
          title={series.name}
          year={series.first_air_date?.slice(0, 4) || 'Няма данни'}
          genre="Сериал"
          rating={series.vote_average.toFixed(1)}
          color="from-indigo-950 to-violet-900"
          posterUrl={
            series.poster_path
              ? `https://image.tmdb.org/t/p/w500${series.poster_path}`
              : null
          }
          movie={{
            id: series.id,
            title: series.name,
            overview: series.overview,
            poster_path: series.poster_path,
            backdrop_path: series.backdrop_path,
            release_date: series.first_air_date,
            vote_average: series.vote_average,
            genre_ids: series.genre_ids,
          }}
          detailsPath={`/series/${series.id}`}
          mediaType="tv"
        />

      ))}

    </div>
  )}

</section>

    </main>
  )
}

export default Home