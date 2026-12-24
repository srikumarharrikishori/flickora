import { useState } from 'react';
import { genres } from '../types/movie';
import type { Movie, Filters, Sort } from '../types/movie';
import { MovieGrid } from '../components/movies';
import { Empty } from '../components/common';
import { defaultFilters, filterMovies } from '../utils/movies';

const PAGE_SIZE = 12;

export default function Catalogue({ movies }: { movies: Movie[] }) {
    const [filters, setFilters] = useState<Filters>(defaultFilters);
    const [page, setPage] = useState(1);

    const filteredMovies = filterMovies(movies, filters);

    const totalPages = Math.max(
        1,
        Math.ceil(filteredMovies.length / PAGE_SIZE)
    );

    const currentPage = Math.min(page, totalPages);

    const visibleMovies = filteredMovies.slice(
        (currentPage - 1) * PAGE_SIZE,
        currentPage * PAGE_SIZE
    );

    function updateFilters(changes: Partial<Filters>) {
        setFilters(previous => ({ ...previous, ...changes }));
        setPage(1);
    }

    function resetFilters() {
        setFilters(defaultFilters);
        setPage(1);
    }

    return (
        <section className="catalogue-page">

            <div className="catalogue-heading">
                <h1>Explore <em>movies.</em></h1>
                <p>Discover films for your next movie night.</p>
            </div>

            <div className="filters">

                <label>
                    Search
                    <input
                        type="search"
                        placeholder="Search movies or directors..."
                        value={filters.search}
                        onChange={event =>
                            updateFilters({ search: event.target.value })
                        }
                    />
                </label>

                <label>
                    Genre
                    <select
                        value={filters.genre}
                        onChange={event =>
                            updateFilters({ genre: event.target.value })
                        }
                    >
                        <option value="all">All genres</option>

                        {genres.map(genre => (
                            <option key={genre} value={genre}>
                                {genre}
                            </option>
                        ))}
                    </select>
                </label>

                <label>
                    Watch status
                    <select
                        value={filters.status}
                        onChange={event =>
                            updateFilters({ status: event.target.value })
                        }
                    >
                        <option value="all">All movies</option>
                        <option value="watched">Watched</option>
                        <option value="unwatched">Unwatched</option>
                    </select>
                </label>

                <label>
                    Sort by
                    <select
                        value={filters.sort}
                        onChange={event =>
                            updateFilters({
                                sort: event.target.value as Sort
                            })
                        }
                    >
                        <option value="featured">Featured</option>
                        <option value="title-asc">Title A-Z</option>
                        <option value="title-desc">Title Z-A</option>
                        <option value="rating-desc">Highest rated</option>
                        <option value="rating-asc">Lowest rated</option>
                        <option value="year-desc">Newest first</option>
                        <option value="year-asc">Oldest first</option>
                    </select>
                </label>

                <button
                    className="btn outline"
                    type="button"
                    onClick={resetFilters}
                >
                    Clear filters
                </button>

            </div>

            <p className="results-count" aria-live="polite">
                {filteredMovies.length} movies found
            </p>

            {filteredMovies.length === 0 ? (
                <Empty title="No matching movies found" />
            ) : (
                <MovieGrid movies={visibleMovies} />
            )}

            {totalPages > 1 && (
                <nav className="pagination" aria-label="Movie pages">

                    <button
                        className="btn outline"
                        disabled={currentPage === 1}
                        onClick={() => setPage(currentPage - 1)}
                    >
                        Previous
                    </button>

                    <span>
                        Page {currentPage} of {totalPages}
                    </span>

                    <button
                        className="btn outline"
                        disabled={currentPage === totalPages}
                        onClick={() => setPage(currentPage + 1)}
                    >
                        Next
                    </button>

                </nav>
            )}

        </section>
    );
}