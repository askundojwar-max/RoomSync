
import { useState } from 'react';
import './App.css';

import Auth from './components/Auth';
import Dashboard from './components/Dashboard';
import Preferences from './components/Preferences';
import Matching from './components/Matching';

function App() {
  const [showAuth, setShowAuth] = useState(false);
  const [user, setUser] = useState(null);
  const [showPreferences, setShowPreferences] = useState(false);
  const [showMatching, setShowMatching] = useState(false);

  const handleLogin = (loggedInUser) => {
    setUser(loggedInUser);
    setShowAuth(false);
  };

  // Show pages for logged-in users
  if (user) {

    // Preferences page
    if (showPreferences) {
      return (
        <Preferences
          onBack={() => setShowPreferences(false)}
        />
      );
    }

    // Matching page
    if (showMatching) {
      return (
        <Matching
          onBack={() => setShowMatching(false)}
        />
      );
    }

    // Dashboard page
    return (
      <Dashboard
        user={user}
        onPreferences={() => setShowPreferences(true)}
        onMatching={() => setShowMatching(true)}
        onLogout={() => {
          localStorage.removeItem('roomsync_token');
          setUser(null);
          setShowPreferences(false);
          setShowMatching(false);
        }}
      />
    );
  }

  // Login / Register page
  if (showAuth) {
    return (
      <div>
        <button
          onClick={() => setShowAuth(false)}
          style={{ margin: '15px', cursor: 'pointer' }}
        >
          ← Back to Home
        </button>

        <Auth onLogin={handleLogin} />
      </div>
    );
  }

  // Landing page
  return (
    <div className="app">

      {/* Navigation */}
      <nav className="navbar">
        <a href="#" className="logo">
          <span className="logo-icon">R</span>
          RoomSync<span className="dot">.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#about">About</a>
        </div>

        <div className="nav-actions">
          {user ? (
            <>
              <span>Welcome, {user.fullName}</span>
              <button
                className="login-btn"
                onClick={() => {
                  localStorage.removeItem('roomsync_token');
                  setUser(null);
                }}
              >
                Log Out
              </button>
            </>
          ) : (
            <>
              <button
                className="login-btn"
                onClick={() => setShowAuth(true)}
              >
                Log In
              </button>

              <button
                className="signup-btn"
                onClick={() => setShowAuth(true)}
              >
                Get Started ↗
              </button>
            </>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">

          <div className="tag">
            <span className="tag-dot"></span>
            SMARTER LIVING STARTS HERE
          </div>

          <h1>
            Find your space.
            <br />
            Find your <span>people.</span>
          </h1>

          <p className="hero-description">
            Finding a roommate shouldn't feel like a gamble.
            Discover compatible people and shared spaces
            that match your lifestyle, budget and preferences.
          </p>

          <div className="hero-buttons">
            <button
              className="primary-btn"
              onClick={() => setShowAuth(true)}
            >
              Find My Roommate →
            </button>

            <button className="secondary-btn">
              Explore Rooms
            </button>
          </div>

          <div className="trust-info">
            <div className="avatar-stack">
              <span>A</span>
              <span>R</span>
              <span>S</span>
              <span>+</span>
            </div>

            <p>
              <strong>Better matches, better living.</strong>
              <br />
              Made for students and professionals.
            </p>
          </div>
        </div>

        {/* Hero Visual */}
        <div className="hero-visual">
          <div className="visual-circle"></div>

          <div className="floating-card main-card">
            <div className="card-top">
              <span className="match-label">YOUR MATCH</span>
              <span className="online-dot"></span>
            </div>

            <div className="profile-avatar">R</div>
            <h3>Meet Rahul</h3>
            <p className="profile-location">
              📍 Nagpur, Maharashtra
            </p>

            <div className="match-score">
              <strong>94%</strong>
              <span>Compatibility</span>
            </div>

            <div className="progress-bar">
              <div></div>
            </div>

            <div className="match-details">
              <span>✓ Similar lifestyle</span>
              <span>✓ Budget compatible</span>
              <span>✓ Same location</span>
            </div>

            <button className="connect-btn">
              View Profile →
            </button>
          </div>

          <div className="floating-card small-card">
            <span className="small-icon">⌂</span>
            <div>
              <strong>Your ideal space</strong>
              <p>Find rooms that fit your budget</p>
            </div>
          </div>

          <div className="floating-card ai-card">
            ✦ AI-Powered Matching
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="search-section">
        <div className="search-heading">
          <h2>Start your search</h2>
          <p>Tell us what you're looking for.</p>
        </div>

        <div className="search-box">
          <div className="search-field">
            <span>📍</span>
            <div>
              <label>LOCATION</label>
              <input placeholder="Enter preferred city" />
            </div>
          </div>

          <div className="search-field">
            <span>₹</span>
            <div>
              <label>MONTHLY BUDGET</label>
              <input placeholder="e.g. 8,000 - 12,000" />
            </div>
          </div>

          <div className="search-field">
            <span>⌂</span>
            <div>
              <label>LOOKING FOR</label>
              <select defaultValue="">
                <option value="" disabled>
                  Select preference
                </option>
                <option>Roommate</option>
                <option>Shared Room</option>
                <option>Accommodation</option>
              </select>
            </div>
          </div>

          <button className="search-btn">
            Search →
          </button>
        </div>
      </section>

      {/* Features */}
      <section className="features-section" id="features">
        <div className="section-heading">
          <span className="eyebrow">WHY ROOMSYNC?</span>
          <h2>More than just finding a room.</h2>
          <p>
            A smarter way to find people and spaces
            that feel right for you.
          </p>
        </div>

        <div className="feature-grid">
          <div className="feature-card">
            <div className="feature-icon blue">✦</div>
            <h3>AI-Powered Matching</h3>
            <p>
              Find compatible roommates based on your
              habits, interests and lifestyle preferences.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon purple">⌂</div>
            <h3>Shared Accommodation</h3>
            <p>
              Explore available rooms and properties
              that fit your location and budget.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon green">♧</div>
            <h3>Lifestyle Compatibility</h3>
            <p>
              Compare cleanliness, sleep schedules,
              food habits and everyday routines.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon orange">♡</div>
            <h3>Meaningful Connections</h3>
            <p>
              Connect with potential roommates and
              make shared living easier.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-section" id="how-it-works">
        <div className="section-heading">
          <span className="eyebrow">SIMPLE PROCESS</span>
          <h2>Your next chapter starts in 3 steps.</h2>
        </div>

        <div className="steps-grid">
          <div className="step-card">
            <span className="step-number">01</span>
            <h3>Create your profile</h3>
            <p>
              Share your budget, location and living preferences.
            </p>
          </div>

          <div className="step-card">
            <span className="step-number">02</span>
            <h3>Discover your matches</h3>
            <p>
              Explore compatible roommates recommended by RoomSync.
            </p>
          </div>

          <div className="step-card">
            <span className="step-number">03</span>
            <h3>Connect and move in</h3>
            <p>
              Connect with people and find your ideal shared space.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="about">
        <a href="#" className="logo footer-logo">
          <span className="logo-icon">R</span>
          RoomSync<span className="dot">.</span>
        </a>

        <p>Find your space. Find your people.</p>
        <span>© 2026 RoomSync. All rights reserved.</span>
      </footer>

    </div>
  );
}

export default App;
