
import { useState } from 'react';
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
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setLoading(true);

    try {
      const token = localStorage.getItem('roomsync_token');

      const response = await API.post(
        '/preferences',
        {
          ...formData,
          minBudget: Number(formData.minBudget),
          maxBudget: Number(formData.maxBudget)
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setMessage(response.data.message);
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        'Unable to save preferences.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="preferences-container">
      <div className="preferences-card">

        <button
          type="button"
          className="back-btn"
          onClick={onBack}
        >
          ← Back to Dashboard
        </button>

        <h1>My Living Preferences</h1>
        <p>Tell us what your ideal living arrangement looks like.</p>

        <form onSubmit={handleSubmit}>

          <label>Preferred City *</label>
          <input
            name="city"
            value={formData.city}
            onChange={handleChange}
            placeholder="Enter city"
            required
          />

          <label>Preferred Area</label>
          <input
            name="area"
            value={formData.area}
            onChange={handleChange}
            placeholder="Enter preferred area"
          />

          <div className="budget-fields">
            <div>
              <label>Minimum Budget (₹) *</label>
              <input
                type="number"
                name="minBudget"
                min="0"
                value={formData.minBudget}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label>Maximum Budget (₹) *</label>
              <input
                type="number"
                name="maxBudget"
                min="0"
                value={formData.maxBudget}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <label>Accommodation Type *</label>
          <select
            name="accommodation"
            value={formData.accommodation}
            onChange={handleChange}
          >
            <option value="Flat">Flat</option>
            <option value="PG">PG</option>
            <option value="Hostel">Hostel</option>
          </select>

          <label>Food Preference *</label>
          <select
            name="foodPreference"
            value={formData.foodPreference}
            onChange={handleChange}
          >
            <option value="Vegetarian">Vegetarian</option>
            <option value="Non-Vegetarian">Non-Vegetarian</option>
            <option value="Eggetarian">Eggetarian</option>
          </select>

          <label>Lifestyle *</label>
          <select
            name="lifestyle"
            value={formData.lifestyle}
            onChange={handleChange}
          >
            <option value="Early Bird">Early Bird</option>
            <option value="Night Owl">Night Owl</option>
          </select>

          <label>Cleanliness Preference *</label>
          <select
            name="cleanliness"
            value={formData.cleanliness}
            onChange={handleChange}
          >
            <option value="Low">Low</option>
            <option value="Moderate">Moderate</option>
            <option value="High">High</option>
          </select>

          <label>Room Sharing *</label>
          <select
            name="roomSharing"
            value={formData.roomSharing}
            onChange={handleChange}
          >
            <option value="Single">Single</option>
            <option value="Shared">Shared</option>
          </select>

          <div className="checkbox-group">
            <label>
              <input
                type="checkbox"
                name="smoking"
                checked={formData.smoking}
                onChange={handleChange}
              />
              Smoking allowed / preference
            </label>

            <label>
              <input
                type="checkbox"
                name="pets"
                checked={formData.pets}
                onChange={handleChange}
              />
              Comfortable with pets
            </label>
          </div>

          <button type="submit" disabled={loading}>
            {loading ? 'Saving...' : 'Save Preferences'}
          </button>

          {message && <p className="preferences-message">{message}</p>}

        </form>
      </div>
    </div>
  );
}

export default Preferences;
