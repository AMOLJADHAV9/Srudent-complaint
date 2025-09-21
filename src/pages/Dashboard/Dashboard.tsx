import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Complaint } from '../../types';
import { studentAPI } from '../../services/api';
import ComplaintCard from '../../components/ComplaintCard/ComplaintCard';
import ComplaintModal from '../../components/ComplaintModal/ComplaintModal';
import RealImage from '../../components/RealImage/RealImage';
import './Dashboard.css';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    resolved: 0,
    rejected: 0
  });

  const fetchComplaints = async () => {
    try {
      setLoading(true);
      const response = await studentAPI.getMyComplaints();
      const data = response.data;
      setComplaints(data);
      
      // Calculate stats
      const total = data.length;
      const pending = data.filter((c: Complaint) => c.status === 'PENDING').length;
      const inProgress = data.filter((c: Complaint) => c.status === 'IN_PROGRESS').length;
      const resolved = data.filter((c: Complaint) => c.status === 'RESOLVED').length;
      const rejected = data.filter((c: Complaint) => c.status === 'REJECTED').length;
      
      setStats({ total, pending, inProgress, resolved, rejected });
    } catch (err) {
      setError('Failed to fetch complaints');
      console.error('Error fetching complaints:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  const handleComplaintSubmit = async () => {
    try {
      setIsModalOpen(false);
      fetchComplaints();
    } catch (err) {
      setError('Failed to submit complaint');
      console.error('Error submitting complaint:', err);
    }
  };

  const handleRefresh = () => {
    fetchComplaints();
  };

  if (loading) {
    return (
      <div className="dashboard">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="container">
        <div className="dashboard-header">
          {/* Student dashboard header image */}
          <div style={{ marginBottom: '1.5rem', borderRadius: '12px', overflow: 'hidden' }}>
            <RealImage 
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80"
              alt="Student Learning"
              height="200px"
            />
          </div>
          
          <h1>Student Dashboard</h1>
          <p>Welcome back, {user?.username}. Here you can manage your complaints and track their progress.</p>
        </div>

        <div className="stats-grid">
          <div className="stat-card pending">
            <div className="stat-icon">⏳</div>
            <div className="stat-content">
              <h3>{stats.pending}</h3>
              <p>Pending</p>
            </div>
          </div>
          
          <div className="stat-card in-progress">
            <div className="stat-icon">🔄</div>
            <div className="stat-content">
              <h3>{stats.inProgress}</h3>
              <p>In Progress</p>
            </div>
          </div>
          
          <div className="stat-card resolved">
            <div className="stat-icon">✅</div>
            <div className="stat-content">
              <h3>{stats.resolved}</h3>
              <p>Resolved</p>
            </div>
          </div>
          
          <div className="stat-card rejected">
            <div className="stat-icon">❌</div>
            <div className="stat-content">
              <h3>{stats.rejected}</h3>
              <p>Rejected</p>
            </div>
          </div>
        </div>

        <div className="dashboard-actions">
          <button 
            className="btn-primary-large"
            onClick={() => setIsModalOpen(true)}
          >
            <span>📝</span>
            Submit New Complaint
          </button>
          
          <button 
            className="btn-secondary"
            onClick={handleRefresh}
            disabled={loading}
          >
            <span>🔄</span>
            Refresh
          </button>
        </div>

        <div className="complaints-section">
          <div className="section-header">
            <h2>Your Complaints</h2>
          </div>
          
          {error && (
            <div className="alert alert-error">
              {error}
              <button 
                className="alert-close"
                onClick={() => setError(null)}
              >
                ×
              </button>
            </div>
          )}
          
          {complaints.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📭</div>
              <h3>No Complaints Yet</h3>
              <p>You haven't submitted any complaints. Click the button above to submit your first complaint.</p>
              <div className="empty-state-actions">
                <button 
                  className="btn-primary"
                  onClick={() => setIsModalOpen(true)}
                >
                  Submit Complaint
                </button>
              </div>
            </div>
          ) : (
            <div className="complaints-grid">
              {complaints.map(complaint => (
                <ComplaintCard 
                  key={complaint.id} 
                  complaint={complaint} 
                />
              ))}
            </div>
          )}
        </div>
      </div>
      
      {isModalOpen && (
        <ComplaintModal
          onClose={() => setIsModalOpen(false)}
          onSubmitted={handleComplaintSubmit}
        />
      )}
    </div>
  );
};

export default Dashboard;