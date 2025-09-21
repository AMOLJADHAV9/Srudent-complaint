import axios, { AxiosResponse } from 'axios';
import { LoginRequest, SignupRequest, AuthResponse, Complaint, ComplaintRequest, AdminStats, UpdateComplaintRequest } from '../types';

const API_BASE_URL = 'http://localhost:8085';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor to include auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('jwtToken');
  console.log('API Request:', {
    url: config.url,
    method: config.method,
    hasToken: !!token,
    tokenLength: token?.length
  });
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Add response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('jwtToken');
      localStorage.removeItem('user');
      localStorage.removeItem('username');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: (credentials: LoginRequest): Promise<AxiosResponse<AuthResponse>> =>
    api.post('/api/auth/login', credentials),
  
  signup: (userData: SignupRequest): Promise<AxiosResponse<AuthResponse>> =>
    api.post('/api/auth/signup', userData),
    
  adminSignup: (userData: SignupRequest): Promise<AxiosResponse<AuthResponse>> =>
    api.post('/api/auth/admin/signup', userData),
};

export const complaintAPI = {
  getMyComplaints: (): Promise<AxiosResponse<Complaint[]>> => {
    console.log('Getting my complaints...');
    return api.get('/api/complaints/my');
  },
  
  createComplaint: (complaint: ComplaintRequest): Promise<AxiosResponse<Complaint>> =>
    api.post('/api/complaints', complaint),
  
  createSampleComplaint: (): Promise<AxiosResponse<Complaint>> => {
    console.log('Creating sample complaint via API...');
    return api.post('/api/complaints/test/sample');
  },
  
  getComplaintById: (id: string): Promise<AxiosResponse<Complaint>> =>
    api.get(`/api/complaints/${id}`),
};

export const studentAPI = {
  getMyComplaints: (): Promise<AxiosResponse<Complaint[]>> => {
    return api.get('/api/student/complaints');
  },
  
  getComplaintStats: (): Promise<AxiosResponse<AdminStats>> => {
    return api.get('/api/student/complaints/stats');
  },
  
  getComplaintById: (id: string): Promise<AxiosResponse<Complaint>> => {
    return api.get(`/api/student/complaints/${id}`);
  },
  
  createComplaint: (complaint: ComplaintRequest): Promise<AxiosResponse<Complaint>> => {
    return api.post('/api/student/complaints', complaint);
  }
};

export const adminAPI = {
  getAllComplaints: (): Promise<AxiosResponse<Complaint[]>> =>
    api.get('/api/admin/complaints'),
    
  getComplaintStats: (): Promise<AxiosResponse<AdminStats>> =>
    api.get('/api/admin/complaints/stats'),
    
  updateComplaintStatus: (id: string, request: UpdateComplaintRequest): Promise<AxiosResponse<Complaint>> =>
    api.put(`/api/admin/complaints/${id}/status`, request),
    
  getComplaintById: (id: string): Promise<AxiosResponse<Complaint>> =>
    api.get(`/api/admin/complaints/${id}`),
};

export default api;