import React from 'react';
import { useAuth } from '../context/AuthContext';
import { USER_ROLES } from '../utils/constants';
import UserDashboard from '../components/dashboard/UserDashboard';
import AdminDashboard from '../components/dashboard/AdminDashboard';
import RecruiterDashboard from '../components/dashboard/RecruiterDashboard';
import Loader from '../components/common/Loader';

/**
 * Dashboard Page
 * Role-based dashboard that displays different content based on user role:
 * - USER: Shows job applications and status
 * - RECRUITER: Shows posted jobs and applicants (UI only)
 * - ADMIN: Shows system overview and management tools
 */
const Dashboard = () => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <Loader message="Loading dashboard..." />;
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-blue-50 opacity-60 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-primary-50 opacity-60 blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="mb-8 bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col md:flex-row md:items-center md:justify-between animate-fade-in-down">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">
              {user?.role === USER_ROLES.USER && 'My Dashboard'}
              {user?.role === USER_ROLES.RECRUITER && 'Recruiter Dashboard'}
              {user?.role === USER_ROLES.ADMIN && 'Admin Dashboard'}
            </h1>
            <p className="text-slate-600 mt-1">
              Welcome back, <span className="font-bold text-primary-600">{user?.name}</span>!
            </p>
          </div>
          <div className="mt-4 md:mt-0">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary-50 text-primary-700 border border-primary-100 uppercase tracking-wide">
              {user?.role} Account
            </span>
          </div>
        </div>

        {/* User Dashboard */}
        {user?.role === USER_ROLES.USER && <UserDashboard />}

        {/* Recruiter Dashboard */}
        {user?.role === USER_ROLES.RECRUITER && <RecruiterDashboard />}

        {/* Admin Dashboard */}
        {user?.role === USER_ROLES.ADMIN && <AdminDashboard />}
      </div>
    </div>
  );
};

export default Dashboard;
