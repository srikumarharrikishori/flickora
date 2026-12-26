import { useEffect, useState } from 'react';
import { Search, UserRound } from 'lucide-react';

import {
    Link,
    NavLink,
    Outlet,
    useNavigate,
    useLocation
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
    const [menuOpen, setMenuOpen] = useState(false);

    const token = useAuthStore(state => state.token);
    const logout = useAuthStore(state => state.logout);

    const notice = useMovieStore(state => state.notice);
    const clearNotice = useMovieStore(state => state.clearNotice);

    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const pageNames: Record<string, string> = {
            '/': 'Discover',
            '/movies': 'Movies',
            '/watchlist': 'Watchlist',
            '/dashboard': 'Dashboard',
            '/login': 'Sign in',
            '/movies/new': 'Add movie'
        };

        const pageName = pageNames[location.pathname] ??
            (location.pathname.endsWith('/edit')
                ? 'Edit movie'
                : 'Movie details');

        document.title = `${pageName} | Flickora`;

        window.scrollTo(0, 0);

    }, [location.pathname]);

    function handleLogout() {
        logout();
        setMenuOpen(false);
        navigate('/');
    }

    function closeMenu() {
        setMenuOpen(false);
    }

    return (
        <>
            <a
                className="skip-link"
                href="#main-content"
                onClick={event => {
                    event.preventDefault();
                    document.getElementById('main-content')?.focus();
                }}
            >
                Skip to content
            </a>

            <header className="header">

                <div className="nav-wrap">

                    <Logo />

                    <button
                        className="mobile-toggle"
                        type="button"
                        aria-expanded={menuOpen}
                        aria-controls="navigation-panel"
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        {menuOpen ? '✕ Close' : '☰ Menu'}
                    </button>

                    <div
                        id="navigation-panel"
                        className={`nav-panel ${menuOpen ? 'open' : ''}`}
                    >

                        <nav className="nav" aria-label="Main navigation">

                            <NavLink to="/" end onClick={closeMenu}>
                                Discover
                            </NavLink>

                            <NavLink to="/movies" onClick={closeMenu}>
                                Movies
                            </NavLink>

                            <NavLink to="/watchlist" onClick={closeMenu}>
                                Watchlist
                            </NavLink>

                            <NavLink to="/dashboard" onClick={closeMenu}>
                                Dashboard
                            </NavLink>

                        </nav>

                        <div className="nav-actions">

                            <Link
                                className="search-nav"
                                to="/movies"
                                aria-label="Search movies"
                                onClick={closeMenu}
                            >
                                <Search size={21} />
                            </Link>


                            {token && (
                                <Link
                                    className="btn primary"
                                    to="/movies/new"
                                    onClick={closeMenu}
                                >
                                    + Add movie
                                </Link>
                            )}

                            {token ? (
                                <button
                                    className="btn outline"
                                    type="button"
                                    onClick={handleLogout}
                                >
                                    Sign out
                                </button>
                            ) : (
                                <Link
                                    className="btn primary"
                                    to="/login"
                                    onClick={closeMenu}
                                >
                                    <UserRound size={17} />
                                    Sign in
                                </Link>
                            )}

                        </div>

                    </div>

                </div>

            </header>

            <main
                id="main-content"
                className="container"
                tabIndex={-1}
            >
                <Outlet />
            </main>

            <footer className="footer">

                <div className="container footer-inner">

                    <div>
                        <Logo />
                        <p>Your cinema, your collection.</p>
                    </div>

                    <div className="footer-links">
                        <Link to="/movies">Browse movies</Link>
                        <Link to="/watchlist">My watchlist</Link>
                    </div>

                    <small>Flickora · Personal movie tracker</small>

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