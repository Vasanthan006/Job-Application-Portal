import React, { useState, useMemo, useEffect } from 'react';
import { APPLICATION_STATUSES } from '../../utils/constants';
import api from '../../services/api';
import Loader from '../common/Loader';

/**
 * UserDashboard Component
 * Displays user's job applications, status, and statistics
 * Allows users to track their application progress
 */
const UserDashboard = () => {
  const [applications, setApplications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sortBy, setSortBy] = useState('appliedDate');
  const [filterStatus, setFilterStatus] = useState('');

  // Fetch applications
  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const response = await api.get('/applications/my');
        // Map backend data to frontend format
        const formattedApps = response.data.map(app => ({
          id: app._id,
          jobId: app.jobId._id,
          jobTitle: app.jobId.title,
          company: app.jobId.company,
          status: app.status.charAt(0).toUpperCase() + app.status.slice(1), // Capitalize
          appliedDate: app.appliedDate,
          lastUpdated: app.appliedDate, // TODO: Add updated field in backend
          resume: app.resume
        }));
        setApplications(formattedApps);
      } catch (err) {
        console.error('Error fetching applications:', err);
        setError('Failed to load applications');
      } finally {
        setIsLoading(false);
      }
    };

    fetchApplications();
  }, []);

  // Filter applications based on selected status
  const userApplications = useMemo(() => {
    let apps = applications || [];

    if (filterStatus) {
      apps = apps.filter(app => app.status === filterStatus);
    }

    // Sort applications
    return apps.sort((a, b) => {
      if (sortBy === 'appliedDate') {
        return new Date(b.appliedDate) - new Date(a.appliedDate);
      }
      return 0;
    });
  }, [applications, sortBy, filterStatus]);

  // Calculate statistics
  const stats = {
    total: applications.length,
    accepted: applications.filter(a => a.status === 'Accepted').length,
    rejected: applications.filter(a => a.status === 'Rejected').length,
    pending: applications.filter(a => ['Under Review', 'Interview Scheduled', 'Applied'].includes(a.status)).length
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Accepted':
        return 'bg-green-100 text-green-700 border border-green-200';
      case 'Rejected':
        return 'bg-red-50 text-red-700 border border-red-200';
      case 'Under Review':
      case 'under_review':
        return 'bg-yellow-50 text-yellow-700 border border-yellow-200';
      case 'Interview Scheduled':
      case 'interview':
        return 'bg-blue-50 text-blue-700 border border-blue-200';
      case 'Applied':
      case 'applied':
        return 'bg-slate-100 text-slate-700 border border-slate-200';
      default:
        return 'bg-slate-100 text-slate-700 border border-slate-200';
    }
  };

  if (isLoading) {
    return <Loader message="Loading applications..." />;
  }

  if (error) {
    return (
      <div className="text-center py-12 text-red-600">
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in-down">
      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Total Applications */}
        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 transition-all hover:shadow-md">
          <div className="flex items-center justify-between mb-3">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
            </div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total</span>
          </div>
          <p className="text-3xl font-bold text-slate-800">{stats.total}</p>
          <p className="text-sm text-slate-500">Applications</p>
        </div>

        {/* Pending Applications */}
        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 transition-all hover:shadow-md">
          <div className="flex items-center justify-between mb-3">
            <div className="p-2 bg-yellow-50 text-yellow-600 rounded-lg">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            </div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Pending</span>
          </div>
          <p className="text-3xl font-bold text-slate-800">{stats.pending}</p>
          <p className="text-sm text-slate-500">In Review</p>
        </div>

        {/* Accepted Applications */}
        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 transition-all hover:shadow-md">
          <div className="flex items-center justify-between mb-3">
            <div className="p-2 bg-green-50 text-green-600 rounded-lg">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            </div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Accepted</span>
          </div>
          <p className="text-3xl font-bold text-slate-800">{stats.accepted}</p>
          <p className="text-sm text-slate-500">Offers</p>
        </div>

        {/* Rejected Applications */}
        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 transition-all hover:shadow-md">
          <div className="flex items-center justify-between mb-3">
            <div className="p-2 bg-red-50 text-red-600 rounded-lg">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Rejected</span>
          </div>
          <p className="text-3xl font-bold text-slate-800">{stats.rejected}</p>
          <p className="text-sm text-slate-500">Applications</p>
        </div>
      </div>

      {/* Applications Table */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h3 className="text-lg font-bold text-slate-800">Your Applications</h3>
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Status Filter */}
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="">All Status</option>
              <option value="Accepted">Accepted</option>
              <option value="Rejected">Rejected</option>
              <option value="Under Review">Under Review</option>
              <option value="Interview Scheduled">Interview Scheduled</option>
            </select>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="appliedDate">Latest First</option>
              <option value="lastUpdated">Recently Updated</option>
            </select>
          </div>
        </div>

        {/* Table */}
        {userApplications.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4">Job Title</th>
                  <th className="px-6 py-4">Company</th>
                  <th className="px-6 py-4">Applied Date</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Last Updated</th>
                  <th className="px-6 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {userApplications.map(app => (
                  <tr key={app.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4 font-semibold text-slate-800">{app.jobTitle}</td>
                    <td className="px-6 py-4 text-slate-600">{app.company}</td>
                    <td className="px-6 py-4 text-slate-500">
                      {new Date(app.appliedDate).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(app.status)}`}>
                        {app.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-500">
                      {new Date(app.lastUpdated).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-primary-600 hover:text-primary-800 font-medium text-sm hover:underline">
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">📝</div>
            <h3 className="text-lg font-medium text-slate-900">No applications yet</h3>
            <p className="text-slate-500 mt-1">Start applying to jobs to track them here!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserDashboard;
