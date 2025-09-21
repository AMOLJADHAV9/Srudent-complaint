import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import './Header.css';

const Header: React.FC = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <span className="logo-icon">🎓</span>
          <h1>StudyComplaint</h1>
        </Link>
        
        <nav className="nav">
          {isAuthenticated ? (
            <div className="nav-authenticated">
              <span className="user-welcome">
                Welcome, {user?.username}
                {user?.role === 'ADMIN' && (
                  <span className="role-badge admin">Admin</span>
                )}
              </span>
              {user?.role === 'ADMIN' ? (
                <Link to="/admin/dashboard" className="nav-link">
                  <span>Admin Dashboard</span>
                </Link>
              ) : (
                <Link to="/dashboard" className="nav-link">
                  <span>Dashboard</span>
                </Link>
              )}
              <button onClick={handleLogout} className="btn-logout">
                Logout
              </button>
            </div>
          ) : (
            <div className="nav-guest">
              <Link to="/login" className="btn-login">
                Student Login
              </Link>
              <Link to="/admin/login" className="btn-admin-login">
                Admin Login
              </Link>
              <Link to="/signup" className="btn-signup">
                Sign Up
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;