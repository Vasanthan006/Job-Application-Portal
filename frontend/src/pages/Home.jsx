import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import JobList from '../components/jobs/JobList';
import JobFilter from '../components/jobs/JobFilter';
import Loader from '../components/common/Loader';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

/**
 * Home Page
 * Main landing page with job listings, search, and filters
 * Displays all available jobs to both authenticated and guest users
 */
const Home = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filters, setFilters] = useState({
    searchTerm: '',
    location: '',
    jobType: '',
    salaryRange: ''
  });

  // Fetch jobs
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await api.get('/jobs');
        // Map _id to id and add placeholder for applications count
        const formattedJobs = response.data.map(job => ({
          ...job,
          id: job._id,
          applications: 0 // TODO: Fetch real application count
        }));
        setJobs(formattedJobs);
      } catch (err) {
        console.error('Error fetching jobs:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchJobs();
  }, []);

  /**
   * Handle view job details
   */
  const handleViewDetails = (jobId) => {
    navigate(`/job/${jobId}`);
  };

  /**
   * Handle apply to job
   */
  const handleApply = (jobId) => {
    if (!user) {
      navigate('/login', { state: { from: `/job/${jobId}` } });
      return;
    }
    navigate(`/apply/${jobId}`);
  };

  /**
   * Handle filter change
   */
  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="relative bg-white pt-20 pb-20 overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-primary-50 opacity-50 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-blue-50 opacity-50 blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-slate-900 tracking-tight leading-tight">
              Find Your <span className="text-primary-600">Dream Job</span> <br />
              <span className="text-slate-800">Without the Hassle</span>
            </h1>
            <p className="text-xl text-slate-600 mb-10 leading-relaxed">
              Explore thousands of job opportunities with all the information you need.
              Your next career move is just a click away.
            </p>

            {/* Quick Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="bg-white p-2 rounded-xl shadow-lg shadow-slate-200/50 border border-slate-100 flex flex-col md:flex-row gap-2">
                <div className="flex-1 relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className="h-5 w-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  <input
                    type="text"
                    placeholder="Search jobs by title or keyword..."
                    className="w-full pl-10 pr-4 py-3 bg-transparent border-none focus:ring-0 text-slate-900 placeholder-slate-400"
                    onChange={(e) => handleFilterChange({ ...filters, searchTerm: e.target.value })}
                  />
                </div>
                <button className="btn-primary py-3 px-8 shadow-md">Search Jobs</button>
              </div>
            </div>

            {/* Popular Tags */}
            <div className="mt-8 flex flex-wrap justify-center gap-2 text-sm text-slate-500">
              <span>Popular:</span>
              <button className="px-3 py-1 bg-slate-100 hover:bg-slate-200 rounded-full transition-colors">Remote</button>
              <button className="px-3 py-1 bg-slate-100 hover:bg-slate-200 rounded-full transition-colors">Developer</button>
              <button className="px-3 py-1 bg-slate-100 hover:bg-slate-200 rounded-full transition-colors">Design</button>
              <button className="px-3 py-1 bg-slate-100 hover:bg-slate-200 rounded-full transition-colors">Manager</button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Featured Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center text-center transform hover:-translate-y-1 transition-transform duration-300">
            <div className="bg-blue-50 p-4 rounded-full mb-4 text-primary-600">
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <p className="text-4xl font-bold text-slate-900 mb-1">{jobs.length}</p>
            <p className="text-slate-500 font-medium">Active Job Listings</p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center text-center transform hover:-translate-y-1 transition-transform duration-300">
            <div className="bg-green-50 p-4 rounded-full mb-4 text-green-600">
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p className="text-4xl font-bold text-slate-900 mb-1">
              {jobs.reduce((sum, job) => sum + (job.applications || 0), 0)}
            </p>
            <p className="text-slate-500 font-medium">Total Applications</p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center text-center transform hover:-translate-y-1 transition-transform duration-300">
            <div className="bg-purple-50 p-4 rounded-full mb-4 text-purple-600">
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <p className="text-4xl font-bold text-slate-900 mb-1">500+</p>
            <p className="text-slate-500 font-medium">Companies Hiring</p>
          </div>
        </div>

        {/* Filters and Job List */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <JobFilter filters={filters} onFilterChange={handleFilterChange} />
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="mb-6 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-slate-900">Latest Opportunities</h2>
              <span className="text-slate-500 text-sm">Showing {jobs.length} jobs</span>
            </div>
            <JobList
              jobs={jobs}
              filters={filters}
              isLoading={isLoading}
              onViewDetails={handleViewDetails}
              onApply={handleApply}
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {!user && (
        <section className="bg-white py-20 border-t border-slate-100">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Ready to Start Your Career?</h2>
            <p className="text-lg text-slate-600 mb-10 max-w-2xl mx-auto">
              Create an account today to discover exclusive job opportunities, track your applications, and get personalized recommendations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => navigate('/register')}
                className="btn-primary text-lg px-8 py-3 shadow-lg shadow-primary-600/20"
              >
                Create Account
              </button>
              <button
                onClick={() => navigate('/login')}
                className="btn-secondary text-lg px-8 py-3"
              >
                Sign In
              </button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};


export default Home;
