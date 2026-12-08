
import { useState } from 'react';
import './App.css';

import Auth from './components/Auth';
import Dashboard from './components/Dashboard';
import Preferences from './components/Preferences';
import Matching from './components/Matching';
import Profile from './components/Profile';

/* =====================================
   ROOMSYNC LOGO
===================================== */

function RoomSyncLogo() {
  return (
    <span className="roomsync-logo">
      <svg
        viewBox="0 0 64 64"
        className="roomsync-mark"
        aria-hidden="true"
      >
        <path
          d="M32 5 9 26v29h46V26L32 5Z"
          fill="none"
          stroke="#F28C19"
          strokeWidth="5"
          strokeLinejoin="round"
        />

        <path d="M23 55V35h18v20Z" fill="#124653" />

        <path
          d="M8 48C18 45 24 49 29 58 17 60 10 56 8 48Z"
          fill="#6F9474"
        />

        <path
          d="M56 48C46 45 40 49 35 58c12 2 19-2 21-10Z"
          fill="#6F9474"
        />

        <path
          d="M32 12v13M25 26h14"
          stroke="#F28C19"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>

      <span className="roomsync-wordmark">
        Room<span>Sync</span>
      </span>
    </span>
  );
}

/* =====================================
   LANDING PAGE
===================================== */

function LandingPage({ onLogin }) {
  return (
    <div className="app" id="home">

      <nav className="navbar">
        <a href="#home" className="logo">
          <RoomSyncLogo />
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#about">About</a>
        </div>

        <div className="nav-actions">
          <button
            className="login-btn"
            onClick={onLogin}
          >
            Log In
          </button>

          <button
            className="signup-btn"
            onClick={onLogin}
          >
            Get Started <span>↗</span>
          </button>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-content">

          <div className="tag">
            <span className="tag-dot"></span>
            A BETTER WAY TO FIND YOUR ROOMMATE
          </div>

          <h1>
            Find your space.
            <br />
            Find your <span>people.</span>
          </h1>

          <p className="hero-description">
            Finding the right roommate is about more than
            sharing rent. Discover people whose lifestyle,
            budget and everyday habits feel right for you.
          </p>

          <div className="hero-buttons">
            <button
              className="primary-btn"
              onClick={onLogin}
            >
              Find My Roommate <span>→</span>
            </button>

            <a href="#features" className="secondary-btn">
              Discover RoomSync
            </a>
          </div>

          <div className="trust-info">
            <div className="trust-icon">
              <span>✿</span>
            </div>

            <p>
              <strong>Better matches. Happier living.</strong>
              <br />
              Designed for students and professionals.
            </p>
          </div>

        </div>

        <div className="hero-visual">

          <div className="visual-circle"></div>

          <div className="floating-card main-card">

            <div className="card-top">
              <span className="match-label">
                A BETTER WAY TO LIVE
              </span>
              <span className="online-dot"></span>
            </div>

            <div className="profile-avatar">
              <span>⌂</span>
            </div>

            <h3>Find your kind of people.</h3>

            <p className="profile-location">
              Shared values. Compatible lifestyles.
            </p>

            <div className="match-score">
              <strong>✿</strong>
              <span>Meaningful connections</span>
            </div>

            <div className="progress-bar">
              <div></div>
            </div>

            <div className="match-details">
              <span>✓ Lifestyle compatibility</span>
              <span>✓ Budget preferences</span>
              <span>✓ Living habits</span>
            </div>

          </div>

          <div className="floating-card small-card">
            <span className="small-icon">🌿</span>

            <div>
              <strong>A place to belong</strong>
              <p>Make shared living feel like home.</p>
            </div>
          </div>

          <div className="floating-card ai-card">
            ✦ AI-Powered Matching
          </div>

        </div>
      </section>

      <section className="brand-message">
        <span className="eyebrow">WELCOME TO ROOMSYNC</span>

        <h2>
          Every space blooms with the right company.
        </h2>

        <p>
          Because the right people can turn an ordinary
          living space into a place that feels like home.
        </p>
      </section>

      <section
        className="features-section"
        id="features"
      >
        <div className="section-heading">

          <span className="eyebrow">
            WHY ROOMSYNC?
          </span>

          <h2>
            More than just finding a room.
          </h2>

          <p>
            A thoughtful approach to finding people
            who make shared living comfortable.
          </p>

        </div>

        <div className="feature-grid">

          <div className="feature-card">
            <div className="feature-icon orange">
              ✦
            </div>

            <h3>AI-Powered Matching</h3>

            <p>
              Discover compatible roommates through
              intelligent preference-based recommendations.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon blue">
              ⌂
            </div>

            <h3>Preference-Based Discovery</h3>

            <p>
              Find people based on your budget,
              location and accommodation preferences.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon green">
              ♧
            </div>

            <h3>Lifestyle Compatibility</h3>

            <p>
              Compare cleanliness, food habits,
              sleep schedules and everyday routines.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon purple">
              ♡
            </div>

            <h3>Meaningful Connections</h3>

            <p>
              Understand compatibility and start
              conversations with potential roommates.
            </p>
          </div>

        </div>
      </section>

      <section
        className="how-section"
        id="how-it-works"
      >

        <div className="section-heading">
          <span className="eyebrow">
            A SIMPLE PROCESS
          </span>

          <h2>
            Your next chapter starts here.
          </h2>
        </div>

        <div className="steps-grid">

          <div className="step-card">
            <span className="step-number">01</span>

            <h3>Create your profile</h3>

            <p>
              Tell us about your location,
              budget and living preferences.
            </p>
          </div>

          <div className="step-card">
            <span className="step-number">02</span>

            <h3>Discover your matches</h3>

            <p>
              Explore compatible roommates
              recommended by RoomSync.
            </p>
          </div>

          <div className="step-card">
            <span className="step-number">03</span>

            <h3>Find your connection</h3>

            <p>
              Understand your compatibility
              and discover the right living partner.
            </p>
          </div>

        </div>
      </section>

      <section className="cta-section">

        <span className="cta-flower">✿</span>

        <h2>
          Your next home starts with the right people.
        </h2>

        <p>
          Start discovering compatible roommates
          with RoomSync.
        </p>

        <button
          className="primary-btn"
          onClick={onLogin}
        >
          Get Started <span>→</span>
        </button>

      </section>

      <footer id="about">

        <a href="#home" className="logo footer-logo">
          <RoomSyncLogo />
        </a>

        <p>
          Every space blooms with the right company.
        </p>

        <span>
          © 2026 RoomSync. All rights reserved.
        </span>

      </footer>

    </div>
  );
}

/* =====================================
   MAIN APP
===================================== */

function App() {
  const [showAuth, setShowAuth] = useState(false);
  const [user, setUser] = useState(null);
  const [showProfile, setShowProfile] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [showMatching, setShowMatching] = useState(false);

  const handleLogin = (loggedInUser) => {
    setUser(loggedInUser);
    setShowAuth(false);
  };

  // Profile page
  if (user && showProfile) {
    return (
      <Profile
        user={user}
        onBack={() => setShowProfile(false)}
        onProfileUpdate={(updatedUser) => setUser(updatedUser)}
      />
    );
  }

  // Preferences page
  if (user && showPreferences) {
    return (
      <Preferences
        onBack={() => setShowPreferences(false)}
      />
    );
  }

  // Matching page
  if (user && showMatching) {
    return (
      <Matching
        onBack={() => setShowMatching(false)}
      />
    );
  }

  // Dashboard
  if (user) {
    return (
      <Dashboard
        user={user}
        onProfile={() => setShowProfile(true)}
        onPreferences={() => setShowPreferences(true)}
        onMatching={() => setShowMatching(true)}
        onLogout={() => {
          localStorage.removeItem('roomsync_token');

          setUser(null);
          setShowProfile(false);
          setShowPreferences(false);
          setShowMatching(false);
        }}
      />
    );
  }

  // Authentication
  if (showAuth) {
    return (
      <div className="auth-page-wrapper">

        <button
          className="auth-back-button"
          onClick={() => setShowAuth(false)}
        >
          ← Back to Home
        </button>

        <Auth onLogin={handleLogin} />

      </div>
    );
  }

  // Landing page
  return (
    <LandingPage
      onLogin={() => setShowAuth(true)}
    />
  );
}

export default App;
