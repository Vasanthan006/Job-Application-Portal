// Application Constants

// User Roles
export const USER_ROLES = {
  USER: 'candidate',
  RECRUITER: 'employer',
  ADMIN: 'admin'
};

// Application Status
export const APPLICATION_STATUSES = {
  APPLIED: 'Applied',
  UNDER_REVIEW: 'Under Review',
  INTERVIEW_SCHEDULED: 'Interview Scheduled',
  ACCEPTED: 'Accepted',
  REJECTED: 'Rejected'
};

// localStorage Keys
export const STORAGE_KEYS = {
  USER: 'jobPortal_user',
  AUTH_TOKEN: 'jobPortal_token',
  APPLICATIONS: 'jobPortal_applications',
  BOOKMARKS: 'jobPortal_bookmarks'
};

// Mock Users for Login
export const MOCK_USERS = [
  {
    id: 'user1',
    username: 'john.doe',
    email: 'john.doe@example.com',
    password: 'password123',
    name: 'John Doe',
    role: USER_ROLES.USER,
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    bio: 'Full Stack Developer with 5+ years of experience',
    resume: 'resume_john_doe.pdf'
  },
  {
    id: 'recruiter1',
    username: 'jane.smith',
    email: 'jane.smith@techcorp.com',
    password: 'password123',
    name: 'Jane Smith',
    role: USER_ROLES.RECRUITER,
    company: 'TechCorp Solutions',
    department: 'Human Resources',
    phone: '+1 (555) 987-6543'
  },
  {
    id: 'admin1',
    username: 'admin',
    email: 'admin@jobportal.com',
    password: 'admin123',
    name: 'Administrator',
    role: USER_ROLES.ADMIN,
    phone: '+1 (555) 555-5555'
  }
];

// API Endpoints (simulated)
export const API_ENDPOINTS = {
  AUTH_LOGIN: '/auth/login',
  AUTH_REGISTER: '/auth/register',
  AUTH_LOGOUT: '/auth/logout',
  JOBS: '/jobs',
  JOBS_DETAILS: '/jobs/:id',
  APPLICATIONS: '/applications',
  APPLICATIONS_SUBMIT: '/applications/submit',
  USERS: '/users',
  USERS_PROFILE: '/users/profile'
};

// Validation Rules
export const VALIDATION = {
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PASSWORD_MIN_LENGTH: 6,
  PHONE_REGEX: /^[\d\s\-\+\(\)]+$/,
  FILE_TYPES: ['pdf', 'doc', 'docx']
};

export default {
  USER_ROLES,
  APPLICATION_STATUSES,
  STORAGE_KEYS,
  MOCK_USERS,
  API_ENDPOINTS,
  VALIDATION
};
