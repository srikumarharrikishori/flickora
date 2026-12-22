export const genres = [
    'Action',
    'Adventure',
    'Animation',
    'Comedy',
    'Crime',
    'Drama',
    'Fantasy',
    'Horror',
    'Romance',
    'Sci-Fi',
    'Thriller'
] as const;

export type Genre = typeof genres[number];

export type WatchStatus = 'watched' | 'unwatched';

export interface Movie {
    id: number;
    title: string;
    description: string;
    director: string;
    releaseYear: number;
    genre: Genre;
    duration: number;
    rating: number;
    posterUrl: string;
    backdropUrl?: string;
    posterFallback?: string;
    inWatchlist: boolean;
    watchStatus: WatchStatus;
    personalRating: number | null;
    notes: string;
    createdAt: string;
}

export type MovieFormData = Omit<
    Movie,
    'id' | 'createdAt' | 'posterFallback'
>;

export type Sort =
    | 'featured'
    | 'title-asc'
    | 'title-desc'
    | 'rating-desc'
    | 'rating-asc'
    | 'year-desc'
    | 'year-asc';

export interface Filters {
    search: string;
    genre: string;
    status: string;
    sort: Sort;
}

export type Errors = Partial<
    Record<keyof MovieFormData, string>
>;