// Home.jsx
import React from 'react';
import { Shield, Search, CheckCircle, TrendingUp, Users, Award } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Info } from 'lucide-react';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();
  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Combat Misinformation with <span className="highlight">AI-Powered</span> Fact Checking
            </h1>
            <p className="hero-subtitle">
              FakeCheckr uses advanced artificial intelligence to analyze news articles, social media posts,
              and online content to help you distinguish between authentic information and misinformation.
            </p>
            <div className="hero-buttons">
              <button className="primary-button" onClick={() => navigate('/scan')}>
                <Search className="button-icon" />
                Start Fact Checking
              </button>
              <button
  className="secondary-button"
  onClick={() => {
    const element = document.getElementById("how-it-works");
    element?.scrollIntoView({ behavior: "smooth" });
  }}
>
  <Info className="button-icon" />
  Learn How It Works
</button>

            </div>
          </div>
          <div className="hero-image">
            <div className="hero-graphic">
              <Shield className="hero-icon" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="section-header">
          <h2 className="section-title">Why Choose FakeCheckr?</h2>
          <p className="section-subtitle">
            Our cutting-edge technology provides comprehensive fact-checking capabilities
          </p>
        </div>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">
              <CheckCircle className="icon" />
            </div>
            <h3 className="feature-title">Real-time Analysis</h3>
            <p className="feature-description">
              Get instant results with our AI-powered fact-checking engine that processes information in real-time.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <TrendingUp className="icon" />
            </div>
            <h3 className="feature-title">Accuracy Score</h3>
            <p className="feature-description">
              Receive detailed accuracy ratings with confidence levels and supporting evidence for each claim.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <Users className="icon" />
            </div>
            <h3 className="feature-title">Community Verified</h3>
            <p className="feature-description">
              Benefit from our community of verified fact-checkers and journalists who validate our AI results.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stats-container">
          <div className="stat-item">
            <div className="stat-number">2M+</div>
            <div className="stat-label">Articles Checked</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">95%</div>
            <div className="stat-label">Accuracy Rate</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">50K+</div>
            <div className="stat-label">Active Users</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">24/7</div>
            <div className="stat-label">Monitoring</div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="how-it-works-section">
        <div className="section-header">
          <h2 className="section-title">How FakeCheckr Works</h2>
          <p className="section-subtitle">
            Our three-step process ensures thorough and accurate fact-checking
          </p>
        </div>
        <div className="steps-container">
          <div className="step-item">
            <div className="step-number">1</div>
            <div className="step-content">
              <h3 className="step-title">Submit Content</h3>
              <p className="step-description">
                Paste a URL, upload an image, or enter text that you want to fact-check
              </p>
            </div>
          </div>
          <div className="step-item">
            <div className="step-number">2</div>
            <div className="step-content">
              <h3 className="step-title">AI Analysis</h3>
              <p className="step-description">
                Our advanced AI analyzes the content against multiple reliable sources and databases
              </p>
            </div>
          </div>
          <div className="step-item">
            <div className="step-number">3</div>
            <div className="step-content">
              <h3 className="step-title">Get Results</h3>
              <p className="step-description">
                Receive a detailed report with accuracy score, supporting evidence, and recommendations
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <Award className="cta-icon" />
          <h2 className="cta-title">Ready to Fight Misinformation?</h2>
          <p className="cta-subtitle">
            Join thousands of users who trust FakeCheckr to verify their information
          </p>
          <button className="cta-button">
            Get Started Free
          </button>
        </div>
      </section>
      

    </div>
    
  );
};

export default Home;

