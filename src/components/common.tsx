import { useState } from 'react';
import type { Movie } from '../types/movie';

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
        <span className="rating">
            ★ {value.toFixed(1)}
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
            {compact
                ? saved ? '✓' : '+'
                : saved ? 'In watchlist' : 'Add to watchlist'}
        </button>
    );
}