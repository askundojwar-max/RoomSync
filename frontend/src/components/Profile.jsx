
import { useRef, useState } from 'react';
import API from '../services/api';
import './Profile.css';

function Profile({ user, onBack, onProfileUpdate }) {
  const fileInputRef = useRef(null);

  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(user?.profilePhotoUrl || '');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const token = localStorage.getItem('roomsync_token');

  const initials = (user?.fullName || 'User')
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];

    setMessage('');
    setError('');

    if (!file) return;

    const allowedTypes = [
      'image/jpeg',
      'image/png',
      'image/webp'
    ];

    if (!allowedTypes.includes(file.type)) {
      setError('Please select a JPEG, PNG or WebP image.');
      event.target.value = '';
      return;
    }

    if (file.size > 3 * 1024 * 1024) {
      setError('Image size must be less than 3 MB.');
      event.target.value = '';
      return;
    }

    setSelectedFile(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      setError('Please select a photo first.');
      return;
    }

    try {
      setLoading(true);
      setError('');
      setMessage('');

      const formData = new FormData();
      formData.append('photo', selectedFile);

      const response = await API.post(
        '/auth/profile/photo',
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const updatedUser = response.data.user;

      setPreview(updatedUser.profilePhotoUrl);
      setSelectedFile(null);
      setMessage('Profile photo updated successfully!');

      if (onProfileUpdate) {
        onProfileUpdate(updatedUser);
      }

      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }

    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Could not upload your photo. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="profile-page">

      <header className="profile-header">
        <button
          className="profile-back-btn"
          onClick={onBack}
        >
          ← Back to Dashboard
        </button>

        <div className="profile-brand">
          <span className="profile-brand-icon">⌂</span>
          <span>RoomSync</span>
        </div>
      </header>

      <main className="profile-container">

        <div className="profile-heading">
          <span className="profile-eyebrow">YOUR PERSONAL SPACE</span>

          <h1>My Profile</h1>

          <p>
            Make your profile yours. Let potential roommates
            get to know the person behind the preferences.
          </p>
        </div>

        <section className="profile-card">

          <div className="profile-card-heading">
            <div>
              <span className="profile-eyebrow">PROFILE DETAILS</span>
              <h2>Your information</h2>
            </div>
            <span className="profile-flower">✿</span>
          </div>

          <div className="profile-photo-section">

            <div className="profile-photo">
              {preview ? (
                <img
                  src={preview}
                  alt="Profile"
                />
              ) : (
                <span>{initials}</span>
              )}
            </div>

            <div className="profile-photo-info">
              <h3>Profile Photo</h3>

              <p>
                Add a photo so your potential roommates
                can recognize you.
              </p>

              <div className="profile-photo-actions">

                <button
                  className="profile-upload-btn"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={loading}
                >
                  Choose Photo
                </button>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleFileChange}
                  hidden
                />

                <span className="profile-file-limit">
                  JPG, PNG or WebP · Max 3 MB
                </span>

              </div>
            </div>

          </div>

          {selectedFile && (
            <div className="profile-selected-file">
              Selected: {selectedFile.name}
            </div>
          )}

          {error && (
            <div className="profile-message error">
              {error}
            </div>
          )}

          {message && (
            <div className="profile-message success">
              {message}
            </div>
          )}

          <div className="profile-divider"></div>

          <div className="profile-details-grid">

            <div className="profile-field">
              <label>Full Name</label>
              <div className="profile-field-value">
                {user?.fullName || 'Not available'}
              </div>
            </div>

            <div className="profile-field">
              <label>Email Address</label>
              <div className="profile-field-value">
                {user?.email || 'Not available'}
              </div>
            </div>

            <div className="profile-field">
              <label>Account Type</label>
              <div className="profile-field-value">
                {user?.role || 'Student'}
              </div>
            </div>

          </div>

          <div className="profile-footer">

            <button
              className="profile-save-btn"
              onClick={handleUpload}
              disabled={!selectedFile || loading}
            >
              {loading ? 'Uploading...' : 'Save Profile Photo'}
            </button>

          </div>

        </section>

        <p className="profile-bottom-note">
          Every space blooms with the right company. ✿
        </p>

      </main>

    </div>
  );
}

export default Profile;
