import { Link, useParams } from 'react-router-dom';
import type { Movie } from '../types/movie';
import { Poster, Rating, Empty } from '../components/common';

export default function Details({ movies }: { movies: Movie[] }) {
    const { id } = useParams();

    const movie = movies.find(item => String(item.id) === id);

    if (!movie) {
        return (
            <div>
                <Empty title="Movie not found" />

                <Link className="btn primary" to="/movies">
                    Back to movies
                </Link>
            </div>
        );
    }

    return (
        <section className="details-page">

            <Link className="back" to="/movies">
                ← Back to movies
            </Link>

            <div className="detail-grid">

                <div className="detail-poster">
                    <Poster movie={movie} />
                </div>

                <div className="detail-content">

                    <span className="eyebrow">{movie.genre}</span>

                    <h1>{movie.title}</h1>

                    <div className="detail-meta">
                        <Rating value={movie.rating} />
                        <span>{movie.releaseYear}</span>
                        <span>{movie.duration} min</span>
                    </div>

                    <div className="detail-description">
                        <h2>Overview</h2>
                        <p>{movie.description}</p>
                    </div>

                    <dl className="film-facts">

                        <div>
                            <dt>Director</dt>
                            <dd>{movie.director}</dd>
                        </div>

                        <div>
                            <dt>Genre</dt>
                            <dd>{movie.genre}</dd>
                        </div>

                        <div>
                            <dt>Release year</dt>
                            <dd>{movie.releaseYear}</dd>
                        </div>

                        <div>
                            <dt>Duration</dt>
                            <dd>{movie.duration} minutes</dd>
                        </div>

                        <div>
                            <dt>Watch status</dt>
                            <dd>
                                {movie.watchStatus === 'watched'
                                    ? 'Watched'
                                    : 'Unwatched'}
                            </dd>
                        </div>

                        <div>
                            <dt>Personal rating</dt>
                            <dd>
                                {movie.personalRating === null
                                    ? 'Not rated yet'
                                    : `${movie.personalRating}/10`}
                            </dd>
                        </div>

                    </dl>

                </div>

            </div>

        </section>
    );
}