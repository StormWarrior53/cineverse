import { useQuery } from '@tanstack/react-query'
import api from '../services/api'
import type { MovieResponse } from '../types/movie'
import type { GenreResponse } from '../types/genre'
import type { MovieDetails } from '../types/movie'

// Популярни филми
const fetchPopularMovies = async (): Promise<MovieResponse> => {
  const response = await api.get<MovieResponse>('/movie/popular')
  return response.data
}

export const usePopularMovies = () => {
  return useQuery({
    queryKey: ['popularMovies'],
    queryFn: fetchPopularMovies,
  })
}

// Списък с жанрове
const fetchMovieGenres = async (): Promise<GenreResponse> => {
  const response = await api.get<GenreResponse>('/genre/movie/list')
  return response.data
}

export const useMovieGenres = () => {
  return useQuery({
    queryKey: ['movieGenres'],
    queryFn: fetchMovieGenres,
  })
}

// Търсене на филми
const fetchSearchMovies = async (
  query: string,
  page: number,
): Promise<MovieResponse> => {
  const response = await api.get<MovieResponse>('/search/movie', {
    params: {
      query,
      page,
    },
  })

  return response.data
}

export const useSearchMovies = (query: string, page: number) => {
  return useQuery({
    queryKey: ['searchMovies', query, page],
    queryFn: () => fetchSearchMovies(query, page),
    enabled: query.trim().length > 0,
  })
}

// Филтриране и сортиране
const fetchDiscoverMovies = async (
  genreId: number | null,
  sortBy: string,
  page: number,
): Promise<MovieResponse> => {
  const response = await api.get<MovieResponse>('/discover/movie', {
    params: {
      with_genres: genreId ?? undefined,
      sort_by: sortBy,
      page,
    },
  })

  return response.data
}

export const useDiscoverMovies = (
  genreId: number | null,
  sortBy: string,
  page: number,
  enabled: boolean = true,
) => {
  return useQuery({
    queryKey: ['discoverMovies', genreId, sortBy, page],
    queryFn: () => fetchDiscoverMovies(genreId, sortBy, page),
    enabled,
  })
}

// Подробности за конкретен филм
const fetchMovieDetails = async (
  id: number,
): Promise<MovieDetails> => {
  const response = await api.get<MovieDetails>(`/movie/${id}`, {
    params: {
      append_to_response: 'credits',
    },
  })

  return response.data
}

export const useMovieDetails = (id: number) => {
  return useQuery({
    queryKey: ['movieDetails', id],
    queryFn: () => fetchMovieDetails(id),
    enabled: Number.isInteger(id) && id > 0,
  })
}