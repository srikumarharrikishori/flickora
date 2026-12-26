import type { Movie, MovieFormData } from '../types/movie'

export const movieData: MovieFormData = {
  title: 'Interstellar',
  description: 'A team of explorers travels through space.',
  director: 'Christopher Nolan',
  releaseYear: 2014,
  genre: 'Sci-Fi',
  duration: 169,
  rating: 8.7,
  posterUrl: 'https://example.com/interstellar.jpg',
  inWatchlist: true,
  watchStatus: 'watched',
  personalRating: 9,
  notes: '',
}

export const movies: Movie[] = [
  {
    ...movieData,
    id: 1,
    createdAt: '2026-01-01',
  },
  {
    ...movieData,
    id: 2,
    title: 'The Dark Knight',
    genre: 'Action',
    releaseYear: 2008,
    duration: 152,
    rating: 9,
    watchStatus: 'unwatched',
    personalRating: null,
    createdAt: '2026-01-02',
  },
]