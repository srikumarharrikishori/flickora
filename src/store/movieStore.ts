import { create } from 'zustand';
import { useAuthStore } from './authStore';
import type { Movie, MovieFormData } from '../types/movie';
import {
    getMovies,
    persist,
    createMovie,
    updateMovie,
    deleteMovie
} from '../services/movieService';

export type MoviePatch = Partial<
    Pick<Movie, 'inWatchlist' | 'watchStatus' | 'personalRating'>
>;

interface MovieState {
    movies: Movie[];
    loading: boolean;
    loaded: boolean;
    error: string | null;
    notice: string | null;
    load: () => Promise<void>;
    patch: (id: number, changes: MoviePatch) => void;
    clearNotice: () => void;
    add: (data: MovieFormData) => Promise<Movie>;
    edit: (id: number, data: MovieFormData) => Promise<Movie>;
    remove: (id: number) => Promise<void>;
}

export const useMovieStore = create<MovieState>((set, get) => ({
    movies: [],
    loading: false,
    loaded: false,
    error: null,
    notice: null,

    load: async () => {
        if (get().loading || get().loaded) {
            return;
        }

        set({ loading: true, error: null });

        try {
            const movies = await getMovies();

            set({
                movies,
                loaded: true
            });

            persist(movies);

        } catch (error) {
            set({
                error: error instanceof Error
                    ? error.message
                    : 'Failed to load movies.'
            });
        } finally {
            set({ loading: false });
        }
    },

    add: async (data) => {
    if (!useAuthStore.getState().token) {
        throw new Error('Please sign in first.');
    }

    const movie = await createMovie(get().movies, data);

    const updatedMovies = [movie, ...get().movies];

    const warning = persist(updatedMovies);

    set({
        movies: updatedMovies,
        notice: warning ?? 'Movie added to your collection.'
    });

    return movie;
},
    edit: async (id, data) => {
    if (!useAuthStore.getState().token) {
        throw new Error('Please sign in first.');
    }

    const existingMovie = get().movies.find(
        movie => movie.id === id
    );

    if (!existingMovie) {
        throw new Error('Movie not found.');
    }

    const updatedMovie = await updateMovie(existingMovie, data);

    const updatedMovies = get().movies.map(movie =>
        movie.id === id ? updatedMovie : movie
    );

    const warning = persist(updatedMovies);

    set({
        movies: updatedMovies,
        notice: warning ?? 'Movie updated successfully.'
    });

    return updatedMovie;
},

remove: async (id) => {
    if (!useAuthStore.getState().token) {
        throw new Error('Please sign in first.');
    }

    const updatedMovies = await deleteMovie(get().movies, id);

    const warning = persist(updatedMovies);

    set({
        movies: updatedMovies,
        notice: warning ?? 'Movie deleted successfully.'
    });
},

    patch: (id, changes) => {
        if (!useAuthStore.getState().token) {
            throw new Error('Please sign in first.');
        }

        const movies = get().movies;

        if (!movies.some(movie => movie.id === id)) {
            throw new Error('Movie not found.');
        }

        const rating = changes.personalRating;

        if (
            rating !== undefined &&
            rating !== null &&
            (!Number.isInteger(rating) || rating < 0 || rating > 10)
        ) {
            throw new Error('Rating must be between 0 and 10.');
        }

        const updatedMovies = movies.map(movie =>
            movie.id === id
                ? { ...movie, ...changes }
                : movie
        );

        const warning = persist(updatedMovies);

        set({
            movies: updatedMovies,
            notice: warning ?? 'Your collection has been updated.'
        });
    },

    clearNotice: () => set({ notice: null })
}));