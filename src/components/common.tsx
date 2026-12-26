import { useState, useEffect, useRef } from 'react';
import type { Movie } from '../types/movie';
import { Bookmark, Check } from 'lucide-react';

export function Poster({ movie }: { movie: Movie }) {
    const [failed, setFailed] = useState<string[]>([]);

    const url = [movie.posterUrl, movie.posterFallback]
        .find(u => u && !failed.includes(u));

    return (
        <div className="poster">
            {url ? (
                <img
                    key={url}
                    src={url}
                    alt={`${movie.title} movie poster`}
                    loading="lazy"
                    onError={() => setFailed(prev => [...prev, url])}
                />
            ) : (
                <div className="art-error">
                    <p>{movie.title}</p>
                    <small>Artwork unavailable</small>
                </div>
            )}
        </div>
    );
}

export function Rating({ value }: { value: number }) {
    return (
        <span
            className="rating"
            aria-label={`Demo rating ${value.toFixed(1)} out of 10`}
        >
            <span aria-hidden="true">★ </span>
            {value.toFixed(1)}
        </span>
    );
}

export function Busy() {
    return (
        <div className="empty" role="status">
            <p>Loading movies...</p>
        </div>
    );
}

export function Empty({ title }: { title: string }) {
    return (
        <div className="empty">
            <h2>{title}</h2>
        </div>
    );
}

export function Failure({ message, retry }: {
    message: string;
    retry: () => void;
}) {
    return (
        <div className="empty" role="alert">
            <p>{message}</p>
            <button className="btn primary" onClick={retry}>
                Try again
            </button>
        </div>
    );
}

export function SaveButton({
    saved,
    title,
    onClick,
    compact = false
}: {
    saved: boolean;
    title: string;
    onClick: () => void;
    compact?: boolean;
}) {
    return (
        <button
            type="button"
            className={
                compact
                    ? `save-icon ${saved ? 'saved' : ''}`
                    : `btn ${saved ? 'aurora' : 'outline'}`
            }
            aria-pressed={saved}
            aria-label={
                saved
                    ? `Remove ${title} from watchlist`
                    : `Add ${title} to watchlist`
            }
            onClick={onClick}
        >
           {saved
                ? <Check size={19} />
                : <Bookmark size={19} />}

            {!compact && (
                saved ? 'In watchlist' : 'Add to watchlist'
            )}
        </button>
    );
}

export function ConfirmDialog({
    title,
    onCancel,
    onConfirm,
    pending,
    error
}: {
    title: string;
    onCancel: () => void;
    onConfirm: () => void;
    pending: boolean;
    error?: string;
}) {

    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = dialogRef.current;

        dialog?.showModal();

        return () => {
            dialog?.close();
        };
    }, []);

    return (
        <dialog
            ref={dialogRef}
            className="dialog"
            aria-labelledby="delete-heading"
            aria-describedby="delete-description"
            onCancel={event => {
                event.preventDefault();

                if (!pending) {
                    onCancel();
                }
            }}
        >

            <h2 id="delete-heading">Delete movie?</h2>

            <p id="delete-description">
                Are you sure you want to delete <strong>{title}</strong>?
                This action cannot be undone.
            </p>

            {error && (
                <p className="field-error" role="alert">
                    {error}
                </p>
            )}

            <div className="actions">

                <button
                    className="btn outline"
                    type="button"
                    autoFocus
                    disabled={pending}
                    onClick={onCancel}
                >
                    Cancel
                </button>

                <button
                    className="btn danger"
                    type="button"
                    disabled={pending}
                    onClick={onConfirm}
                >
                    {pending ? 'Deleting...' : 'Delete movie'}
                </button>

            </div>

        </dialog>
    );
}

export function StatCard({
    label,
    value
}: {
    label: string;
    value: string | number;
}) {
    return (
        <article className="stat-card">
            <p>{label}</p>
            <strong>{value}</strong>
        </article>
    );
}