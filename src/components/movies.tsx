import { Link } from 'react-router-dom';
import type { Movie } from '../types/movie';
import { Poster, Rating, SaveButton } from './common';
import { useMovieActions } from '../hooks/useMovieActions';

export function MovieCard({
    movie,
    watchControls = false
}: {
    movie: Movie;
    watchControls?: boolean;
}) {
    const { change, error } = useMovieActions();

    return (
        <article className="movie-card">

            <div className="movie-art">

                <Link
                    to={`/movies/${movie.id}`}
                    className="poster-link"
                    aria-label={`View ${movie.title}`}
                >
                    <Poster movie={movie} />
                </Link>

                <SaveButton
                    saved={movie.inWatchlist}
                    title={movie.title}
                    compact
                    onClick={() =>
                        change(movie.id, {
                            inWatchlist: !movie.inWatchlist
                        })
                    }
                />

                {movie.watchStatus === 'watched' && (
                    <span className="watched-tag">
                        ✓ Watched
                    </span>
                )}

            </div>

            <div className="movie-info">

                <div className="movie-meta">
                    <span>
                        {movie.releaseYear} · {movie.genre}
                    </span>

                    <Rating value={movie.rating} />
                </div>

                <Link
                    to={`/movies/${movie.id}`}
                    className="movie-title"
                >
                    {movie.title}
                </Link>

                {watchControls && (
                    <>
                        <button
                            className="btn outline small"
                            onClick={() =>
                                change(movie.id, {
                                    watchStatus:
                                        movie.watchStatus === 'watched'
                                            ? 'unwatched'
                                            : 'watched'
                                })
                            }
                        >
                            {movie.watchStatus === 'watched'
                                ? 'Mark unwatched'
                                : 'Mark watched'}
                        </button>

                        <Link
                            className="personal-link"
                            to={`/movies/${movie.id}`}
                        >
                            {movie.personalRating === null
                                ? 'Rate this movie'
                                : `Your rating: ${movie.personalRating}/10`}
                        </Link>
                    </>
                )}

                {error && (
                    <p className="field-error" role="alert">
                        {error}
                    </p>
                )}

            </div>

        </article>
    );
}

export function MovieGrid({
    movies,
    watchControls = false
}: {
    movies: Movie[];
    watchControls?: boolean;
}) {
    return (
        <div className="movie-grid">
            {movies.map(movie => (
                <MovieCard
                    key={movie.id}
                    movie={movie}
                    watchControls={watchControls}
                />
            ))}
        </div>
    );
}