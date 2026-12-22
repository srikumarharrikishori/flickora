import type { Movie } from '../types/movie';

export async function getMovies(): Promise<Movie[]> {
    const response = await fetch(
        `${import.meta.env.BASE_URL}data/movies.json`
    );

    if (!response.ok) {
        throw new Error('Unable to load movies.');
    }

    const movies: Movie[] = await response.json();

    return movies;
}