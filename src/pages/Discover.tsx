import { Link } from 'react-router-dom';
import type { Movie } from '../types/movie';
import { MovieGrid } from '../components/movies';

export default function Discover({ movies }: { movies: Movie[] }) {
    return (
        <section>
            <h1>Discover movies</h1>

            <MovieGrid movies={movies.slice(0, 6)} />

            <Link className="btn primary" to="/movies">
                Browse all movies
            </Link>
        </section>
    );
}