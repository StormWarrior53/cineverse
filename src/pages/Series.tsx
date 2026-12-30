import { useState } from 'react'

import {
  Alert,
  CircularProgress,
  FormControl,
  InputLabel,
  MenuItem,
  Pagination,
  Select,
  TextField,
  type SelectChangeEvent,
} from '@mui/material'

import SearchIcon from '@mui/icons-material/Search'

import MovieCard from '../components/MovieCard'

import {
  useSeriesGenres,
  useSearchSeries,
  useDiscoverSeries,
} from '../hooks/useSeries'

const Series = () => {
  const [search, setSearch] = useState('')
  const [genreId, setGenreId] = useState<number | null>(null)
  const [sortBy, setSortBy] = useState('popularity.desc')
  const [page, setPage] = useState(1)

  // Зареждане на жанровете
  const {
    data: genresData,
    isLoading: genresLoading,
    isError: genresError,
  } = useSeriesGenres()

  // Търсене
  const {
    data: searchData,
    isLoading: searchLoading,
    isError: searchError,
  } = useSearchSeries(search, page)

  // Филтриране и сортиране
  const {
    data: discoverData,
    isLoading: discoverLoading,
    isError: discoverError,
  } = useDiscoverSeries(
    genreId,
    sortBy,
    page,
    search.trim().length === 0,
  )

  const isSearching = search.trim().length > 0

  const series = isSearching
    ? searchData?.results
    : discoverData?.results

  const isLoading = isSearching
    ? searchLoading
    : discoverLoading

  const isError = isSearching
    ? searchError
    : discoverError

  const totalPages = isSearching
    ? searchData?.total_pages
    : discoverData?.total_pages

  const genres = genresData?.genres ?? []

  // Преобразуване на ID на жанровете в имена
  const getGenreNames = (genreIds: number[]) => {
    return genreIds
      .map((id) => genres.find((genre) => genre.id === id)?.name)
      .filter(Boolean)
      .join(', ') || 'Друг'
  }

  return (
    <main className="min-h-screen bg-[#090b13] px-5 py-12 text-white md:px-10">

      {/* Заглавие */}
      <div className="mx-auto mb-10 max-w-7xl">
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.3em] text-violet-400">
          CineVerse Collection
        </p>

        <h1 className="mb-4 text-4xl font-black md:text-5xl">
          Всички сериали
        </h1>

        <p className="max-w-2xl text-gray-400">
          Открий интересни сериали и намери следващото
          заглавие за своя списък.
        </p>
      </div>

      {/* Търсене и филтри */}
      <div className="mx-auto mb-10 grid max-w-7xl gap-4 md:grid-cols-3">

        <TextField
          fullWidth
          placeholder="Търси сериал..."
          value={search}
          onChange={(event) => {
            setSearch(event.target.value)
            setPage(1)
          }}
          slotProps={{
            input: {
              startAdornment: (
                <SearchIcon sx={{ mr: 1, color: '#a78bfa' }} />
              ),
            },
          }}
          sx={{
            '& .MuiOutlinedInput-root': {
              color: 'white',
              backgroundColor: '#141622',
              borderRadius: '12px',
              '& fieldset': {
                borderColor: '#333447',
              },
              '&:hover fieldset': {
                borderColor: '#8b5cf6',
              },
            },
          }}
        />

        {/* Жанр */}
        <FormControl fullWidth>
          <InputLabel sx={{ color: '#9ca3af' }}>
            Жанр
          </InputLabel>

          <Select
            value={genreId ?? ''}
            label="Жанр"
            disabled={genresLoading || genresError}
            onChange={(event: SelectChangeEvent<number | ''>) => {
              const value = event.target.value

              setGenreId(
                value === ''
                  ? null
                  : Number(value),
              )

              setPage(1)
            }}
            sx={{
              color: 'white',
              backgroundColor: '#141622',
              borderRadius: '12px',
              '& .MuiOutlinedInput-notchedOutline': {
                borderColor: '#333447',
              },
              '& .MuiSvgIcon-root': {
                color: 'white',
              },
            }}
          >
            <MenuItem value="">
              Всички жанрове
            </MenuItem>

            {genres.map((genre) => (
              <MenuItem key={genre.id} value={genre.id}>
                {genre.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* Сортиране */}
        <FormControl fullWidth>
          <InputLabel sx={{ color: '#9ca3af' }}>
            Сортиране
          </InputLabel>

          <Select
            value={sortBy}
            label="Сортиране"
            onChange={(event) => {
              setSortBy(event.target.value)
              setPage(1)
            }}
            sx={{
              color: 'white',
              backgroundColor: '#141622',
              borderRadius: '12px',
              '& .MuiOutlinedInput-notchedOutline': {
                borderColor: '#333447',
              },
              '& .MuiSvgIcon-root': {
                color: 'white',
              },
            }}
          >
            <MenuItem value="popularity.desc">
              Най-популярни
            </MenuItem>

            <MenuItem value="vote_average.desc">
              Най-висок рейтинг
            </MenuItem>

            <MenuItem value="first_air_date.desc">
              Най-нови
            </MenuItem>
          </Select>
        </FormControl>

      </div>

      {/* Резултати */}
      <section className="mx-auto max-w-7xl">

        {genresError && (
          <Alert severity="warning" className="mb-4">
            Не успяхме да заредим жанровете.
          </Alert>
        )}

        {isLoading && (
          <div className="flex justify-center py-20">
            <CircularProgress sx={{ color: '#a78bfa' }} />
          </div>
        )}

        {isError && (
          <Alert severity="error">
            Възникна грешка при зареждането на сериалите.
            Моля, опитай отново.
          </Alert>
        )}

        {!isLoading && !isError && series?.length === 0 && (
          <div className="py-20 text-center">
            <h2 className="mb-3 text-2xl font-bold">
              Няма намерени сериали
            </h2>

            <p className="text-gray-400">
              Опитай с друго заглавие или промени филтрите.
            </p>
          </div>
        )}

        {!isLoading && !isError && series && series.length > 0 && (
          <>
            <p className="mb-6 text-sm text-gray-400">
              Намерени резултати:{' '}
              {isSearching
                ? searchData?.total_results
                : discoverData?.total_results}
            </p>

            <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
              {series.map((item) => (
                <MovieCard
                  key={item.id}
                  id={item.id}
                  title={item.name}
                  mediaType="tv"
                  detailsPath={`/series/${item.id}`}
                  year={
                    item.first_air_date?.slice(0, 4) || 'Няма данни'
                  }
                  genre={getGenreNames(item.genre_ids)}
                  rating={item.vote_average.toFixed(1)}
                  color="from-indigo-900 to-violet-950"
                  posterUrl={
                    item.poster_path
                      ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
                      : null
                  }
                  movie={{
                    id: item.id,
                    title: item.name,
                    overview: item.overview,
                    poster_path: item.poster_path,
                    backdrop_path: item.backdrop_path,
                    release_date: item.first_air_date,
                    vote_average: item.vote_average,
                    genre_ids: item.genre_ids,
                  }}
                />
              ))}
            </div>

            {/* Пагинация */}
            {totalPages && totalPages > 1 && (
              <div className="mt-12 flex justify-center">
                <Pagination
                  count={Math.min(totalPages, 500)}
                  page={page}
                  onChange={(_, value) => {
                    setPage(value)

                    window.scrollTo({
                      top: 0,
                      behavior: 'smooth',
                    })
                  }}
                  sx={{
                    '& .MuiPaginationItem-root': {
                      color: 'white',
                    },
                    '& .Mui-selected': {
                      backgroundColor: '#7c3aed !important',
                    },
                  }}
                />
              </div>
            )}
          </>
        )}

      </section>
    </main>
  )
}

export default Series