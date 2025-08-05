// Register.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Shield, Mail, Lock, Eye, EyeOff, User, ArrowRight, Check } from 'lucide-react';
import './Register.css';

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword(!showConfirmPassword);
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
    // Handle registration logic here
    console.log('Registration attempt:', formData);
  };

  return (
    <div className="register-container">
      <div className="register-wrapper">
        <div className="register-content">
          {/* Logo Section */}
          <div className="register-header">
            <div className="register-logo">
              <Shield className="register-logo-icon" />
              <span className="register-logo-text">FakeCheckr</span>
            </div>
            <h1 className="register-title">Create Your Account</h1>
            <p className="register-subtitle">
              Join thousands of users fighting misinformation with AI-powered fact-checking
            </p>
          </div>

          {/* Registration Form */}
          <div className="register-form-container">
            <form className="register-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="fullName" className="form-label">
                  Full Name
                </label>
                <div className="input-container">
                  <User className="input-icon" />
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="Enter your full name"
                    required
                  />
                </div>
              </div>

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
                    placeholder="Create a password"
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

              <div className="form-group">
                <label htmlFor="confirmPassword" className="form-label">
                  Confirm Password
                </label>
                <div className="input-container">
                  <Lock className="input-icon" />
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    id="confirmPassword"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="Confirm your password"
                    required
                  />
                  <button
                    type="button"
                    className="toggle-password"
                    onClick={toggleConfirmPasswordVisibility}
                    aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                  >
                    {showConfirmPassword ? <EyeOff className="toggle-icon" /> : <Eye className="toggle-icon" />}
                  </button>
                </div>
              </div>

              <div className="form-options">
                <div className="terms-agreement">
                  <input type="checkbox" id="terms" className="checkbox" required />
                  <label htmlFor="terms" className="checkbox-label">
                    I agree to the{' '}
                    <Link to="/terms" className="terms-link">
                      Terms of Service
                    </Link>{' '}
                    and{' '}
                    <Link to="/privacy" className="terms-link">
                      Privacy Policy
                    </Link>
                  </label>
                </div>
              </div>

              <button type="submit" className="submit-btn">
                Create Account
                <ArrowRight className="button-icon" />
              </button>
            </form>

            <div className="register-footer">
              <p className="login-prompt">
                Already have an account?{' '}
                <Link to="/login" className="login-link">
                  Sign in here
                </Link>
              </p>
            </div>
          </div>
        </div>

        {/* Side Graphics */}
        <div className="register-visual">
          <div className="visual-content">
            <div className="visual-graphic">
              <Check className="visual-icon" />
            </div>
            <h2 className="visual-title">Join the Community</h2>
            <p className="visual-description">
              Become part of a global network dedicated to combating misinformation 
              and promoting truth in the digital age.
            </p>
            <div className="benefits-list">
              <div className="benefit-item">
                <Check className="benefit-icon" />
                <span>Unlimited fact-checking</span>
              </div>
              <div className="benefit-item">
                <Check className="benefit-icon" />
                <span>Real-time accuracy reports</span>
              </div>
              <div className="benefit-item">
                <Check className="benefit-icon" />
                <span>Community verification</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;