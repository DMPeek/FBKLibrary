import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './stylings/Password.css';

const SITE_PASSWORD = 'BigDh4rma84';
export const ACCESS_SESSION_KEY = 'fbk-site-access';

export default function Password() {
    const [password, setPassword] = useState('');
    const [hasError, setHasError] = useState(false);
    const navigate = useNavigate();

    function handleSubmit(event) {
        event.preventDefault();
        if (password !== SITE_PASSWORD) {
            setHasError(true);
            return;
        }

        sessionStorage.setItem(ACCESS_SESSION_KEY, 'granted');
        navigate('/Home');
    }

    return (
        <main className="password-page">
            <form className="password-form" onSubmit={handleSubmit}>
                <label htmlFor="site-password">Password</label>
                <input
                    id="site-password"
                    type="password"
                    value={password}
                    onChange={event => {
                        setPassword(event.target.value);
                        setHasError(false);
                    }}
                    autoComplete="current-password"
                    autoFocus
                />
                <button type="submit" disabled={password !== SITE_PASSWORD}>
                    Submit
                </button>
                {hasError && <p className="password-error" role="alert">Incorrect password.</p>}
            </form>
        </main>
    );
}