import { create } from 'zustand';

const STORAGE_KEY = 'flickora.demo.session';

export const demoCredentials = {
    email: 'demo@example.com',
    password: 'Demo123!'
};

interface AuthState {
    token: string | null;
    login: (email: string, password: string) => boolean;
    logout: () => void;
}

function readToken(): string | null {
    try {
        return sessionStorage.getItem(STORAGE_KEY);
    } catch {
        return null;
    }
}

export const useAuthStore = create<AuthState>(set => ({
    token: readToken(),

    login: (email, password) => {
        if (
            email.trim().toLowerCase() !== demoCredentials.email ||
            password !== demoCredentials.password
        ) {
            return false;
        }

        const token = `demo-${Date.now()}`;

        try {
            sessionStorage.setItem(STORAGE_KEY, token);
        } catch {
            // Authentication remains available in memory.
        }

        set({ token });

        return true;
    },

    logout: () => {
        try {
            sessionStorage.removeItem(STORAGE_KEY);
        } catch {
            // Clear the token from memory.
        }

        set({ token: null });
    }
}));
