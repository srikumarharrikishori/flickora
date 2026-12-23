import { useEffect, useState } from 'react';
import { getMovies } from './services/movieService';
import type { Movie } from './types/movie';
import { Busy, Empty, Failure } from './components/common';
import { MovieGrid } from './components/movies';

function App() {
    const [movies, setMovies] = useState<Movie[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [attempt, setAttempt] = useState(0);

    useEffect(() => {
        let active = true;

        async function loadMovies() {
            try {
                const data = await getMovies();
                if (active) setMovies(data);
            } catch {
                if (active) setError('Failed to load movies.');
            } finally {
                if (active) setLoading(false);
            }
        }

        void loadMovies();

        return () => {
            active = false;
        };
    }, [attempt]);

    function retry() {
        setLoading(true);
        setError('');
        setAttempt(previous => previous + 1);
    }

    return (
        <main className="container">
            <h1 className="wordmark">
                <span className="wordmark-accent">Flick</span>ora.
            </h1>

            <p>Your personal movie watchlist.</p>

            {loading ? (
                <Busy />
            ) : error ? (
                <Failure message={error} retry={retry} />
            ) : movies.length === 0 ? (
                <Empty title="No movies found" />
            ) : (
                <MovieGrid movies={movies} />
            )}
        </main>
    );
}

export default App;