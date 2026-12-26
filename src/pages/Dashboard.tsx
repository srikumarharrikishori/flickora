import { Link } from 'react-router-dom';
import type { Movie } from '../types/movie';
import { StatCard, Empty } from '../components/common';
import { MovieGrid } from '../components/movies';
import { getStats } from '../utils/movies';

export default function Dashboard({ movies }: { movies: Movie[] }) {
    const stats = getStats(movies);

    const recentMovies = [...movies]
        .sort((a, b) =>
            Date.parse(b.createdAt) - Date.parse(a.createdAt) ||
            b.id - a.id
        )
        .slice(0, 6);

    return (
        <section className="dashboard-page">

            <div className="catalogue-heading">
                <h1>My <em>dashboard.</em></h1>
                <p>Your movie collection at a glance.</p>
            </div>

            <div className="stats-grid">

                <StatCard
                    label="Total movies"
                    value={stats.total}
                />

                <StatCard
                    label="In watchlist"
                    value={stats.saved}
                />

                <StatCard
                    label="Movies watched"
                    value={stats.totalWatched}
                />

                <StatCard
                    label="Average personal rating"
                    value={stats.averageRating === null
                        ? '—'
                        : `${stats.averageRating.toFixed(1)}/10`}
                />

            </div>

            <section className="dashboard-progress">

                <div className="section-heading">
                    <h2 id="progress-heading">Watchlist progress</h2>
                    <strong>{stats.progress}%</strong>
                </div>

                <progress
                    value={stats.progress}
                    max={100}
                    aria-labelledby="progress-heading"
                />

                <div className="progress-info">
                    <span>{stats.watched} watched</span>
                    <span>{stats.unwatched} unwatched</span>
                </div>

                <Link className="btn outline" to="/watchlist">
                    View watchlist
                </Link>

            </section>

            <section className="discover-section">

                <div className="section-heading">
                    <h2>Recently added</h2>
                    <Link to="/movies">View all →</Link>
                </div>

                {recentMovies.length === 0 ? (
                    <Empty title="No movies in your collection" />
                ) : (
                    <MovieGrid movies={recentMovies} />
                )}

            </section>

        </section>
    );
}