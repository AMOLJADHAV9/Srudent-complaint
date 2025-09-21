import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import RealImage from '../../components/RealImage/RealImage';
import './HomePage.css';

const HomePage: React.FC = () => {
  const { isAuthenticated, user } = useAuth();

  return (
    <div className="homepage">
      <div className="hero-section">
        <div className="hero-content">
          {/* Real image for campus background */}
          <div className="hero-image-placeholder">
            <RealImage 
              src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80"
              alt="University Campus"
              height="300px"
            />
          </div>
          
          <h1>Welcome to StudyComplaint</h1>
          <p className="hero-subtitle">
            Your voice matters. Submit and track your academic complaints easily and efficiently.
          </p>
          
          {isAuthenticated ? (
            <div className="hero-actions">
              <p className="welcome-back">Welcome back, {user?.username}!</p>
              <Link to="/dashboard" className="btn-primary">
                Go to Dashboard
              </Link>
            </div>
          ) : (
            <div className="hero-actions">
              <Link to="/signup" className="btn-primary">
                Get Started
              </Link>
              <Link to="/login" className="btn-secondary">
                Sign In
              </Link>
            </div>
          )}
        </div>
      </div>

      <div className="features-section">
        <div className="container">
          <h2>Why Choose StudyComplaint?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon-placeholder">
                <RealImage 
                  src="https://images.unsplash.com/photo-1520085601670-ee14aa5fa3e8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80"
                  alt="Easy Submission"
                  width="80px"
                  height="80px"
                  borderRadius="50%"
                />
              </div>
              <h3>Easy Submission</h3>
              <p>Submit your complaints quickly with our intuitive interface.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon-placeholder">
                <RealImage 
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80"
                  alt="Track Progress"
                  width="80px"
                  height="80px"
                  borderRadius="50%"
                />
              </div>
              <h3>Track Progress</h3>
              <p>Monitor the status of your complaints in real-time.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon-placeholder">
                <RealImage 
                  src="https://images.unsplash.com/photo-1550353127-b0da3aeaa0ca?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80"
                  alt="Secure & Private"
                  width="80px"
                  height="80px"
                  borderRadius="50%"
                />
              </div>
              <h3>Secure & Private</h3>
              <p>Your information is protected with enterprise-grade security.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon-placeholder">
                <RealImage 
                  src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80"
                  alt="Fast Response"
                  width="80px"
                  height="80px"
                  borderRadius="50%"
                />
              </div>
              <h3>Fast Response</h3>
              <p>Get quick responses from the administration team.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <h3>500+</h3>
              <p>Complaints Resolved</p>
            </div>
            <div className="stat-item">
              <h3>98%</h3>
              <p>Satisfaction Rate</p>
            </div>
            <div className="stat-item">
              <h3>24h</h3>
              <p>Average Response Time</p>
            </div>
            <div className="stat-item">
              <h3>1000+</h3>
              <p>Active Students</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;