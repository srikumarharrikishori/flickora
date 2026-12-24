import type { Movie } from '../types/movie';
import { MovieGrid } from '../components/movies';

export default function Catalogue({ movies }: { movies: Movie[] }) {
    return (
        <section>
            <h1>Movie collection</h1>

            <p>{movies.length} movies available.</p>

            <MovieGrid movies={movies} />
        </section>
    );
}
