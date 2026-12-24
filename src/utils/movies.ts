import type { Movie, Filters } from '../types/movie';

export const defaultFilters: Filters = {
    search: '',
    genre: 'all',
    status: 'all',
    sort: 'featured'
};

export function filterMovies(movies: Movie[], filters: Filters): Movie[] {
    const search = filters.search.trim().toLowerCase();

    const filtered = movies.filter(movie => {
        const matchesSearch =
            movie.title.toLowerCase().includes(search) ||
            movie.director.toLowerCase().includes(search);

        const matchesGenre =
            filters.genre === 'all' ||
            movie.genre === filters.genre;

        const matchesStatus =
            filters.status === 'all' ||
            movie.watchStatus === filters.status;

        return matchesSearch && matchesGenre && matchesStatus;
    });

    switch (filters.sort) {
        case 'title-asc':
            return filtered.sort((a, b) => a.title.localeCompare(b.title));

        case 'title-desc':
            return filtered.sort((a, b) => b.title.localeCompare(a.title));

        case 'rating-desc':
            return filtered.sort((a, b) => b.rating - a.rating);

        case 'rating-asc':
            return filtered.sort((a, b) => a.rating - b.rating);

        case 'year-desc':
            return filtered.sort((a, b) => b.releaseYear - a.releaseYear);

        case 'year-asc':
            return filtered.sort((a, b) => a.releaseYear - b.releaseYear);

        default:
            return filtered;
    }
}
