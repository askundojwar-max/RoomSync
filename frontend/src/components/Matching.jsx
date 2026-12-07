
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
      <div className="matching-header">
        <button onClick={onBack}>
          ← Back to Dashboard
        </button>

        <h1>Find Your Roommate</h1>
        <p>
          Discover people who match your living preferences.
        </p>
      </div>

      {loading && (
        <p className="matching-status">
          Finding compatible roommates...
        </p>
      )}

      {error && (
        <p className="matching-error">{error}</p>
      )}

      {!loading && !error && matches.length === 0 && (
        <div className="no-matches">
          <h2>No matches found yet!</h2>
          <p>
            Try again when more users with similar preferences
            join RoomSync.
          </p>
        </div>
      )}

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

                <p>
                  Compatibility based on your living
                  preferences.
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Matching;
