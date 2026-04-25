import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './Login.css';
import netflixBg from './assets/netflix.jpg'; 

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false); // Added loading state
  const navigate = useNavigate();

  const backendUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true); // Start loading
    setError('');
  
    try {
      const response = await axios.post(`${backendUrl}/api/login`, { 
        email, 
        password 
      }, {
        withCredentials: true 
      });

      if (response.data.success) {
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.message || "Invalid email or password.");
    } finally {
      setLoading(false); // Stop loading regardless of result
    }
  };

  return (
    <div className="login-wrapper" style={{ '--bg-image': `url(${netflixBg})` }}>
      <div className="login-header">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
          alt="Netflix"
        />
      </div>

      <div className="login-content">
        <div className="login-form-box">
          <h2>Sign In</h2>

          {error && <div className="error-alert">{error}</div>}

          <form onSubmit={handleLogin}>
            <div className="input-group">
              <input
                type="email"
                placeholder="Email or phone number"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="input-group">
              <input
                type="password"
                placeholder="Password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {/* Updated button with loading text */}
            <button type="submit" className="login-button" disabled={loading}>
              {loading ? "Signing In..." : "Sign In"}
            </button>

            <div className="form-options">
              <div className="remember">
                <input type="checkbox" id="rem" />
                <label htmlFor="rem">Remember me</label>
              </div>
              <a href="#">Need help?</a>
            </div>
          </form>

          <div className="login-footer">
            <p>New to Netflix? <a href="#">Sign up now.</a></p>
            <p className="recaptcha">
              This page is protected by Google reCAPTCHA to ensure you're not a bot.
              <a href="#"> Learn more.</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;