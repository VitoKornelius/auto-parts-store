// src/components/Login.js
import React, { useState } from 'react';
import { getAuth, signInWithPopup } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';
import { googleAuthProvider } from './Firebase';
import '../styles/Login.css'; // Import styles for the login page

function Login() {
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const auth = getAuth();

  const handleGoogleLogin = async () => {
    try {
      await signInWithPopup(auth, googleAuthProvider);
      navigate('/');
    } catch (error) {
      setError('Google login failed');
      console.error('Error signing in with Google:', error);
    }
  };

  return (
    <div className="page-container">
      <div className="login-container">
        <h2>Login</h2>
        <button onClick={handleGoogleLogin} className="google-login-button">Sign in with Google</button>
        {error && <div className="error-message">{error}</div>}
      </div>
    </div>
  );
}

export default Login;
