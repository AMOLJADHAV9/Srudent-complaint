// API Response Types
export interface User {
  id: string;  // Changed from number to string for MongoDB
  username: string;
  email: string;
  role: 'STUDENT' | 'ADMIN';
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface SignupRequest {
  username: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  tokenType: string;
  user: User;
}

export interface Complaint {
  id: string;  // Changed from number to string for MongoDB
  title: string;
  description: string;
  status: 'PENDING' | 'IN_PROGRESS' | 'RESOLVED' | 'REJECTED';
  submissionDate: string;
  resolutionDate?: string;
  adminResponse?: string;
  // Support both nested and flattened student data for compatibility
  student?: User;  // For raw Complaint entities from /complaints/my
  studentId?: string;  // For ComplaintResponseDTO from /admin/complaints
  studentUsername?: string;
  studentEmail?: string;
}

export interface ComplaintRequest {
  title: string;
  description: string;
}

export interface ApiError {
  message: string;
  status?: number;
}

export interface AdminStats {
  total: number;
  pending: number;
  inProgress: number;
  resolved: number;
  rejected: number;
}

export interface UpdateComplaintRequest {
  status: 'PENDING' | 'IN_PROGRESS' | 'RESOLVED' | 'REJECTED';
  adminResponse?: string;
}