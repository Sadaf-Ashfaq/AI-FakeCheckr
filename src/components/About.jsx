// About.jsx
import React from 'react';
import { Shield, Target, Users, Award, CheckCircle, TrendingUp, Globe, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './About.css';

const About = () => {
  const navigate = useNavigate();
  return (
    <div className="about-container">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero-content">
          <h1 className="about-hero-title">About FakeCheckr</h1>
          <p className="about-hero-subtitle">
            Empowering people worldwide to distinguish truth from misinformation through
            cutting-edge AI technology and comprehensive fact-checking solutions.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="mission-section">
        <div className="mission-content">
          <div className="mission-text">
            <h2 className="mission-title">Our Mission</h2>
            <p className="mission-description">
              In an era of information overload, FakeCheckr stands as your trusted guardian against
              misinformation. We leverage advanced artificial intelligence, machine learning, and
              human expertise to provide accurate, real-time fact-checking services that empower
              individuals and organizations to make informed decisions.
            </p>
            <div className="mission-points">
              <div className="mission-point">
                <CheckCircle className="mission-icon" />
                <span>Combat misinformation at scale</span>
              </div>
              <div className="mission-point">
                <CheckCircle className="mission-icon" />
                <span>Promote media literacy and critical thinking</span>
              </div>
              <div className="mission-point">
                <CheckCircle className="mission-icon" />
                <span>Support democratic discourse and informed citizenship</span>
              </div>
            </div>
          </div>
          <div className="mission-visual">
            <div className="mission-graphic">
              <Target className="mission-graphic-icon" />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section">
        <div className="values-header">
          <h2 className="values-title">Our Core Values</h2>
          <p className="values-subtitle">
            The principles that guide everything we do at FakeCheckr
          </p>
        </div>
        <div className="values-grid">
          <div className="value-card">
            <div className="value-icon">
              <Shield className="icon" />
            </div>
            <h3 className="value-title">Accuracy First</h3>
            <p className="value-description">
              We prioritize precision and reliability in every fact-check, maintaining the highest
              standards of accuracy through rigorous verification processes.
            </p>
          </div>
          <div className="value-card">
            <div className="value-icon">
              <Globe className="icon" />
            </div>
            <h3 className="value-title">Global Perspective</h3>
            <p className="value-description">
              Our platform serves users worldwide, adapting to different languages, cultures,
              and information ecosystems to provide relevant, localized fact-checking.
            </p>
          </div>
          <div className="value-card">
            <div className="value-icon">
              <Users className="icon" />
            </div>
            <h3 className="value-title">Community-Driven</h3>
            <p className="value-description">
              We believe in the power of collective intelligence, fostering a community of
              fact-checkers, journalists, and informed citizens working together.
            </p>
          </div>
          <div className="value-card">
            <div className="value-icon">
              <TrendingUp className="icon" />
            </div>
            <h3 className="value-title">Continuous Innovation</h3>
            <p className="value-description">
              We constantly evolve our technology and methodologies to stay ahead of emerging
              forms of misinformation and disinformation tactics.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="story-section">
        <div className="story-content">
          <h2 className="story-title">Our Story</h2>
          <div className="story-timeline">
            <div className="timeline-item">
              <div className="timeline-year">2023</div>
              <div className="timeline-content">
                <h3 className="timeline-title">The Beginning</h3>
                <p className="timeline-description">
                  FakeCheckr was founded by a team of AI researchers, journalists, and digital
                  literacy advocates who recognized the urgent need for scalable fact-checking
                  solutions.
                </p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-year">2024</div>
              <div className="timeline-content">
                <h3 className="timeline-title">AI Innovation</h3>
                <p className="timeline-description">
                  We launched our advanced AI fact-checking engine, capable of processing multiple
                  languages and analyzing complex multimedia content with unprecedented accuracy.
                </p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-year">2025</div>
              <div className="timeline-content">
                <h3 className="timeline-title">Global Impact</h3>
                <p className="timeline-description">
                  Today, FakeCheckr serves over 50,000 users globally, having fact-checked millions
                  of pieces of content and contributed to a more informed digital society.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="technology-section">
        <div className="technology-content">
          <h2 className="technology-title">Cutting-Edge Technology</h2>
          <div className="technology-grid">
            <div className="tech-feature">
              <div className="tech-icon">
                <Award className="icon" />
              </div>
              <h3 className="tech-title">Advanced AI Models</h3>
              <p className="tech-description">
                Our proprietary machine learning models are trained on vast datasets of verified
                information, enabling sophisticated pattern recognition and claim verification.
              </p>
            </div>
            <div className="tech-feature">
              <div className="tech-icon">
                <Clock className="icon" />
              </div>
              <h3 className="tech-title">Real-Time Processing</h3>
              <p className="tech-description">
                Lightning-fast analysis capabilities allow us to fact-check content in real-time,
                providing immediate feedback on information accuracy and reliability.
              </p>
            </div>
            <div className="tech-feature">
              <div className="tech-icon">
                <Globe className="icon" />
              </div>
              <h3 className="tech-title">Multi-Source Verification</h3>
              <p className="tech-description">
                We cross-reference claims against multiple authoritative sources, databases,
                and expert knowledge to ensure comprehensive verification coverage.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="impact-section">
        <div className="impact-content">
          <h2 className="impact-title">Our Impact</h2>
          <div className="impact-stats">
            <div className="impact-stat">
              <div className="stat-number">2M+</div>
              <div className="stat-label">Content Pieces Analyzed</div>
            </div>
            <div className="impact-stat">
              <div className="stat-number">95%</div>
              <div className="stat-label">Accuracy Rate</div>
            </div>
            <div className="impact-stat">
              <div className="stat-number">50K+</div>
              <div className="stat-label">Active Users</div>
            </div>
            <div className="impact-stat">
              <div className="stat-number">30+</div>
              <div className="stat-label">Countries Served</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="about-cta">
        <div className="about-cta-content">
          <h2 className="about-cta-title">Join the Fight Against Misinformation</h2>
          <p className="about-cta-subtitle">
            Be part of a community dedicated to promoting truth and accuracy in our digital world.
          </p>
          <button className="about-cta-button" onClick={() => navigate('/scan')}>
  Get Started Today
</button>

        </div>
      </section>
    </div>
  );
};

export default About;

