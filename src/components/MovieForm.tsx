import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { genres } from '../types/movie';
import type { MovieFormData, Genre } from '../types/movie';
import { validateMovie } from '../utils/movies';

interface MovieFormProps {
    initial?: MovieFormData;
    onSave: (data: MovieFormData) => Promise<void>;
    cancelTo: string;
}

const emptyMovie: MovieFormData = {
    title: '',
    description: '',
    director: '',
    genre: 'Action',
    releaseYear: new Date().getFullYear(),
    duration: NaN,
    rating: NaN,
    posterUrl: '',
    backdropUrl: '',
    inWatchlist: false,
    watchStatus: 'unwatched',
    personalRating: null,
    notes: ''
};

export default function MovieForm({
    initial,
    onSave,
    cancelTo
}: MovieFormProps) {

    const [form, setForm] = useState<MovieFormData>(
        initial ? { ...initial } : { ...emptyMovie }
    );

    const [touched, setTouched] = useState<
        Partial<Record<keyof MovieFormData, boolean>>
    >({});

    const [pending, setPending] = useState(false);
    const [submitError, setSubmitError] = useState('');

    const errors = validateMovie(form);
    const invalid = Object.keys(errors).length > 0;

    function update<K extends keyof MovieFormData>(
        field: K,
        value: MovieFormData[K]
    ) {
        setForm(previous => ({
            ...previous,
            [field]: value
        }));
    }

    function fieldProps(field: keyof MovieFormData) {
        const hasError = Boolean(touched[field] && errors[field]);

        return {
            id: field,
            onBlur: () => setTouched(previous => ({
                ...previous,
                [field]: true
            })),
            'aria-invalid': hasError,
            'aria-describedby': hasError
                ? `${field}-error`
                : undefined
        };
    }

    function fieldError(field: keyof MovieFormData) {
        return touched[field] && errors[field] ? (
            <span
                id={`${field}-error`}
                className="field-error"
            >
                {errors[field]}
            </span>
        ) : null;
    }

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (invalid || pending) {
            return;
        }

        setPending(true);
        setSubmitError('');

        try {
            await onSave(form);
        } catch (error) {
            setSubmitError(
                error instanceof Error
                    ? error.message
                    : 'Unable to save movie.'
            );
        } finally {
            setPending(false);
        }
    }

    return (
        <form
            className="movie-form"
            onSubmit={handleSubmit}
            noValidate
        >

            <div className="form-grid">

                <label className="field">
                    Movie title *

                    <input
                        {...fieldProps('title')}
                        value={form.title}
                        onChange={event =>
                            update('title', event.target.value)
                        }
                        required
                    />

                    {fieldError('title')}
                </label>

                <label className="field">
                    Director *

                    <input
                        {...fieldProps('director')}
                        value={form.director}
                        onChange={event =>
                            update('director', event.target.value)
                        }
                        required
                    />

                    {fieldError('director')}
                </label>

                <label className="field">
                    Genre *

                    <select
                        {...fieldProps('genre')}
                        value={form.genre}
                        onChange={event =>
                            update('genre', event.target.value as Genre)
                        }
                    >
                        {genres.map(genre => (
                            <option key={genre} value={genre}>
                                {genre}
                            </option>
                        ))}
                    </select>

                    {fieldError('genre')}
                </label>

                <label className="field">
                    Release year *

                    <input
                        {...fieldProps('releaseYear')}
                        type="number"
                        value={Number.isNaN(form.releaseYear)
                            ? ''
                            : form.releaseYear}
                        onChange={event =>
                            update('releaseYear', event.target.valueAsNumber)
                        }
                        required
                    />

                    {fieldError('releaseYear')}
                </label>

                <label className="field">
                    Duration (minutes) *

                    <input
                        {...fieldProps('duration')}
                        type="number"
                        value={Number.isNaN(form.duration)
                            ? ''
                            : form.duration}
                        onChange={event =>
                            update('duration', event.target.valueAsNumber)
                        }
                        required
                    />

                    {fieldError('duration')}
                </label>

                <label className="field">
                    Rating (0-10) *

                    <input
                        {...fieldProps('rating')}
                        type="number"
                        min="0"
                        max="10"
                        step="0.1"
                        value={Number.isNaN(form.rating)
                            ? ''
                            : form.rating}
                        onChange={event =>
                            update('rating', event.target.valueAsNumber)
                        }
                        required
                    />

                    {fieldError('rating')}
                </label>

                <label className="field full-width">
                    Description *

                    <textarea
                        {...fieldProps('description')}
                        rows={4}
                        value={form.description}
                        onChange={event =>
                            update('description', event.target.value)
                        }
                        required
                    />

                    {fieldError('description')}
                </label>

                <label className="field full-width">
                    Poster URL *

                    <input
                        {...fieldProps('posterUrl')}
                        type="url"
                        value={form.posterUrl}
                        onChange={event =>
                            update('posterUrl', event.target.value)
                        }
                        placeholder="https://..."
                        required
                    />

                    {fieldError('posterUrl')}
                </label>

                <label className="field full-width">
                    Backdrop URL (optional)

                    <input
                        {...fieldProps('backdropUrl')}
                        type="url"
                        value={form.backdropUrl ?? ''}
                        onChange={event =>
                            update('backdropUrl', event.target.value)
                        }
                        placeholder="https://..."
                    />

                    {fieldError('backdropUrl')}
                </label>

                <label className="field full-width">
                    Personal notes

                    <textarea
                        {...fieldProps('notes')}
                        rows={3}
                        value={form.notes}
                        onChange={event =>
                            update('notes', event.target.value)
                        }
                    />

                    {fieldError('notes')}
                </label>

            </div>

            {submitError && (
                <p className="field-error" role="alert">
                    {submitError}
                </p>
            )}

            {invalid && (
                <p className="form-hint">
                    Complete all required fields with valid information.
                </p>
            )}

            <div className="actions">

                <button
                    className="btn primary"
                    type="submit"
                    disabled={invalid || pending}
                >
                    {pending
                        ? 'Saving...'
                        : initial
                            ? 'Save changes'
                            : 'Add to collection'}
                </button>

                <Link className="btn outline" to={cancelTo}>
                    Cancel
                </Link>

            </div>

        </form>
    );
}