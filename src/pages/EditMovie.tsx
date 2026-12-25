import { Link, useNavigate, useParams } from 'react-router-dom';
import MovieForm from '../components/MovieForm';
import { Empty } from '../components/common';
import { useMovieStore } from '../store/movieStore';
import type { MovieFormData } from '../types/movie';

export default function EditMovie() {
    const { id } = useParams();
    const navigate = useNavigate();

    const movies = useMovieStore(state => state.movies);
    const edit = useMovieStore(state => state.edit);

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

    async function handleSave(data: MovieFormData) {
        const updatedMovie = await edit(Number(id), data);

        navigate(`/movies/${updatedMovie.id}`);
    }

    return (
        <section className="form-page">

            <div className="catalogue-heading">
                <h1>Edit <em>movie.</em></h1>
                <p>Update {movie.title}</p>
            </div>

            <MovieForm
                key={movie.id}
                initial={movie}
                onSave={handleSave}
                cancelTo={`/movies/${movie.id}`}
            />

        </section>
    );
}