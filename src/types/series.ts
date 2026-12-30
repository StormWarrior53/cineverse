export interface Series {
  id: number
  name: string
  overview: string
  poster_path: string | null
  backdrop_path: string | null
  first_air_date: string
  last_air_date: string
  vote_average: number
  genre_ids: number[]
}

export interface SeriesResponse {
  page: number
  results: Series[]
  total_pages: number
  total_results: number
}

export interface SeriesGenre {
  id: number
  name: string
}

export interface SeriesGenreResponse {
  genres: SeriesGenre[]
}

export interface SeriesCastMember {
  id: number
  name: string
  character: string
  profile_path: string | null
}

export interface SeriesCrewMember {
  id: number
  name: string
  job: string
}

export interface SeriesDetails extends Series {
  genres: SeriesGenre[]
  number_of_seasons: number
  number_of_episodes: number
  episode_run_time: number[]
  status: string
  tagline: string
  created_by: {
    id: number
    name: string
    profile_path: string | null
  }[]
  credits: {
    cast: SeriesCastMember[]
    crew: SeriesCrewMember[]
  }
}