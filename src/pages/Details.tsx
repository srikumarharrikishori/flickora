import type { Movie } from '../types/movie';
import {Poster,Rating,Empty,SaveButton,ConfirmDialog} from '../components/common';
import { useMovieActions } from '../hooks/useMovieActions';
import { useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { useMovieStore } from '../store/movieStore';

export default function Details({ movies }: { movies: Movie[] }) {
    const { id } = useParams();
    const { change, error: actionError } = useMovieActions();

    const movie = movies.find(item => String(item.id) === id);
    const navigate = useNavigate();
    const token = useAuthStore(state => state.token);
    const remove = useMovieStore(state => state.remove);

    const [confirmDelete, setConfirmDelete] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const [deleteError, setDeleteError] = useState('');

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

    async function handleDelete(movieId: number) {
    setDeleting(true);
    setDeleteError('');

    try {
        await remove(movieId);

        setConfirmDelete(false);
        navigate('/movies');

    } catch (error) {
        setDeleteError(
            error instanceof Error
                ? error.message
                : 'Unable to delete movie.'
        );
    } finally {
        setDeleting(false);
    }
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

                    <div className="actions">

                    <SaveButton
                        saved={movie.inWatchlist}
                        title={movie.title}
                        onClick={() =>
                            change(movie.id, {
                                inWatchlist: !movie.inWatchlist
                            })
                        }
                    />

                    <button
                        className="btn outline"
                        onClick={() =>
                            change(movie.id, {
                                watchStatus:
                                    movie.watchStatus === 'watched'
                                        ? 'unwatched'
                                        : 'watched'
                            })
                        }
                    >
                        {movie.watchStatus === 'watched'
                            ? 'Mark unwatched'
                            : 'Mark watched'}
                    </button>

                    {token && (
    <div className="actions">

        <Link
            className="btn outline"
            to={`/movies/${movie.id}/edit`}
        >
            Edit movie
        </Link>

        <button
            className="btn danger"
            type="button"
            onClick={() => {
                setDeleteError('');
                setConfirmDelete(true);
            }}
        >
            Delete movie
        </button>

    </div>
)}

                </div>

                <div className="personal-rating">

                    <label htmlFor="personal-rating">Your rating</label>

                    <select
                        id="personal-rating"
                        value={movie.personalRating ?? ''}
                        onChange={event =>
                            change(movie.id, {
                                personalRating: event.target.value === ''
                                    ? null
                                    : Number(event.target.value)
                            })
                        }
                    >
                        <option value="">Not rated</option>

                        {Array.from({ length: 11 }, (_, index) => (
                            <option key={index} value={index}>
                                {index}/10
                            </option>
                        ))}
                    </select>

                </div>

                {actionError && (
                    <p className="field-error" role="alert">
                        {actionError}
                    </p>
                )}

                    <div className="detail-description">
                        <h2>Overview</h2>
                        <p>{movie.description}</p>
                    </div>

                    {movie.notes && (
                        <div className="detail-description">
                            <h2>Personal notes</h2>
                            <p>{movie.notes}</p>
                        </div>
                    )}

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

            {confirmDelete && (
                <ConfirmDialog
                    title={movie.title}
                    pending={deleting}
                    error={deleteError}
                    onCancel={() => setConfirmDelete(false)}
                    onConfirm={() => void handleDelete(movie.id)}
                />
            )}
            
        </section>
    );
}