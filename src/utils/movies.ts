import type { Movie, Filters } from '../types/movie';
import { genres } from '../types/movie';
import type { MovieFormData, Errors } from '../types/movie';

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


function isValidUrl(value: string): boolean {
    try {
        const url = new URL(value);

        return url.protocol === 'http:' ||
            url.protocol === 'https:';
    } catch {
        return false;
    }
}

export function validateMovie(data: MovieFormData): Errors {
    const errors: Errors = {};
    const currentYear = new Date().getFullYear();

    if (data.title.trim().length < 2) {
        errors.title = 'Enter at least 2 characters.';
    }

    if (data.description.trim().length < 10) {
        errors.description = 'Enter at least 10 characters.';
    }

    if (!data.director.trim()) {
        errors.director = 'Director is required.';
    }

    if (!genres.includes(data.genre)) {
        errors.genre = 'Select a valid genre.';
    }

    if (
        !Number.isInteger(data.releaseYear) ||
        data.releaseYear < 1888 ||
        data.releaseYear > currentYear + 2
    ) {
        errors.releaseYear = 'Enter a valid release year.';
    }

    if (
        !Number.isInteger(data.duration) ||
        data.duration < 1 ||
        data.duration > 600
    ) {
        errors.duration = 'Enter a duration between 1 and 600 minutes.';
    }

    if (
        !Number.isFinite(data.rating) ||
        data.rating < 0 ||
        data.rating > 10
    ) {
        errors.rating = 'Rating must be between 0 and 10.';
    }

    if (!isValidUrl(data.posterUrl.trim())) {
        errors.posterUrl = 'Enter a valid poster URL.';
    }

    if (data.backdropUrl && !isValidUrl(data.backdropUrl.trim())) {
        errors.backdropUrl = 'Enter a valid backdrop URL.';
    }

    if (data.notes.length > 500) {
        errors.notes = 'Notes cannot exceed 500 characters.';
    }

    return errors;
}

export function getStats(movies: Movie[]) {
    const savedMovies = movies.filter(movie => movie.inWatchlist);

    const watched = savedMovies.filter(
        movie => movie.watchStatus === 'watched'
    ).length;

    const unwatched = savedMovies.length - watched;

    const totalWatched = movies.filter(
        movie => movie.watchStatus === 'watched'
    ).length;

    const ratings = movies
        .map(movie => movie.personalRating)
        .filter((rating): rating is number => rating !== null);

    const averageRating = ratings.length > 0
        ? ratings.reduce((total, rating) => total + rating, 0)
            / ratings.length
        : null;

    const progress = savedMovies.length > 0
        ? Math.round((watched / savedMovies.length) * 100)
        : 0;

    return {
        total: movies.length,
        saved: savedMovies.length,
        watched,
        unwatched,
        totalWatched,
        averageRating,
        progress
    };
}

