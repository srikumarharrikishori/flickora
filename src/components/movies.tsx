import type { Movie } from '../types/movie';
import { Poster, Rating } from './common';

export function MovieCard({ movie }: { movie: Movie }) {
    return (
        <article className="movie-card">
            <Poster movie={movie} />

            <div className="movie-info">
                <div className="movie-meta">
                    <span>
                        {movie.releaseYear} · {movie.genre}
                    </span>

                    <Rating value={movie.rating} />
                </div>

                <h3 className="movie-title">{movie.title}</h3>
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
