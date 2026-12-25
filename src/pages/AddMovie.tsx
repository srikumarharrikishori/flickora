import { useNavigate } from 'react-router-dom';
import MovieForm from '../components/MovieForm';
import { useMovieStore } from '../store/movieStore';
import type { MovieFormData } from '../types/movie';

export default function AddMovie() {
    const add = useMovieStore(state => state.add);
    const navigate = useNavigate();

    async function handleSave(data: MovieFormData) {
        const movie = await add(data);

        navigate(`/movies/${movie.id}`);
    }

    return (
        <section className="form-page">

            <div className="catalogue-heading">
                <h1>Add <em>movie.</em></h1>
                <p>Add a new film to your collection.</p>
            </div>

            <MovieForm
                onSave={handleSave}
                cancelTo="/movies"
            />

        </section>
    );
}