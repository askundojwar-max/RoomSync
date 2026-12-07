
import { useEffect, useState } from 'react';
import API from '../services/api';
import './Dashboard.css';

function Dashboard({ user, onLogout, onPreferences }) {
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

        setProfile(response.data.user || response.data.profile || user);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          'Unable to load your profile.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [user]);

  if (loading) {
    return <div className="dashboard-loading">Loading dashboard...</div>;
  }

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div>
          <h1>RoomSync<span>.</span></h1>
          <p>Your personal living space dashboard</p>
        </div>
        <div className="dashboard-user">
  Welcome, {profile?.fullName || user?.fullName || 'User'}

  <button onClick={onLogout} className="logout-btn">
    Log Out
  </button>
</div>
      </header>

      {error && <p className="dashboard-error">{error}</p>}

      <section className="dashboard-welcome">
        <span className="dashboard-tag">YOUR ROOMSYNC SPACE</span>
        <h2>Find a place that feels like home.</h2>
        <p>
          Manage your preferences and discover people
          who match your lifestyle.
        </p>
      </section>

      <section className="dashboard-grid">
        <div className="dashboard-card">
  <span className="dashboard-icon">⚙️</span>
  <h3>My Preferences</h3>
  <p>Tell us about your ideal living arrangement.</p>
  <button onClick={onPreferences}>
    Set Preferences →
  </button>
</div>

        <div className="dashboard-card">
          <span className="dashboard-icon">⚙️</span>
          <h3>My Preferences</h3>
          <p>Tell us about your ideal living arrangement.</p>
          <button onClick={onPreferences}>
  Set Preferences →
</button>
        </div>

        <div className="dashboard-card">
          <span className="dashboard-icon">✦</span>
          <h3>Find Roommates</h3>
          <p>Discover compatible people using RoomSync matching.</p>
          <button disabled>Coming Soon</button>
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
