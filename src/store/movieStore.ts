import { create } from 'zustand';
import type { Movie } from '../types/movie';
import { getMovies, persist } from '../services/movieService';

interface MovieState {
    movies: Movie[];
    loading: boolean;
    loaded: boolean;
    error: string | null;
    load: () => Promise<void>;
}

export const useMovieStore = create<MovieState>((set, get) => ({
    movies: [],
    loading: false,
    loaded: false,
    error: null,

    load: async () => {
        if (get().loading || get().loaded) {
            return;
        }

        set({
            loading: true,
            error: null
        });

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
    }
}));