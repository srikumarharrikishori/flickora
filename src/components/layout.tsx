import {
    Link,
    NavLink,
    Outlet,
    useNavigate
} from 'react-router-dom';

import { useAuthStore } from '../store/authStore';
import { useMovieStore } from '../store/movieStore';

export function Logo() {
    return (
        <Link to="/" className="logo" aria-label="Flickora home">
            <img
                className="logo-mark"
                src={`${import.meta.env.BASE_URL}favicon.svg`}
                alt=""
            />

            <span className="wordmark">
                <span className="wordmark-accent">Flick</span>ora.
            </span>
        </Link>
    );
}

export function Layout() {
    const token = useAuthStore(state => state.token);
    const logout = useAuthStore(state => state.logout);
    const navigate = useNavigate();
    const notice = useMovieStore(state => state.notice);
    const clearNotice = useMovieStore(state => state.clearNotice);


    function handleLogout() {
        logout();
        navigate('/');
    }

    return (
        <>
            <header className="header">
                <div className="nav-wrap">

                    <Logo />

                    <nav className="nav" aria-label="Main navigation">
                        <NavLink to="/" end>Discover</NavLink>
                        <NavLink to="/movies">Movies</NavLink>
                        <NavLink to="/watchlist">Watchlist</NavLink>
                        <NavLink to="/dashboard">Dashboard</NavLink>
                    </nav>

                    <div className="nav-actions">
                        {token && (
                            <Link className="btn primary" to="/movies/new">
                                + Add movie
                            </Link>
                        )}
                        {token ? (
                            <button
                                className="btn outline"
                                onClick={handleLogout}
                            >
                                Sign out
                            </button>
                        ) : (
                            <Link className="btn primary" to="/login">
                                Sign in
                            </Link>
                        )}
                    </div>

                </div>
            </header>

            <main className="container">
                <Outlet />
            </main>

            <footer className="footer">
                <div className="container">
                    <Logo />
                    <p>Your cinema, your collection.</p>
                </div>
            </footer>

            {notice && (
                <div className="toast" role="status">
                    <span>{notice}</span>

                    <button
                        type="button"
                        aria-label="Dismiss message"
                        onClick={clearNotice}
                    >
                        ×
                    </button>
                </div>
            )}
        </>
    );
}