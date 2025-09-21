import React from 'react';
import { Complaint } from '../../types';
import './ComplaintCard.css';

interface ComplaintCardProps {
  complaint: Complaint;
}

const ComplaintCard: React.FC<ComplaintCardProps> = ({ complaint }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusBadgeClass = (status: string) => {
    // Convert status to lowercase and replace underscores with hyphens for CSS class names
    const statusClass = status.toLowerCase().replace('_', '-');
    return `status-badge status-${statusClass}`;
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'PENDING':
        return '⏳';
      case 'IN_PROGRESS':
        return '🔄';
      case 'RESOLVED':
        return '✅';
      case 'REJECTED':
        return '❌';
      default:
        return '📝';
    }
  };

  const truncateDescription = (text: string, maxLength: number = 150) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  return (
    <div className={`complaint-card ${complaint.status === 'RESOLVED' ? 'resolved' : complaint.status === 'REJECTED' ? 'rejected' : ''}`}>
      <div className="complaint-header">
        <h3 className="complaint-title">{complaint.title}</h3>
        <span className={getStatusBadgeClass(complaint.status)}>
          {getStatusIcon(complaint.status)} {complaint.status.replace('_', ' ')}
        </span>
      </div>
      
      <p className="complaint-description">
        {truncateDescription(complaint.description)}
      </p>
      
      <div className="complaint-meta">
        <div className="submission-date">
          <span>📅 Submitted: {formatDate(complaint.submissionDate)}</span>
        </div>
        {complaint.resolutionDate && (
          <div className="resolution-date">
            <span>
              {complaint.status === 'RESOLVED' ? '✅ Resolved: ' : '❌ Rejected: '}
              {formatDate(complaint.resolutionDate)}
            </span>
          </div>
        )}
      </div>
      
      {complaint.adminResponse && (
        <div className={`admin-response ${complaint.status === 'RESOLVED' ? 'resolved' : complaint.status === 'REJECTED' ? 'rejected' : ''}`}>
          <h4>
            {complaint.status === 'RESOLVED' ? '✅ Resolution Details:' : 
             complaint.status === 'REJECTED' ? '❌ Rejection Reason:' : 
             '👨‍💼 Admin Response:'}
          </h4>
          <p>{complaint.adminResponse}</p>
        </div>
      )}
    </div>
  );
};

export default ComplaintCard;