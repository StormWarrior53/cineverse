import { Link } from 'react-router-dom'

import StarIcon from '@mui/icons-material/Star'
import FavoriteIcon from '@mui/icons-material/Favorite'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'

import { IconButton } from '@mui/material'

import { useFavorites } from '../hooks/useFavorites'
import type { Movie } from '../types/movie'

interface MovieCardProps {
  id: number
  title: string
  year: string
  genre: string
  rating: string
  color: string
  posterUrl?: string | null
  movie: Movie
  detailsPath?: string
  mediaType?: 'movie' | 'tv'
}

const MovieCard = ({
  id,
  title,
  year,
  genre,
  rating,
  color,
  posterUrl,
  movie,
  detailsPath = `/movies/${id}`,
  mediaType = 'movie'
}: MovieCardProps) => {
  const { toggleFavorite, isFavorite } = useFavorites()

  const favorite = isFavorite(id, mediaType)

  return (
    <div className="group overflow-hidden rounded-2xl border border-white/10 bg-[#141622] transition duration-300 hover:-translate-y-2 hover:border-violet-500/50">

      <div className="relative">

        <Link
          to={detailsPath}
          className={`relative flex aspect-[2/3] items-end bg-gradient-to-br ${color} bg-cover bg-center p-5`}
          style={
            posterUrl
              ? { backgroundImage: `url(${posterUrl})` }
              : undefined
          }
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/20" />

          <span className="relative z-10 text-xl font-black text-white">
            {title}
          </span>

          <div className="absolute right-3 top-3 z-10 flex items-center gap-1 rounded-lg bg-black/70 px-2 py-1 text-sm">
            <StarIcon sx={{ color: '#facc15', fontSize: 17 }} />
            {rating}
          </div>
        </Link>

        {/* Бутон за любими */}
        <IconButton
          onClick={() => toggleFavorite(movie, mediaType)}
          aria-label={
            favorite
              ? 'Премахни от любими'
              : 'Добави в любими'
          }
          sx={{
            position: 'absolute',
            top: 10,
            left: 10,
            zIndex: 2,
            color: favorite ? '#f43f5e' : 'white',
            backgroundColor: 'rgba(0,0,0,0.65)',
            '&:hover': {
              backgroundColor: 'rgba(0,0,0,0.9)',
            },
          }}
        >
          {favorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
        </IconButton>

      </div>

      <Link to={detailsPath} className="block p-4">
        <h3 className="mb-2 font-bold transition group-hover:text-violet-400">
          {title}
        </h3>

        <p className="text-sm text-gray-400">
          {year} · {genre}
        </p>
      </Link>

    </div>
  )
}

export default MovieCard