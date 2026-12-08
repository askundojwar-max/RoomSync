
import { useEffect, useState } from 'react';
import API from '../services/api';
import './Preferences.css';

function Preferences({ onBack }) {
  const [formData, setFormData] = useState({
    city: '',
    area: '',
    minBudget: '',
    maxBudget: '',
    accommodation: 'Flat',
    foodPreference: 'Vegetarian',
    lifestyle: 'Early Bird',
    cleanliness: 'High',
    smoking: false,
    pets: false,
    roomSharing: 'Shared'
  });

  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetchingPreferences, setFetchingPreferences] = useState(true);

  // Load previously saved preferences
  useEffect(() => {
    const fetchPreferences = async () => {
      try {
        const token = localStorage.getItem('roomsync_token');

        const response = await API.get('/preferences', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        const preference = response.data.preference;

        if (preference) {
          setFormData({
            city: preference.city || '',
            area: preference.area || '',
            minBudget: String(preference.minBudget ?? ''),
            maxBudget: String(preference.maxBudget ?? ''),
            accommodation: preference.accommodation || 'Flat',
            foodPreference: preference.foodPreference || 'Vegetarian',
            lifestyle: preference.lifestyle || 'Early Bird',
            cleanliness: preference.cleanliness || 'High',
            smoking: preference.smoking ?? false,
            pets: preference.pets ?? false,
            roomSharing: preference.roomSharing || 'Shared'
          });
        }
      } catch (error) {
        console.error('Fetch preferences error:', error);

        setMessage(
          error.response?.data?.message ||
          'Unable to load saved preferences.'
        );
        setMessageType('error');
      } finally {
        setFetchingPreferences(false);
      }
    };

    fetchPreferences();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: type === 'checkbox' ? checked : value
    }));

    setMessage('');
    setMessageType('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setMessageType('');

    const minBudget = Number(formData.minBudget);
    const maxBudget = Number(formData.maxBudget);

    if (minBudget < 0 || maxBudget < 0) {
      setMessage('Budget cannot be negative.');
      setMessageType('error');
      return;
    }

    if (minBudget > maxBudget) {
      setMessage('Minimum budget cannot be greater than maximum budget.');
      setMessageType('error');
      return;
    }

    setLoading(true);

    try {
      const token = localStorage.getItem('roomsync_token');

      const response = await API.post(
        '/preferences',
        {
          ...formData,
          minBudget,
          maxBudget
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setMessage(
        response.data.message ||
        'Your preferences have been saved successfully.'
      );

      setMessageType('success');
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        'Unable to save preferences. Please try again.'
      );

      setMessageType('error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="preferences-page">
      <header className="preferences-header">
        <div className="preferences-brand">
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
          <span>Room<span>Sync</span></span>
        </div>

        <button
          type="button"
          className="preferences-back"
          onClick={onBack}
        >
          <span aria-hidden="true">←</span> Dashboard
        </button>
      </header>

      <div className="preferences-content">
        <section className="preferences-intro">
          <span className="preferences-eyebrow">
            <span>✿</span> LET'S GET TO KNOW YOU
          </span>

          <h1>
            Your space, <span>your way.</span>
          </h1>

          <p>
            Tell us about your ideal living arrangement.
            The more we understand your preferences, the
            better we can recommend compatible roommates.
          </p>
        </section>

        <form className="preferences-form" onSubmit={handleSubmit}>

          {/* Location and budget */}
          <section className="preferences-section">
            <div className="preferences-section-heading">
              <div className="preferences-section-icon">⌖</div>
              <div>
                <span>01 · WHERE AND HOW MUCH</span>
                <h2>Location & Budget</h2>
                <p>Choose where you'd like to live and your rent range.</p>
              </div>
            </div>

            <div className="preferences-fields">
              <label className="preferences-field">
                <span>Preferred City <b>*</b></span>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="e.g. Pune"
                  required
                />
              </label>

              <label className="preferences-field">
                <span>Preferred Area</span>
                <input
                  type="text"
                  name="area"
                  value={formData.area}
                  onChange={handleChange}
                  placeholder="e.g. Hinjewadi, Baner"
                />
              </label>

              <div className="preferences-budget">
                <label className="preferences-field">
                  <span>Minimum Budget (₹) <b>*</b></span>
                  <input
                    type="number"
                    name="minBudget"
                    min="0"
                    value={formData.minBudget}
                    onChange={handleChange}
                    placeholder="e.g. 5000"
                    required
                  />
                </label>

                <label className="preferences-field">
                  <span>Maximum Budget (₹) <b>*</b></span>
                  <input
                    type="number"
                    name="maxBudget"
                    min="0"
                    value={formData.maxBudget}
                    onChange={handleChange}
                    placeholder="e.g. 12000"
                    required
                  />
                </label>
              </div>
            </div>
          </section>

          {/* Accommodation and food */}
          <section className="preferences-section">
            <div className="preferences-section-heading">
              <div className="preferences-section-icon">⌂</div>
              <div>
                <span>02 · YOUR LIVING ARRANGEMENT</span>
                <h2>Accommodation & Food</h2>
                <p>Tell us what kind of place and food arrangement suits you.</p>
              </div>
            </div>

            <div className="preferences-fields preferences-two-columns">
              <label className="preferences-field">
                <span>Accommodation Type <b>*</b></span>
                <select
                  name="accommodation"
                  value={formData.accommodation}
                  onChange={handleChange}
                >
                  <option value="Flat">Flat</option>
                  <option value="PG">PG</option>
                  <option value="Hostel">Hostel</option>
                </select>
              </label>

              <label className="preferences-field">
                <span>Food Preference <b>*</b></span>
                <select
                  name="foodPreference"
                  value={formData.foodPreference}
                  onChange={handleChange}
                >
                  <option value="Vegetarian">Vegetarian</option>
                  <option value="Non-Vegetarian">Non-Vegetarian</option>
                  <option value="Eggetarian">Eggetarian</option>
                </select>
              </label>
            </div>
          </section>

          {/* Lifestyle */}
          <section className="preferences-section">
            <div className="preferences-section-heading">
              <div className="preferences-section-icon">☼</div>
              <div>
                <span>03 · YOUR DAILY ROUTINE</span>
                <h2>Daily Lifestyle</h2>
                <p>Different routines can work together with the right understanding.</p>
              </div>
            </div>

            <div className="preferences-fields preferences-two-columns">
              <label className="preferences-field">
                <span>Daily Schedule <b>*</b></span>
                <select
                  name="lifestyle"
                  value={formData.lifestyle}
                  onChange={handleChange}
                >
                  <option value="Early Bird">Early Bird</option>
                  <option value="Night Owl">Night Owl</option>
                </select>
              </label>

              <label className="preferences-field">
                <span>Cleanliness Preference <b>*</b></span>
                <select
                  name="cleanliness"
                  value={formData.cleanliness}
                  onChange={handleChange}
                >
                  <option value="Low">Low</option>
                  <option value="Moderate">Moderate</option>
                  <option value="High">High</option>
                </select>
              </label>
            </div>
          </section>

          {/* Living habits */}
          <section className="preferences-section">
            <div className="preferences-section-heading">
              <div className="preferences-section-icon">♡</div>
              <div>
                <span>04 · SHARED LIVING</span>
                <h2>Living Habits</h2>
                <p>A few more details to help us understand your comfort zone.</p>
              </div>
            </div>

            <div className="preferences-fields">
              <label className="preferences-field">
                <span>Room Sharing Preference <b>*</b></span>
                <select
                  name="roomSharing"
                  value={formData.roomSharing}
                  onChange={handleChange}
                >
                  <option value="Single">Single</option>
                  <option value="Shared">Shared</option>
                </select>
              </label>

              <div className="preferences-toggle-list">
                <label className="preferences-toggle">
                  <span className="preferences-toggle-copy">
                    <strong>Smoking preference</strong>
                    <small>Smoking allowed / preference</small>
                  </span>
                  <input
                    type="checkbox"
                    name="smoking"
                    checked={formData.smoking}
                    onChange={handleChange}
                  />
                  <span className="preferences-toggle-track"></span>
                </label>

                <label className="preferences-toggle">
                  <span className="preferences-toggle-copy">
                    <strong>Pet preference</strong>
                    <small>Comfortable with pets</small>
                  </span>
                  <input
                    type="checkbox"
                    name="pets"
                    checked={formData.pets}
                    onChange={handleChange}
                  />
                  <span className="preferences-toggle-track"></span>
                </label>
              </div>
            </div>
          </section>

          {message && (
            <div
              className={`preferences-message ${messageType}`}
              role="status"
            >
              <span>{messageType === 'success' ? '✓' : '!'}</span>
              {message}
            </div>
          )}

          <div className="preferences-submit-area">
            <p>
              ✿ Your preferences help RoomSync find more compatible roommates.
            </p>

            <button
              type="submit"
              className="preferences-submit"
              disabled={loading || fetchingPreferences}
            >
              {fetchingPreferences
                ? 'Loading your preferences...'
                : loading
                  ? 'Saving your preferences...'
                  : 'Save My Preferences'}

              {!loading && !fetchingPreferences && (
                <span aria-hidden="true">→</span>
              )}
            </button>
          </div>
        </form>

        <footer className="preferences-footer">
          <span>RoomSync <b>✿</b></span>
          <p>Every space blooms with the right company.</p>
        </footer>
      </div>
    </main>
  );
}

export default Preferences;
