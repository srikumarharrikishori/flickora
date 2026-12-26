
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import { MovieCard } from '../components/movies'
import MovieForm from '../components/MovieForm'
import ProtectedRoute from '../components/ProtectedRoute'
import { useAuthStore } from '../store/authStore'
import { movies } from './fixtures'

beforeEach(() => {
  useAuthStore.getState().logout()
})

describe('Movie card', () => {
  it('displays the movie title', () => {
    render(
      <MemoryRouter>
        <MovieCard movie={movies[0]} />
      </MemoryRouter>
    )

    expect(screen.getByText('Interstellar')).toBeInTheDocument()
  })

  it('displays the movie rating', () => {
    render(
      <MemoryRouter>
        <MovieCard movie={movies[0]} />
      </MemoryRouter>
    )

    expect(
      screen.getByLabelText('Demo rating 8.7 out of 10')
    ).toBeInTheDocument()
  })
})

describe('Movie form', () => {
  it('disables submission when the form is empty', () => {
    render(
      <MemoryRouter>
        <MovieForm
          onSave={vi.fn(async () => {})}
          cancelTo="/movies"
        />
      </MemoryRouter>
    )

    expect(
      screen.getByRole('button', {
        name: 'Add to collection',
      })
    ).toBeDisabled()
  })

  it('displays a validation error for an empty title', () => {
    render(
      <MemoryRouter>
        <MovieForm
          onSave={vi.fn(async () => {})}
          cancelTo="/movies"
        />
      </MemoryRouter>
    )

    fireEvent.blur(screen.getByLabelText(/movie title/i))

    expect(
      screen.getByText('Enter at least 2 characters.')
    ).toBeInTheDocument()
  })
})

describe('Protected routes', () => {
  it('redirects unauthenticated users to the login page', () => {
    render(
      <MemoryRouter initialEntries={['/watchlist']}>
        <Routes>
          <Route element={<ProtectedRoute />}>
            <Route
              path="/watchlist"
              element={<h1>My Watchlist</h1>}
            />
          </Route>

          <Route
            path="/login"
            element={<h1>Sign in</h1>}
          />
        </Routes>
      </MemoryRouter>
    )

    expect(
      screen.getByRole('heading', { name: 'Sign in' })
    ).toBeInTheDocument()
  })
})