import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Movie } from '../types/movie';
import { MovieGrid } from '../components/movies';
import { Empty } from '../components/common';

export default function Watchlist({ movies }: { movies: Movie[] }) {
    const [status, setStatus] = useState('all');

    const savedMovies = movies.filter(movie => movie.inWatchlist);

    const visibleMovies = savedMovies.filter(movie =>
        status === 'all' || movie.watchStatus === status
    );

    return (
        <section className="watchlist-page">

            <div className="catalogue-heading">
                <h1>My <em>watchlist.</em></h1>
                <p>{savedMovies.length} saved movies</p>
            </div>

            <div className="watchlist-filters">
                {['all', 'watched', 'unwatched'].map(option => (
                    <button
                        key={option}
                        className={
                            `btn ${status === option ? 'aurora' : 'outline'}`
                        }
                        aria-pressed={status === option}
                        onClick={() => setStatus(option)}
                    >
                        {option === 'all'
                            ? 'All movies'
                            : option === 'watched'
                                ? 'Watched'
                                : 'Unwatched'}
                    </button>
                ))}
            </div>

            {savedMovies.length === 0 ? (
                <>
                    <Empty title="Your watchlist is empty" />

                    <Link className="btn primary" to="/movies">
                        Browse movies
                    </Link>
                </>
            ) : visibleMovies.length === 0 ? (
                <Empty title="No matching movies" />
            ) : (
                <MovieGrid movies={visibleMovies} watchControls />
            )}

        </section>
    );
}