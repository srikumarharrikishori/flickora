import { useEffect, useState } from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import { getMovies } from './services/movieService';
import type { Movie } from './types/movie';
import { Busy, Empty, Failure } from './components/common';
import { Layout } from './components/layout';
import Discover from './pages/Discover';
import Catalogue from './pages/Catalogue';
import Details from './pages/Details';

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

    const status = loading ? (
        <Busy />
    ) : error ? (
        <Failure message={error} retry={retry} />
    ) : movies.length === 0 ? (
        <Empty title="No movies found" />
    ) : null;

    return (
        <Routes>
            <Route element={<Layout />}>
                <Route
                    index
                    element={status ?? <Discover movies={movies} />}
                />

                <Route
                    path="movies"
                    element={status ?? <Catalogue movies={movies} />}
                />

                <Route
                    path="movies/:id"
                    element={status ?? <Details movies={movies} />}
                />


                <Route
                    path="*"
                    element={
                        <div className="empty">
                            <h1>404 - Page not found</h1>
                            <Link className="btn primary" to="/">
                                Back to Discover
                            </Link>
                        </div>
                    }
                />
            </Route>
        </Routes>
    );
}

export default App;