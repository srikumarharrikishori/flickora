import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { useMovieStore } from '../store/movieStore';
import type { MoviePatch } from '../store/movieStore';

export function useMovieActions() {
    const [error, setError] = useState('');

    const token = useAuthStore(state => state.token);
    const patch = useMovieStore(state => state.patch);
    const navigate = useNavigate();
    const location = useLocation();

    function change(id: number, changes: MoviePatch) {
        setError('');

        if (!token) {
            navigate('/login', {
                state: {
                    from: location.pathname + location.search
                }
            });

            return;
        }

        try {
            patch(id, changes);
        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : 'Something went wrong.'
            );
        }
    }

    return { change, error };
}