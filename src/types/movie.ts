export interface Movie {
  id: number
  title: string
  overview: string
  poster_path: string | null
  backdrop_path: string | null
  release_date: string
  vote_average: number
  genre_ids: number[]
}

export interface MovieResponse {
  page: number
  results: Movie[]
  total_pages: number
  total_results: number
}
export interface MovieGenre {
  id: number
  name: string
}

export interface CastMember {
  id: number
  name: string
  character: string
  profile_path: string | null
}

export interface CrewMember {
  id: number
  name: string
  job: string
}

export interface MovieDetails extends Movie {
  genres: MovieGenre[]
  runtime: number | null
  tagline: string
  status: string
  credits: {
    cast: CastMember[]
    crew: CrewMember[]
  }
}