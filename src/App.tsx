import { useEffect, useState } from 'react';
import { getMovies } from './services/movieService';
import type { Movie } from './types/movie';

function App() {
    const [movies, setMovies] = useState<Movie[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        async function loadMovies() {
            try {
                const data = await getMovies();
                setMovies(data);
            } catch {
                setError('Failed to load movies.');
            } finally {
                setLoading(false);
            }
        }

        void loadMovies();
    }, []);

    return (
        <main className="container">
            <h1 className="wordmark">
                <span className="wordmark-accent">Flick</span>ora.
            </h1>

            <p>Your personal movie watchlist.</p>

            {loading ? (
                <p>Loading movies...</p>
            ) : error ? (
                <p role="alert">{error}</p>
            ) : movies.length === 0 ? (
                <p>No movies found.</p>
            ) : (
                <p>{movies.length} movies available.</p>
            )}
        </main>
    );
}

export default App;