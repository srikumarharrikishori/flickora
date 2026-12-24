import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Movie } from '../types/movie';
import { MovieGrid } from '../components/movies';
import { Poster, Rating, Empty } from '../components/common';

export default function Discover({ movies }: { movies: Movie[] }) {
    const [selected, setSelected] = useState(0);

    const featured = movies.slice(0, 4);
    const activeMovie = featured[selected] ?? featured[0];

    const latestMovies = [...movies]
        .sort((a, b) => b.releaseYear - a.releaseYear)
        .slice(0, 6);

    const topRatedMovies = [...movies]
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 6);

    if (!activeMovie) {
        return <Empty title="No movies found" />;
    }

    return (
        <div className="discover">

            <section className="discover-hero">

                {activeMovie.backdropUrl && (
                    <img
                        key={activeMovie.id}
                        className="hero-backdrop"
                        src={activeMovie.backdropUrl}
                        alt=""
                        onError={event => {
                            event.currentTarget.style.display = 'none';
                        }}
                    />
                )}

                <div className="hero-shade" />

                <div className="hero-content">

                    <div className="eyebrow">Featured movie</div>

                    <h1>{activeMovie.title}</h1>

                    <div className="hero-meta">
                        <Rating value={activeMovie.rating} />
                        <span>{activeMovie.releaseYear}</span>
                        <span>{activeMovie.genre}</span>
                        <span>{activeMovie.duration} min</span>
                    </div>

                    <p className="hero-description">
                        {activeMovie.description}
                    </p>

                    <Link
                        className="btn primary"
                        to={`/movies/${activeMovie.id}`}
                    >
                        View movie
                    </Link>

                </div>

                <div className="hero-poster">
                    <Poster movie={activeMovie} />
                </div>

            </section>

            <div className="featured-options"
                 aria-label="Featured movie selection">

                {featured.map((movie, index) => (
                    <button
                        key={movie.id}
                        className={selected === index ? 'active' : ''}
                        aria-pressed={selected === index}
                        onClick={() => setSelected(index)}
                        type="button"
                    >
                        {movie.title}
                    </button>
                ))}

            </div>

            <section className="discover-section">
                <div className="section-heading">
                    <h2>New releases</h2>
                    <Link to="/movies">View all →</Link>
                </div>

                <MovieGrid movies={latestMovies} />
            </section>

            <section className="discover-section">
                <div className="section-heading">
                    <h2>Top rated movies</h2>
                </div>

                <p className="rating-note">
                    Based on demo catalogue ratings.
                </p>

                <MovieGrid movies={topRatedMovies} />
            </section>

        </div>
    );
}
