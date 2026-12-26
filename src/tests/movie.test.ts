
import { describe, it, expect } from 'vitest'
import {
  filterMovies,
  validateMovie,
  getStats,
  defaultFilters,
} from '../utils/movies'
import { movieData, movies } from './fixtures'

describe('Movie search and filters', () => {
  it('searches movies by title', () => {
    const result = filterMovies(movies, {
      ...defaultFilters,
      search: 'interstellar',
    })

    expect(result).toHaveLength(1)
    expect(result[0].title).toBe('Interstellar')
  })

  it('searches movies by director', () => {
    const result = filterMovies(movies, {
      ...defaultFilters,
      search: 'Nolan',
    })

    expect(result).toHaveLength(2)
  })

  it('filters movies by genre', () => {
    const result = filterMovies(movies, {
      ...defaultFilters,
      genre: 'Action',
    })

    expect(result).toHaveLength(1)
    expect(result[0].title).toBe('The Dark Knight')
  })

  it('filters watched movies', () => {
    const result = filterMovies(movies, {
      ...defaultFilters,
      status: 'watched',
    })

    expect(result).toHaveLength(1)
    expect(result[0].watchStatus).toBe('watched')
  })

  it('returns an empty list when no movies match', () => {
    const result = filterMovies(movies, {
      ...defaultFilters,
      search: 'Unknown movie',
    })

    expect(result).toHaveLength(0)
  })
})

describe('Movie form validation', () => {
  it('accepts valid movie data', () => {
    expect(validateMovie(movieData)).toEqual({})
  })

  it('rejects an empty title', () => {
    const errors = validateMovie({
      ...movieData,
      title: '',
    })

    expect(errors.title).toBeDefined()
  })

  it('rejects an invalid release year', () => {
    const errors = validateMovie({
      ...movieData,
      releaseYear: 1800,
    })

    expect(errors.releaseYear).toBeDefined()
  })

  it('rejects an invalid duration', () => {
    const errors = validateMovie({
      ...movieData,
      duration: 0,
    })

    expect(errors.duration).toBeDefined()
  })

  it('rejects a rating above 10', () => {
    const errors = validateMovie({
      ...movieData,
      rating: 12,
    })

    expect(errors.rating).toBeDefined()
  })

  it('rejects an invalid poster URL', () => {
    const errors = validateMovie({
      ...movieData,
      posterUrl: 'invalid-url',
    })

    expect(errors.posterUrl).toBeDefined()
  })
})

describe('Dashboard statistics', () => {
  it('calculates the total movie count', () => {
    expect(getStats(movies).total).toBe(2)
  })

  it('calculates the watchlist count', () => {
    expect(getStats(movies).saved).toBe(2)
  })

  it('calculates watchlist progress', () => {
    expect(getStats(movies).progress).toBe(50)
  })

  it('handles an empty collection', () => {
    const stats = getStats([])

    expect(stats.total).toBe(0)
    expect(stats.progress).toBe(0)
  })
})