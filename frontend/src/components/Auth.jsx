
import { useState } from 'react';
import API from '../services/api';
import './Auth.css';

function Auth({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setLoading(true);

    try {
      const endpoint = isLogin ? '/auth/login' : '/auth/register';

      const payload = isLogin
        ? { email, password }
        : { fullName, email, password };

      const response = await API.post(endpoint, payload);
      const { token, user } = response.data;

      localStorage.setItem('roomsync_token', token);

      if (onLogin) {
        onLogin(user);
      }
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        'Something went wrong. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const switchMode = () => {
    setIsLogin(!isLogin);
    setMessage('');
    setPassword('');
    setShowPassword(false);
  };

  return (
    <main className="auth-page">
      <section className="auth-visual">
        <div className="auth-visual-top">
          <a href="/" className="auth-brand">
            <svg viewBox="0 0 64 64" aria-hidden="true">
              <path
                d="M8 29 L32 8 L56 29"
                fill="none"
                stroke="#F28C19"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M14 27 V54 H50 V27"
                fill="none"
                stroke="#124653"
                strokeWidth="4"
                strokeLinejoin="round"
              />
              <path
                d="M27 54 V37 H37 V54"
                fill="#E7B85B"
              />
              <path
                d="M10 51 C17 43 22 45 26 52 C19 56 14 56 10 51Z"
                fill="#A8B99A"
              />
              <path
                d="M54 51 C47 43 42 45 38 52 C45 56 50 56 54 51Z"
                fill="#A8B99A"
              />
            </svg>
            <span>Room<span>Sync</span></span>
          </a>
        </div>

        <div className="auth-visual-content">
          <span className="auth-eyebrow">
            A PLACE TO BELONG
          </span>

          <h1>
            Every space blooms with the <span>right company.</span>
          </h1>

          <p>
            Find people who understand your lifestyle,
            respect your space and make shared living feel
            a little more like home.
          </p>

          <div className="auth-visual-points">
            <div>
              <span className="auth-point-icon">✿</span>
              <span>People with compatible lifestyles</span>
            </div>
            <div>
              <span className="auth-point-icon">⌂</span>
              <span>Preferences that actually matter</span>
            </div>
            <div>
              <span className="auth-point-icon">♡</span>
              <span>More comfortable shared living</span>
            </div>
          </div>
        </div>

        <div className="auth-decoration auth-decoration-one">✿</div>
        <div className="auth-decoration auth-decoration-two">❀</div>

        <div className="auth-visual-footer">
          A better way to find your roommate.
        </div>
      </section>

      <section className="auth-form-section">
        <div className="auth-form-wrap">
          <div className="auth-mobile-brand">
            <span className="auth-mobile-mark">⌂</span>
            Room<span>Sync</span>
          </div>

          <div className="auth-form-heading">
            <span className="auth-form-eyebrow">
              {isLogin ? 'WELCOME BACK' : 'YOUR NEW BEGINNING'}
            </span>

            <h2>
              {isLogin ? 'Good to see you again.' : 'Create your account.'}
            </h2>

            <p>
              {isLogin
                ? 'Log in to continue your RoomSync journey.'
                : 'Join RoomSync and find people who feel like home.'}
            </p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            {!isLogin && (
              <label className="auth-field">
                <span>Full name</span>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  autoComplete="name"
                  required
                />
              </label>
            )}

            <label className="auth-field">
              <span>Email address</span>
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />
            </label>

            <label className="auth-field">
              <span>Password</span>
              <div className="auth-password-wrap">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete={isLogin ? 'current-password' : 'new-password'}
                  required
                />

                <button
                  type="button"
                  className="auth-show-password"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </label>

            {message && (
              <div className="auth-message" role="alert">
                {message}
              </div>
            )}

            <button
              type="submit"
              className="auth-submit"
              disabled={loading}
            >
              {loading
                ? 'Please wait...'
                : isLogin
                  ? 'Log In'
                  : 'Create Account'}
              <span aria-hidden="true">→</span>
            </button>
          </form>

          <div className="auth-switch">
            <span>
              {isLogin
                ? "Don't have an account?"
                : 'Already have an account?'}
            </span>

            <button type="button" onClick={switchMode}>
              {isLogin ? 'Create an account' : 'Log in'}
            </button>
          </div>

          <p className="auth-form-note">
            Every space blooms with the right company.
          </p>
        </div>
      </section>
    </main>
  );
}

export default Auth;
