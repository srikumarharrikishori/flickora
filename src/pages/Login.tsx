import { useState, type FormEvent } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { demoCredentials, useAuthStore } from '../store/authStore';

interface LoginErrors {
    email?: string;
    password?: string;
    form?: string;
}

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [errors, setErrors] = useState<LoginErrors>({});

    const token = useAuthStore(state => state.token);
    const login = useAuthStore(state => state.login);
    const location = useLocation();

    const from = location.state?.from;

    const redirectTo =
        typeof from === 'string' &&
        from.startsWith('/') &&
        !from.startsWith('//') &&
        from !== '/login'
            ? from
            : '/watchlist';

    if (token) {
        return <Navigate to={redirectTo} replace />;
    }

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const validationErrors: LoginErrors = {};

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            validationErrors.email = 'Enter a valid email address.';
        }

        if (password.length < 6) {
            validationErrors.password =
                'Password must contain at least 6 characters.';
        }

        setErrors(validationErrors);

        if (Object.keys(validationErrors).length > 0) {
            return;
        }

        if (!login(email, password)) {
            setErrors({ form: 'Incorrect email or password.' });
        }
    }

    function fillDemoDetails() {
        setEmail(demoCredentials.email);
        setPassword(demoCredentials.password);
        setErrors({});
    }

    return (
        <section className="login-page">

            <div className="login-panel">

                <h1>Sign in</h1>
                <p>Access your personal movie collection.</p>

                <form
                    className="login-form"
                    onSubmit={handleSubmit}
                    noValidate
                >

                    <label htmlFor="email">Email address</label>

                    <input
                        id="email"
                        type="email"
                        value={email}
                        autoComplete="username"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                        onChange={event => setEmail(event.target.value)}
                        placeholder="Enter your email"
                    />

                    {errors.email && (
                        <span id="email-error" className="field-error">
                            {errors.email}
                        </span>
                    )}

                    <label htmlFor="password">Password</label>

                    <input
                        id="password"
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        autoComplete="current-password"
                        aria-invalid={Boolean(errors.password)}
                        aria-describedby={
                            errors.password ? 'password-error' : undefined
                        }
                        onChange={event => setPassword(event.target.value)}
                        placeholder="Enter your password"
                    />

                    {errors.password && (
                        <span id="password-error" className="field-error">
                            {errors.password}
                        </span>
                    )}

                    <button
                        className="password-toggle"
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                    >
                        {showPassword ? 'Hide password' : 'Show password'}
                    </button>

                    {errors.form && (
                        <p className="field-error" role="alert">
                            {errors.form}
                        </p>
                    )}

                    <button className="btn primary" type="submit">
                        Sign in
                    </button>

                </form>

                <div className="demo-box">
                    <h3>Demo account</h3>

                    <p>Email: {demoCredentials.email}</p>
                    <p>Password: {demoCredentials.password}</p>

                    <button
                        className="btn outline"
                        type="button"
                        onClick={fillDemoDetails}
                    >
                        Fill demo details
                    </button>
                </div>

            </div>

        </section>
    );
}