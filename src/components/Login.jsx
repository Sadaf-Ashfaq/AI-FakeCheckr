// Login.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Shield, Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';
import './Login.css';

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle login logic here
    console.log('Login attempt:', formData);
  };

  return (
    <div className="login-container">
      <div className="login-wrapper">
        <div className="login-content">
          {/* Logo Section */}
          <div className="login-header">
            <div className="login-logo">
              <Shield className="login-logo-icon" />
              <span className="login-logo-text">FakeCheckr</span>
            </div>
            <h1 className="login-title">Welcome Back</h1>
            <p className="login-subtitle">
              Sign in to your account to continue fact-checking and fighting misinformation
            </p>
          </div>

          {/* Login Form */}
          <div className="login-form-container">
            <form className="login-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="email" className="form-label">
                  Email Address
                </label>
                <div className="input-container">
                  <Mail className="input-icon" />
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="Enter your email"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="password" className="form-label">
                  Password
                </label>
                <div className="input-container">
                  <Lock className="input-icon" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="Enter your password"
                    required
                  />
                  <button
                    type="button"
                    className="toggle-password"
                    onClick={togglePasswordVisibility}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="toggle-icon" /> : <Eye className="toggle-icon" />}
                  </button>
                </div>
              </div>

              <div className="form-options">
                <div className="remember-me">
                  <input type="checkbox" id="remember" className="checkbox" />
                  <label htmlFor="remember" className="checkbox-label">
                    Remember me
                  </label>
                </div>
                <Link to="/forgot-password" className="forgot-password">
                  Forgot password?
                </Link>
              </div>

              <button type="submit" className="submit-btn">
                Sign In
                <ArrowRight className="button-icon" />
              </button>
            </form>

            <div className="login-footer">
              <p className="signup-prompt">
                Don't have an account?{' '}
                <Link to="/register" className="signup-link">
                  Sign up here
                </Link>
              </p>
            </div>
          </div>
        </div>

        {/* Side Graphics */}
        <div className="login-visual">
          <div className="visual-content">
            <div className="visual-graphic">
              <Shield className="visual-icon" />
            </div>
            <h2 className="visual-title">Secure & Trusted</h2>
            <p className="visual-description">
              Your data is protected with enterprise-grade security while you access 
              powerful fact-checking tools.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;