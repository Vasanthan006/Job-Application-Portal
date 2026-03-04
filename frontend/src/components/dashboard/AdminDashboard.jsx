import React, { useState } from 'react';
import { MOCK_USERS } from '../../utils/constants';
import { jobsData } from '../../data/jobsData';
import { applicationsData } from '../../data/applicationsData';

/**
 * AdminDashboard Component
 * Administrative interface to manage users, jobs, and applications
 * Shows system statistics and data management options
 */
const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  // System Statistics
  const stats = {
    totalUsers: MOCK_USERS.length,
    totalJobs: jobsData.length,
    totalApplications: applicationsData.length,
    activeUsers: Math.floor(MOCK_USERS.length * 0.7),
    openJobs: jobsData.filter(j => j.status === 'Open').length
  };

  // Get user's role distribution
  const roleStats = {
    users: MOCK_USERS.filter(u => u.role === 'user').length,
    recruiters: MOCK_USERS.filter(u => u.role === 'recruiter').length,
    admins: MOCK_USERS.filter(u => u.role === 'admin').length
  };

  return (
    <div className="space-y-6 animate-fade-in-down">
      {/* Tabs */}
      <div className="flex border-b border-slate-200">
        {['overview', 'users', 'jobs', 'applications'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-3 font-medium text-sm transition-all border-b-2 ${activeTab === tab
                ? 'border-primary-600 text-primary-600'
                : 'border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300'
              }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
              <p className="text-slate-500 text-xs font-medium uppercase tracking-wider">Total Users</p>
              <p className="text-2xl font-bold text-slate-800 mt-1">{stats.totalUsers}</p>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
              <p className="text-slate-500 text-xs font-medium uppercase tracking-wider">Active Users</p>
              <p className="text-2xl font-bold text-green-600 mt-1">{stats.activeUsers}</p>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
              <p className="text-slate-500 text-xs font-medium uppercase tracking-wider">Total Jobs</p>
              <p className="text-2xl font-bold text-primary-600 mt-1">{stats.totalJobs}</p>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
              <p className="text-slate-500 text-xs font-medium uppercase tracking-wider">Open Jobs</p>
              <p className="text-2xl font-bold text-yellow-600 mt-1">{stats.openJobs}</p>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
              <p className="text-slate-500 text-xs font-medium uppercase tracking-wider">Applications</p>
              <p className="text-2xl font-bold text-indigo-600 mt-1">{stats.totalApplications}</p>
            </div>
          </div>

          {/* Role Distribution */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
              <h4 className="font-bold text-slate-800 mb-4">User Breakdown</h4>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-600">Users</span>
                    <span className="font-bold text-slate-900">{roleStats.users}</span>
                  </div>
                  <div className="bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-primary-500 h-2 rounded-full"
                      style={{ width: `${(roleStats.users / stats.totalUsers) * 100}%` }}
                    ></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-600">Recruiters</span>
                    <span className="font-bold text-slate-900">{roleStats.recruiters}</span>
                  </div>
                  <div className="bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-green-500 h-2 rounded-full"
                      style={{ width: `${(roleStats.recruiters / stats.totalUsers) * 100}%` }}
                    ></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-600">Admins</span>
                    <span className="font-bold text-slate-900">{roleStats.admins}</span>
                  </div>
                  <div className="bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-red-500 h-2 rounded-full"
                      style={{ width: `${(roleStats.admins / stats.totalUsers) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
              <h4 className="font-bold text-slate-800 mb-4">Quick Actions</h4>
              <div className="space-y-3">
                <button className="btn-primary w-full text-sm py-2">
                  Create New Job
                </button>
                <button className="btn-secondary w-full text-sm py-2 bg-slate-50">
                  View All Users
                </button>
                <button className="btn-secondary w-full text-sm py-2 bg-slate-50">
                  Generate Reports
                </button>
              </div>
            </div>

            {/* System Health */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
              <h4 className="font-bold text-slate-800 mb-4">System Status</h4>
              <div className="space-y-3 text-sm">
                <div className="flex items-center">
                  <span className="w-2.5 h-2.5 bg-green-500 rounded-full mr-3 shadow-sm shadow-green-500/50"></span>
                  <span className="text-slate-700">System Online</span>
                </div>
                <div className="flex items-center">
                  <span className="w-2.5 h-2.5 bg-green-500 rounded-full mr-3 shadow-sm shadow-green-500/50"></span>
                  <span className="text-slate-700">Database Connected</span>
                </div>
                <div className="flex items-center">
                  <span className="w-2.5 h-2.5 bg-green-500 rounded-full mr-3 shadow-sm shadow-green-500/50"></span>
                  <span className="text-slate-700">API Responsive</span>
                </div>
                <div className="flex items-center">
                  <span className="w-2.5 h-2.5 bg-yellow-500 rounded-full mr-3 shadow-sm shadow-yellow-500/50"></span>
                  <span className="text-slate-700">Performance: Good</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Users Tab */}
      {activeTab === 'users' && (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-4 border-b border-slate-100">
            <h4 className="font-bold text-slate-800">User Management</h4>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4">Name</th>
                  <th className="px-6 py-4">Email</th>
                  <th className="px-6 py-4">Role</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {MOCK_USERS.map(user => (
                  <tr key={user.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4 font-semibold text-slate-800">{user.name}</td>
                    <td className="px-6 py-4 text-slate-600">{user.email}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${user.role === 'admin' ? 'bg-red-50 text-red-700 border border-red-100' :
                          user.role === 'recruiter' ? 'bg-green-50 text-green-700 border border-green-100' :
                            'bg-blue-50 text-blue-700 border border-blue-100'
                        }`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-50 text-green-700 border border-green-100">
                        Active
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right space-x-3">
                      <button className="text-primary-600 hover:text-primary-800 font-medium text-sm">Edit</button>
                      <button className="text-red-600 hover:text-red-800 font-medium text-sm">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Jobs Tab */}
      {activeTab === 'jobs' && (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-4 border-b border-slate-100">
            <h4 className="font-bold text-slate-800">Job Listings</h4>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4">Job Title</th>
                  <th className="px-6 py-4">Company</th>
                  <th className="px-6 py-4">Applications</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {jobsData.map(job => (
                  <tr key={job.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4 font-semibold text-slate-800">{job.title}</td>
                    <td className="px-6 py-4 text-slate-600">{job.company}</td>
                    <td className="px-6 py-4 text-slate-600">{job.applications}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${job.status === 'Open' ? 'bg-green-50 text-green-700 border border-green-100' : 'bg-slate-100 text-slate-700 border border-slate-200'
                        }`}>
                        {job.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right space-x-3">
                      <button className="text-primary-600 hover:text-primary-800 font-medium text-sm">Edit</button>
                      <button className="text-red-600 hover:text-red-800 font-medium text-sm">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Applications Tab */}
      {activeTab === 'applications' && (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-4 border-b border-slate-100">
            <h4 className="font-bold text-slate-800">Application Management</h4>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4">Applicant</th>
                  <th className="px-6 py-4">Job Title</th>
                  <th className="px-6 py-4">Company</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {applicationsData.map(app => (
                  <tr key={app.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4 font-semibold text-slate-800">{app.userId}</td>
                    <td className="px-6 py-4 text-slate-600">{app.jobTitle}</td>
                    <td className="px-6 py-4 text-slate-600">{app.company}</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-50 text-yellow-700 border border-yellow-100">
                        {app.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-primary-600 hover:text-primary-800 font-medium text-sm">Review</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
