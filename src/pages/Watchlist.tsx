import { Link } from 'react-router-dom';
import type { Movie } from '../types/movie';
import { MovieGrid } from '../components/movies';
import { Empty } from '../components/common';

export default function Watchlist({ movies }: { movies: Movie[] }) {
    const savedMovies = movies.filter(movie => movie.inWatchlist);

    return (
        <section>
            <h1>My watchlist</h1>

            <p>{savedMovies.length} saved movies</p>

            {savedMovies.length === 0 ? (
                <>
                    <Empty title="Your watchlist is empty" />

                    <Link className="btn primary" to="/movies">
                        Browse movies
                    </Link>
                </>
            ) : (
                <MovieGrid movies={savedMovies} />
            )}
        </section>
    );
}
