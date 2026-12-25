import { useEffect } from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import { useMovieStore } from './store/movieStore';
import { Busy, Failure } from './components/common';
import { Layout } from './components/layout';
import Discover from './pages/Discover';
import Catalogue from './pages/Catalogue';
import Details from './pages/Details';

function App() {
    const movies = useMovieStore(state => state.movies);
    const loading = useMovieStore(state => state.loading);
    const loaded = useMovieStore(state => state.loaded);
    const error = useMovieStore(state => state.error);
    const load = useMovieStore(state => state.load);

    useEffect(() => {
        void load();
    }, [load]);

    const status = error ? (
        <Failure
            message={error}
            retry={() => void load()}
        />
    ) : loading || !loaded ? (
        <Busy />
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