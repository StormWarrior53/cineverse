import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'
import type { Movie } from '../types/movie'

export type MediaType = 'movie' | 'tv'

export interface FavoriteItem extends Movie {
  mediaType: MediaType
}

interface FavoritesContextType {
  favorites: FavoriteItem[]
  toggleFavorite: (movie: Movie, mediaType?: MediaType) => void
  isFavorite: (id: number, mediaType?: MediaType) => boolean
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(
  undefined,
)

const STORAGE_KEY = 'cineverse-favorites'

export const FavoritesProvider = ({ children }: { children: ReactNode }) => {
  const [favorites, setFavorites] = useState<FavoriteItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)

      if (!saved) return []

      const parsed = JSON.parse(saved) as (Movie & {
        mediaType?: MediaType
      })[]

      // Старите записи, направени преди тази промяна, се приемат за филми.
      return parsed.map((item) => ({
        ...item,
        mediaType: item.mediaType ?? 'movie',
      }))
    } catch {
      return []
    }
  })

 useEffect(() => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites))
  } catch (error) {
    console.error('Грешка при запазване на любимите:', error)
  }
}, [favorites])

  const toggleFavorite = (
    movie: Movie,
    mediaType: MediaType = 'movie',
  ) => {
    setFavorites((current) => {
      const exists = current.some(
        (item) => item.id === movie.id && item.mediaType === mediaType,
      )

      if (exists) {
        return current.filter(
          (item) => !(item.id === movie.id && item.mediaType === mediaType),
        )
      }

      return [...current, { ...movie, mediaType }]
    })
  }

  const isFavorite = (
    id: number,
    mediaType: MediaType = 'movie',
  ) => {
    return favorites.some(
      (item) => item.id === id && item.mediaType === mediaType,
    )
  }

  return (
    <FavoritesContext.Provider
      value={{ favorites, toggleFavorite, isFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  )
}

export const useFavorites = () => {
  const context = useContext(FavoritesContext)

  if (!context) {
    throw new Error('useFavorites must be used within FavoritesProvider')
  }

  return context
}