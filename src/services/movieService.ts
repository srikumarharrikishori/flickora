import { genres } from '../types/movie';
import type { Movie } from '../types/movie';

const STORAGE_KEY = 'flickora.movies.v1';

export function isMovie(value: unknown): value is Movie {
    if (typeof value !== 'object' || value === null) {
        return false;
    }

    const movie = value as Partial<Movie>;

    return (
        typeof movie.id === 'number' &&
        Number.isSafeInteger(movie.id) &&
        typeof movie.title === 'string' &&
        typeof movie.description === 'string' &&
        typeof movie.director === 'string' &&
        typeof movie.releaseYear === 'number' &&
        typeof movie.genre === 'string' &&
        genres.includes(movie.genre) &&
        typeof movie.duration === 'number' &&
        typeof movie.rating === 'number' &&
        typeof movie.posterUrl === 'string' &&
        typeof movie.inWatchlist === 'boolean' &&
        (movie.watchStatus === 'watched' ||
            movie.watchStatus === 'unwatched') &&
        (movie.personalRating === null ||
            typeof movie.personalRating === 'number') &&
        typeof movie.notes === 'string' &&
        typeof movie.createdAt === 'string' &&
        (movie.posterFallback === undefined ||
            typeof movie.posterFallback === 'string') &&
        (movie.backdropUrl === undefined ||
            typeof movie.backdropUrl === 'string')
    );
}

export function isCollection(value: unknown): value is Movie[] {
    return (
        Array.isArray(value) &&
        value.every(isMovie) &&
        new Set(value.map(movie => movie.id)).size === value.length
    );
}

export async function getMovies(): Promise<Movie[]> {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);

        if (stored !== null) {
            const data: unknown = JSON.parse(stored);

            if (isCollection(data)) {
                return data;
            }
        }
    } catch {
        // Use the original JSON if stored data is unavailable.
    }

    const response = await fetch(
        `${import.meta.env.BASE_URL}data/movies.json`
    );

    if (!response.ok) {
        throw new Error('Unable to load movies.');
    }

    const data: unknown = await response.json();

    if (!isCollection(data)) {
        throw new Error('Invalid movie data.');
    }

    return data;
}

export function persist(movies: Movie[]): string | null {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(movies)
        );

        return null;
    } catch {
        return 'Changes could not be saved to browser storage.';
    }
}