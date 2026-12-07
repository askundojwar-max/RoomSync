

import { useEffect, useState } from 'react';
import API from '../services/api';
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

  return (
    <div className="matching-container">

      {/* Header */}
      <div className="matching-header">
        <button onClick={onBack}>
          ← Back to Dashboard
        </button>

        <h1>Find Your Roommate</h1>

        <p>
          Discover people who match your living preferences.
        </p>
      </div>

      {/* Loading */}
      {loading && (
        <p className="matching-status">
          Finding compatible roommates and generating AI insights...
        </p>
      )}

      {/* Error */}
      {error && (
        <p className="matching-error">
          {error}
        </p>
      )}

      {/* No Matches */}
      {!loading && !error && matches.length === 0 && (
        <div className="no-matches">
          <h2>No matches found yet!</h2>

          <p>
            Try again when more users with similar preferences
            join RoomSync.
          </p>
        </div>
      )}

      {/* Matching Results */}
      {!loading && !error && matches.length > 0 && (
        <div className="matching-results">

          <h2>
            {matches.length} Compatible Roommate(s) Found
          </h2>

          <div className="matching-grid">

            {matches.map((match) => (
              <div className="match-card" key={match.user.id}>

                <div className="match-avatar">
                  {match.user.fullName?.charAt(0).toUpperCase()}
                </div>

                <h3>{match.user.fullName}</h3>

                <div className="match-score">
                  {match.compatibilityScore}% Match
                </div>

                {/* AI Explanation */}
                <div className="ai-insight">
                  <h4>✦ AI Match Insights</h4>

                  <p>
                    {match.aiExplanation ||
                      'AI explanation is temporarily unavailable.'}
                  </p>
                </div>

                {/* Shared Preferences */}
                {match.sharedPreferences?.length > 0 && (
                  <div className="match-details-section">
                    <h4>✓ Shared Preferences</h4>

                    <ul>
                      {match.sharedPreferences.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Differences */}
                {match.differences?.length > 0 && (
                  <div className="match-details-section">
                    <h4>↔ Differences to Discuss</h4>

                    <ul>
                      {match.differences.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Discussion Tips */}
                {match.discussionTips?.length > 0 && (
                  <div className="match-details-section">
                    <h4>💡 Roommate Discussion Tips</h4>

                    <ul>
                      {match.discussionTips.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}

              </div>
            ))}

          </div>
        </div>
      )}
    </div>
  );
}

export default Matching;
