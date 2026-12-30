import { useQuery } from '@tanstack/react-query'

import api from '../services/api'

import type {
  SeriesResponse,
  SeriesGenreResponse,
} from '../types/series'

import type { SeriesDetails } from '../types/series'

// Популярни сериали
const fetchPopularSeries = async (): Promise<SeriesResponse> => {
  const response = await api.get<SeriesResponse>('/tv/popular')
  return response.data
}

export const usePopularSeries = () => {
  return useQuery({
    queryKey: ['popularSeries'],
    queryFn: fetchPopularSeries,
  })
}

// Жанрове на сериалите
const fetchSeriesGenres = async (): Promise<SeriesGenreResponse> => {
  const response = await api.get<SeriesGenreResponse>('/genre/tv/list')
  return response.data
}

export const useSeriesGenres = () => {
  return useQuery({
    queryKey: ['seriesGenres'],
    queryFn: fetchSeriesGenres,
  })
}

// Търсене на сериали
const fetchSearchSeries = async (
  query: string,
  page: number,
): Promise<SeriesResponse> => {
  const response = await api.get<SeriesResponse>('/search/tv', {
    params: {
      query,
      page,
    },
  })

  return response.data
}

export const useSearchSeries = (query: string, page: number) => {
  return useQuery({
    queryKey: ['searchSeries', query, page],
    queryFn: () => fetchSearchSeries(query, page),
    enabled: query.trim().length > 0,
  })
}

// Филтриране и сортиране
const fetchDiscoverSeries = async (
  genreId: number | null,
  sortBy: string,
  page: number,
): Promise<SeriesResponse> => {
  const response = await api.get<SeriesResponse>('/discover/tv', {
    params: {
      with_genres: genreId ?? undefined,
      sort_by: sortBy,
      page,
    },
  })

  return response.data
}

export const useDiscoverSeries = (
  genreId: number | null,
  sortBy: string,
  page: number,
  enabled: boolean = true,
) => {
  return useQuery({
    queryKey: ['discoverSeries', genreId, sortBy, page],
    queryFn: () => fetchDiscoverSeries(genreId, sortBy, page),
    enabled,
  })
}

// Подробности за конкретен сериал
const fetchSeriesDetails = async (
  id: number,
): Promise<SeriesDetails> => {
  const response = await api.get<SeriesDetails>(`/tv/${id}`, {
    params: {
      append_to_response: 'credits',
    },
  })

  return response.data
}

export const useSeriesDetails = (id: number) => {
  return useQuery({
    queryKey: ['seriesDetails', id],
    queryFn: () => fetchSeriesDetails(id),
    enabled: Number.isInteger(id) && id > 0,
  })
}