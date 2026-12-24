import { Link } from 'react-router-dom';
import type { Movie } from '../types/movie';
import { Poster, Rating } from './common';

export function MovieCard({ movie }: { movie: Movie }) {
    return (
        <article className="movie-card">

            <Link
                to={`/movies/${movie.id}`}
                className="poster-link"
                aria-label={`View ${movie.title}`}
            >
                <Poster movie={movie} />
            </Link>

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

            </div>

        </article>
    );
}

export function MovieGrid({ movies }: { movies: Movie[] }) {
    return (
        <div className="movie-grid">
            {movies.map(movie => (
                <MovieCard key={movie.id} movie={movie} />
            ))}
        </div>
    );
}