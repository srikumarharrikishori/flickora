import { genres } from '../types/movie';
import type { Movie } from '../types/movie';
import type { MovieFormData } from '../types/movie';
import { validateMovie } from '../utils/movies';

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


export async function createMovie(
    movies: Movie[],
    data: MovieFormData
): Promise<Movie> {

    if (Object.keys(validateMovie(data)).length > 0) {
        throw new Error('Check the movie information.');
    }

    const id = Math.max(
        0,
        ...movies.map(movie => movie.id)
    ) + 1;

    return {
        ...data,
        title: data.title.trim(),
        director: data.director.trim(),
        description: data.description.trim(),
        posterUrl: data.posterUrl.trim(),
        backdropUrl: data.backdropUrl?.trim() || undefined,
        id,
        createdAt: new Date().toISOString()
    };
}

export async function updateMovie(
    movie: Movie,
    data: MovieFormData
): Promise<Movie> {

    if (Object.keys(validateMovie(data)).length > 0) {
        throw new Error('Check the movie information.');
    }

    return {
        ...movie,
        ...data,
        id: movie.id,
        title: data.title.trim(),
        director: data.director.trim(),
        description: data.description.trim(),
        posterUrl: data.posterUrl.trim(),
        backdropUrl: data.backdropUrl?.trim() || undefined,
        createdAt: movie.createdAt,
        posterFallback: data.posterUrl.trim() === movie.posterUrl
            ? movie.posterFallback
            : undefined
    };
}

export async function deleteMovie(
    movies: Movie[],
    id: number
): Promise<Movie[]> {

    if (!movies.some(movie => movie.id === id)) {
        throw new Error('Movie not found.');
    }

    return movies.filter(movie => movie.id !== id);
}