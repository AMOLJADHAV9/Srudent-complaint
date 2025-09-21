import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { adminAPI } from '../../services/api';
import { Complaint, AdminStats } from '../../types';
import RealImage from '../../components/RealImage/RealImage';
import './AdminDashboard.css';

const AdminDashboard: React.FC = () => {
  const { user } = useAuth();
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
  const [showActionModal, setShowActionModal] = useState(false);
  const [actionType, setActionType] = useState<'IN_PROGRESS' | 'RESOLVED' | 'REJECTED' | null>(null);
  const [adminResponse, setAdminResponse] = useState('');
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [complaintsResponse, statsResponse] = await Promise.all([
        adminAPI.getAllComplaints(),
        adminAPI.getComplaintStats()
      ]);
      
      setComplaints(complaintsResponse.data);
      setStats(statsResponse.data);
      setError('');
    } catch (err: any) {
      setError('Failed to load data. Please try again.');
      console.error('Error fetching admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAction = (complaint: Complaint, action: 'IN_PROGRESS' | 'RESOLVED' | 'REJECTED') => {
    setSelectedComplaint(complaint);
    setActionType(action);
    setAdminResponse('');
    setShowActionModal(true);
  };

  const submitAction = async () => {
    if (!selectedComplaint || !actionType) return;
    
    try {
      setActionLoading(true);
      await adminAPI.updateComplaintStatus(selectedComplaint.id, {
        status: actionType,
        adminResponse: adminResponse.trim() || undefined
      });
      
      setShowActionModal(false);
      fetchData(); // Refresh data
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to update complaint status.');
    } finally {
      setActionLoading(false);
    }
  };

  const getStatusBadgeClass = (status: string) => {
    return `status-badge status-${status.toLowerCase()}`;
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'PENDING': return '⏳';
      case 'IN_PROGRESS': return '🔄';
      case 'RESOLVED': return '✅';
      case 'REJECTED': return '❌';
      default: return '📋';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="admin-dashboard loading">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading admin dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      <div className="admin-header">
        <div className="container">
          {/* Admin dashboard header image */}
          <div style={{ marginBottom: '1.5rem', borderRadius: '12px', overflow: 'hidden' }}>
            <RealImage 
              src="https://images.unsplash.com/photo-1521737711867-e3b97375f7b7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80"
              alt="Admin Dashboard"
              height="200px"
            />
          </div>
          
          <h1>Admin Dashboard 🛠️</h1>
          <p>Welcome back, {user?.username}! Manage student complaints</p>
        </div>
      </div>

      <div className="admin-content">
        <div className="container">
          {error && (
            <div className="alert alert-error">
              {error}
              <button onClick={() => setError('')} className="alert-close">×</button>
            </div>
          )}

          {/* Statistics Cards */}
          {stats && (
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon">📊</div>
                <div className="stat-content">
                  <h3>{stats.total}</h3>
                  <p>Total Complaints</p>
                </div>
              </div>
              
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
          )}

          {/* Recent Complaints */}
          <div className="complaints-section">
            <div className="section-header">
              <h2>All Complaints</h2>
              <button onClick={fetchData} className="btn-refresh">
                🔄 Refresh
              </button>
            </div>

            {complaints.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">📝</div>
                <h3>No complaints yet</h3>
                <p>Students haven't submitted any complaints</p>
              </div>
            ) : (
              <div className="complaints-table">
                <div className="table-header">
                  <div className="col-title">Complaint</div>
                  <div className="col-student">Student</div>
                  <div className="col-status">Status</div>
                  <div className="col-date">Submitted</div>
                  <div className="col-actions">Actions</div>
                </div>
                
                {complaints.map((complaint) => (
                  <div key={complaint.id} className="table-row">
                    <div className="col-title">
                      <h4>{complaint.title}</h4>
                      <p className="description">{complaint.description.substring(0, 100)}...</p>
                    </div>
                    <div className="col-student">
                      <span className="student-name">{complaint.studentUsername || 'Unknown User'}</span>
                      <span className="student-email">{complaint.studentEmail || 'Unknown Email'}</span>
                    </div>
                    <div className="col-status">
                      <span className={getStatusBadgeClass(complaint.status)}>
                        {getStatusIcon(complaint.status)} {complaint.status.replace('_', ' ')}
                      </span>
                    </div>
                    <div className="col-date">
                      {formatDate(complaint.submissionDate)}
                    </div>
                    <div className="col-actions">
                      {complaint.status === 'PENDING' && (
                        <>
                          <button 
                            onClick={() => handleAction(complaint, 'IN_PROGRESS')}
                            className="btn-action btn-progress"
                          >
                            Start Progress
                          </button>
                          <button 
                            onClick={() => handleAction(complaint, 'RESOLVED')}
                            className="btn-action btn-resolve"
                          >
                            Resolve
                          </button>
                          <button 
                            onClick={() => handleAction(complaint, 'REJECTED')}
                            className="btn-action btn-reject"
                          >
                            Reject
                          </button>
                        </>
                      )}
                      {complaint.status === 'IN_PROGRESS' && (
                        <>
                          <button 
                            onClick={() => handleAction(complaint, 'RESOLVED')}
                            className="btn-action btn-resolve"
                          >
                            Resolve
                          </button>
                          <button 
                            onClick={() => handleAction(complaint, 'REJECTED')}
                            className="btn-action btn-reject"
                          >
                            Reject
                          </button>
                        </>
                      )}
                      {(complaint.status === 'RESOLVED' || complaint.status === 'REJECTED') && (
                        <span className="status-final">Completed</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Action Modal */}
      {showActionModal && selectedComplaint && actionType && (
        <div className="modal-backdrop" onClick={() => setShowActionModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>
                {actionType === 'IN_PROGRESS' && '🔄 Mark as In Progress'}
                {actionType === 'RESOLVED' && '✅ Resolve Complaint'}
                {actionType === 'REJECTED' && '❌ Reject Complaint'}
              </h3>
              <button onClick={() => setShowActionModal(false)} className="modal-close">×</button>
            </div>
            
            <div className="modal-body">
              <div className="complaint-info">
                <h4>{selectedComplaint.title}</h4>
                <p><strong>Student:</strong> {selectedComplaint.studentUsername || 'Unknown User'}</p>
                <p><strong>Description:</strong> {selectedComplaint.description}</p>
              </div>
              
              {(actionType === 'RESOLVED' || actionType === 'IN_PROGRESS') && (
                <div className="form-group">
                  <label htmlFor="adminResponse">Admin Response {actionType === 'RESOLVED' ? '(Required)' : '(Optional)'}</label>
                  <textarea
                    id="adminResponse"
                    value={adminResponse}
                    onChange={(e) => setAdminResponse(e.target.value)}
                    placeholder={`Provide ${actionType === 'RESOLVED' ? 'resolution details' : 'progress update'}...`}
                    rows={4}
                    required={actionType === 'RESOLVED'}
                  />
                </div>
              )}
              
              {actionType === 'REJECTED' && (
                <div className="form-group">
                  <label htmlFor="adminResponse">Reason for Rejection (Optional)</label>
                  <textarea
                    id="adminResponse"
                    value={adminResponse}
                    onChange={(e) => setAdminResponse(e.target.value)}
                    placeholder="Explain why this complaint is being rejected..."
                    rows={4}
                  />
                </div>
              )}
            </div>
            
            <div className="modal-actions">
              <button 
                onClick={() => setShowActionModal(false)}
                className="btn-secondary"
                disabled={actionLoading}
              >
                Cancel
              </button>
              <button 
                onClick={submitAction}
                className={`btn-primary ${actionType === 'REJECTED' ? 'btn-danger' : ''}`}
                disabled={actionLoading || (actionType === 'RESOLVED' && !adminResponse.trim())}
              >
                {actionLoading ? 'Processing...' : `${actionType === 'IN_PROGRESS' ? 'Start Progress' : actionType === 'RESOLVED' ? 'Resolve' : 'Reject'}`}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;