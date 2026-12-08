
import { useEffect, useState } from 'react';
import API from '../services/api';
import './Dashboard.css';

function Dashboard({
  user,
  onLogout,
  onPreferences,
  onMatching,
  onProfile
}) {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem('roomsync_token');

        const response = await API.get('/auth/profile', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        setProfile(
          response.data.user ||
          response.data.profile ||
          user
        );
      } catch (err) {
        setProfile(user || null);
        setError(
          err.response?.data?.message ||
          'Unable to refresh your profile. Showing available account details.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [user]);

  const displayName = profile?.fullName || user?.fullName || 'User';
  const email = profile?.email || user?.email || '';
  const profilePhotoUrl =
    profile?.profilePhotoUrl || user?.profilePhotoUrl || '';

  const initials = displayName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="dashboard-loader"></div>
        <p>Preparing your RoomSync space...</p>
      </div>
    );
  }

  return (
    <main className="dashboard-page">

      {/* Header */}
      <header className="dashboard-header">
        <div className="dashboard-brand">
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
            <path d="M27 54 V37 H37 V54" fill="#E7B85B" />
            <path
              d="M10 51 C17 43 22 45 26 52 C19 56 14 56 10 51Z"
              fill="#A8B99A"
            />
            <path
              d="M54 51 C47 43 42 45 38 52 C45 56 50 56 54 51Z"
              fill="#A8B99A"
            />
          </svg>

          <span>
            Room<span>Sync</span>
          </span>
        </div>

        <div className="dashboard-header-right">
          <button
            className="dashboard-user-chip"
            onClick={onProfile}
            type="button"
            aria-label="Open my profile"
          >
            <div className="dashboard-avatar">
              {profilePhotoUrl ? (
                <img
                  src={profilePhotoUrl}
                  alt="Your profile"
                />
              ) : (
                initials || 'U'
              )}
            </div>

            <div className="dashboard-user-text">
              <span>Signed in as</span>
              <strong>{displayName}</strong>
            </div>
          </button>

          <button
            onClick={onLogout}
            className="dashboard-logout"
            type="button"
          >
            Log Out <span aria-hidden="true">↗</span>
          </button>
        </div>
      </header>

      <div className="dashboard-content">

        {error && (
          <div className="dashboard-error" role="status">
            {error}
          </div>
        )}

        {/* Welcome section */}
        <section className="dashboard-welcome">
          <div className="dashboard-welcome-copy">
            <span className="dashboard-eyebrow">
              <span className="dashboard-eyebrow-dot"></span>
              YOUR ROOMSYNC SPACE
            </span>

            <h1>
              Welcome home,
              <br />
              <span>{displayName.split(' ')[0]}.</span>
            </h1>

            <p>
              Your next chapter in shared living starts here.
              Set your preferences and discover people who
              fit your everyday lifestyle.
            </p>

            <button
              className="dashboard-primary-btn"
              onClick={onMatching}
              type="button"
            >
              Find My Roommate <span aria-hidden="true">→</span>
            </button>
          </div>

          {/* Decorative illustration */}
          <div className="dashboard-welcome-art" aria-hidden="true">
            <div className="dashboard-art-circle">
              <div className="dashboard-art-house">
                <svg viewBox="0 0 180 180">
                  <path
                    d="M25 83 L90 28 L155 83"
                    fill="none"
                    stroke="#F28C19"
                    strokeWidth="9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  <path
                    d="M42 77 V148 H138 V77"
                    fill="#FFFCF7"
                    stroke="#124653"
                    strokeWidth="7"
                    strokeLinejoin="round"
                  />

                  <path
                    d="M77 148 V105 H103 V148"
                    fill="#E7B85B"
                  />

                  <circle
                    cx="113"
                    cy="96"
                    r="5"
                    fill="#124653"
                  />
                </svg>
              </div>

              <span className="dashboard-art-flower flower-one">✿</span>
              <span className="dashboard-art-flower flower-two">✿</span>
              <span className="dashboard-art-leaf">❧</span>
            </div>

            <div className="dashboard-art-caption">
              <span>✿</span>

              <div>
                <strong>A place to belong</strong>
                <small>Make shared living feel like home.</small>
              </div>
            </div>
          </div>
        </section>

        {/* Dashboard actions heading */}
        <section className="dashboard-section-heading">
          <div>
            <span className="dashboard-section-label">
              GET STARTED
            </span>

            <h2>Make RoomSync yours.</h2>

            <p>
              Take the next step towards finding your ideal roommate.
            </p>
          </div>
        </section>

        {/* Dashboard cards */}
        <section className="dashboard-actions">

          {/* Preferences */}
          <article className="dashboard-action-card preferences-card">
            <div className="dashboard-card-top">
              <div className="dashboard-action-icon">⌘</div>
              <span className="dashboard-card-number">01</span>
            </div>

            <span className="dashboard-card-label">
              YOUR LIVING STYLE
            </span>

            <h3>My Preferences</h3>

            <p>
              Share your budget, food habits, lifestyle and
              living preferences so we can understand what
              makes a space feel right for you.
            </p>

            <button onClick={onPreferences} type="button">
              Set My Preferences <span aria-hidden="true">→</span>
            </button>
          </article>

          {/* Matching */}
          <article className="dashboard-action-card matching-card">
            <div className="dashboard-card-top">
              <div className="dashboard-action-icon">✿</div>
              <span className="dashboard-card-number">02</span>
            </div>

            <span className="dashboard-card-label">
              MEET YOUR MATCH
            </span>

            <h3>Find Roommates</h3>

            <p>
              Explore AI-powered roommate recommendations
              based on lifestyle compatibility, budget and
              everyday living habits.
            </p>

            <button onClick={onMatching} type="button">
              Explore Matches <span aria-hidden="true">→</span>
            </button>
          </article>

          {/* Profile */}
          <article
            className="dashboard-action-card profile-card"
            onClick={onProfile}
            role="button"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                onProfile();
              }
            }}
          >
            <div className="dashboard-card-top">
              <div className="dashboard-action-icon profile-avatar">
                {profilePhotoUrl ? (
                  <img
                    src={profilePhotoUrl}
                    alt="Profile"
                  />
                ) : (
                  initials || 'U'
                )}
              </div>

              <span className="dashboard-card-number">03</span>
            </div>

            <span className="dashboard-card-label">
              YOUR ACCOUNT
            </span>

            <h3>My Profile</h3>

            <p className="dashboard-profile-name">
              {displayName}
            </p>

            <p className="dashboard-profile-email">
              {email || 'No email available'}
            </p>

            <div className="dashboard-profile-status">
              <span></span>
              Account details loaded
            </div>

            <button
              onClick={onProfile}
              type="button"
            >
              View My Profile <span aria-hidden="true">→</span>
            </button>
          </article>

        </section>

        {/* Footer */}
        <footer className="dashboard-footer">
          <span>
            RoomSync <span>✿</span>
          </span>

          <p>
            Every space blooms with the right company.
          </p>
        </footer>

      </div>
    </main>
  );
}

export default Dashboard;
