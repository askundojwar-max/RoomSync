
import { useEffect, useState } from 'react';
import API from '../services/api';
import roomSyncLogo from '../assets/roomsync-logo.webp';
import './Matching.css';

function Matching({ onBack }) {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchMatches = async () => {
      try {
        const token = localStorage.getItem('roomsync_token');

        const response = await API.get('/matching', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        setMatches(response.data.matches || []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          'Unable to fetch roommate matches.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchMatches();
  }, []);

  const getInitials = (name) => {
    if (!name) return '?';

    return name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join('');
  };

  return (
    <main className="matching-page">

      <header className="matching-topbar">
        <button className="back-button" onClick={onBack}>
          <span>←</span> Dashboard
        </button>

        <div className="matching-brand">
          <img
            src={roomSyncLogo}
            alt="RoomSync - Every space blooms with the right company"
          />
        </div>
      </header>

      <section className="matching-intro">
        <div>
          <span className="matching-eyebrow">
            ✿ YOUR ROOMMATE DISCOVERY
          </span>

          <h1>
            Find your perfect <span>match.</span>
          </h1>

          <p>
            Explore compatible people and discover who
            shares your lifestyle and living preferences.
          </p>
        </div>

        {!loading && !error && matches.length > 0 && (
          <div className="results-summary">
            <strong>{matches.length}</strong>
            <span>Compatible Matches</span>
          </div>
        )}
      </section>

      {loading && (
        <div className="matching-state">
          <div className="loading-spinner"></div>
          <h3>Finding your compatible roommates</h3>
          <p>
            Analyzing preferences and generating AI insights...
          </p>
        </div>
      )}

      {!loading && error && (
        <div className="matching-state error-state">
          <h3>Unable to load matches</h3>
          <p>{error}</p>
          <button onClick={() => window.location.reload()}>
            Try Again
          </button>
        </div>
      )}

      {!loading && !error && matches.length === 0 && (
        <div className="matching-state empty-state">
          <div className="empty-icon">⌂</div>
          <h2>No matches found yet</h2>
          <p>
            More people will appear here as they join RoomSync
            with compatible accommodation preferences.
          </p>
        </div>
      )}

      {!loading && !error && matches.length > 0 && (
        <section className="matching-results">

          <div className="results-heading">
            <div>
              <h2>Your compatible roommates</h2>
              <p>
                Compare preferences and understand your compatibility.
              </p>
            </div>

            <span className="results-count">
              {matches.length} results
            </span>
          </div>

          <div className="matching-grid">

            {matches.map((match) => (
              <article
                className="match-card"
                key={match.user.id}
              >

                <div className="match-profile-header">

                  <div className="profile-info">
                    <div className="match-avatar">
                      {match.user.profilePhotoUrl ? (
                        <img
                          src={match.user.profilePhotoUrl}
                          alt={`${match.user.fullName}'s profile`}
                          className="match-avatar-image"
                        />
                      ) : (
                        getInitials(match.user.fullName)
                      )}
                    </div>

                    <div>
                      <h3>{match.user.fullName}</h3>
                      <span className="profile-subtitle">
                        Potential Roommate
                      </span>
                    </div>
                  </div>

                  <div className="score-box">
                    <strong>{match.compatibilityScore}%</strong>
                    <span>Match</span>
                  </div>

                </div>

                <div className="score-progress">
                  <div
                    className="score-progress-fill"
                    style={{
                      width: `${Math.min(
                        100,
                        Math.max(0, Number(match.compatibilityScore) || 0)
                      )}%`
                    }}
                  ></div>
                </div>

                <section className="ai-insight">
                  <div className="section-title">
                    <span className="section-icon ai-icon">✧</span>
                    <h4>AI Match Insights</h4>
                  </div>

                  <p>
                    {match.aiExplanation ||
                      'AI explanation is temporarily unavailable.'}
                  </p>
                </section>

                <div className="comparison-grid">

                  {match.sharedPreferences?.length > 0 && (
                    <section className="detail-section shared-section">
                      <div className="section-title">
                        <span className="section-icon shared-icon">✓</span>
                        <h4>Shared Preferences</h4>
                      </div>

                      <ul>
                        {match.sharedPreferences.map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    </section>
                  )}

                  {match.differences?.length > 0 && (
                    <section className="detail-section difference-section">
                      <div className="section-title">
                        <span className="section-icon difference-icon">↔</span>
                        <h4>Differences to Discuss</h4>
                      </div>

                      <ul>
                        {match.differences.map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    </section>
                  )}

                </div>

                {match.discussionTips?.length > 0 && (
                  <section className="discussion-section">
                    <div className="section-title">
                      <span className="section-icon tips-icon">✧</span>
                      <h4>Roommate Discussion Tips</h4>
                    </div>

                    <ul>
                      {match.discussionTips.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  </section>
                )}

              </article>
            ))}

          </div>
        </section>
      )}

    </main>
  );
}

export default Matching;
