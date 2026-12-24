import { Link, NavLink, Outlet } from 'react-router-dom';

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
    return (
        <>
            <header className="header">
                <div className="nav-wrap">
                    <Logo />

                    <nav className="nav" aria-label="Main navigation">
                        <NavLink to="/" end>Discover</NavLink>
                        <NavLink to="/movies">Movies</NavLink>
                    </nav>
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
        </>
    );
}