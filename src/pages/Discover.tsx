import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Movie } from '../types/movie';
import { MovieGrid } from '../components/movies';
import { Poster, Rating, Empty } from '../components/common';
import {ArrowUpRight, Play, Clock, Film,Bookmark, CheckCircle2} from 'lucide-react';
import { useMovieActions } from '../hooks/useMovieActions';
import { getStats } from '../utils/movies';
import { SaveButton } from '../components/common';


export default function Discover({ movies }: { movies: Movie[] }) {
    const [selected, setSelected] = useState(0);
    const { change, error } = useMovieActions();
    const stats = getStats(movies);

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

                <div className="container hero-inner">

                    <div className="hero-content">

                        <div className="eyebrow hero-eyebrow">
                            <span className="live-dot" />

                            THE EDITOR'S PICK

                            <span className="eyebrow-divider" />

                            {String(selected + 1).padStart(2, '0')}
                            {' / '}
                            {String(featured.length).padStart(2, '0')}
                        </div>

                        <p className="hero-intro">
                            THE ART OF WATCHING.
                        </p>

                        <h1>{activeMovie.title}</h1>

                        <div className="hero-meta">

                            <Rating value={activeMovie.rating} />

                            <span>{activeMovie.releaseYear}</span>

                            <span>
                                <Clock size={15} />

                                {Math.floor(activeMovie.duration / 60)}h
                                {' '}
                                {activeMovie.duration % 60}m
                            </span>

                            <span className="genre-chip">
                                {activeMovie.genre}
                            </span>

                        </div>

                        <p className="hero-description">
                            {activeMovie.description}
                        </p>

                        <div className="actions">

                            <Link
                                className="btn primary"
                                to={`/movies/${activeMovie.id}`}
                            >
                                <Play size={17} fill="currentColor" />
                                Explore film
                                <ArrowUpRight size={17} />
                            </Link>

                            <SaveButton
                                saved={activeMovie.inWatchlist}
                                title={activeMovie.title}
                                onClick={() =>
                                    change(activeMovie.id, {
                                        inWatchlist: !activeMovie.inWatchlist
                                    })
                                }
                            />

                        </div>

                        {error && (
                            <p className="field-error" role="alert">
                                {error}
                            </p>
                        )}

                    </div>

                    <div className="hero-poster">

                        <Poster movie={activeMovie} />

                        <div className="hero-poster-caption">
                            <span>FEATURED FILM</span>
                            <span>{activeMovie.releaseYear}</span>
                        </div>

                    </div>

                    <div className="hero-dots" aria-label="Featured films">

                        {featured.map((movie, index) => (
                            <button
                                key={movie.id}
                                type="button"
                                aria-label={`Feature ${movie.title}`}
                                aria-pressed={selected === index}
                                className={selected === index ? 'selected' : ''}
                                onClick={() => setSelected(index)}
                            />
                        ))}

                    </div>

                </div>

            </section>
        
            
            <section className="container intro-strip">

                <div>

                    <span className="eyebrow">
                        YOUR PERSONAL CINEMA
                    </span>

                    <h2>Good films. <em>Great memories.</em></h2>

                    <p>
                        Discover stories worth watching, save your
                        favourites and make every movie count.
                    </p>

                </div>

                <div className="quick-stats">

                    <div>
                        <Film size={20} />
                        <strong>{stats.total}</strong>
                        <span>In catalogue</span>
                    </div>

                    <div>
                        <Bookmark size={20} />
                        <strong>{stats.saved}</strong>
                        <span>Watchlist</span>
                    </div>

                    <div>
                        <CheckCircle2 size={20} />
                        <strong>{stats.watched}</strong>
                        <span>Watched</span>
                    </div>

                </div>

            </section>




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
