import React from 'react';
import './Footer.css';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>MPGI Nanade SOE Khupsarwadi</h3>
            
            <p className="project-name">
              Student Complaint Management System
            </p>
          </div>
          
          <div className="footer-section">
            <h4>Contact Us</h4>
            <p className="college-email">
              <i className="fas fa-envelope"></i>
              info@mpisoe.ac.in
            </p>
          </div>
          
          <div className="footer-section">
            <h4>Follow Us</h4>
            <div className="social-icons">
              <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className="social-icon">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="https://www.twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon">
                <i className="fab fa-linkedin"></i>
              </a>
            </div>
          </div>
          
          <div className="footer-section">
            <h4>Developed By</h4>
            <p className="developer-name">Amol Jadhav</p>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Team Devstar. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;