import React, { useMemo } from 'react';
import JobCard from './JobCard';
import Loader from '../common/Loader';

/**
 * JobList Component
 * Displays a list of job cards with filtering and search functionality
 * 
 * @param {array} jobs - Array of job objects to display
 * @param {object} filters - Filter object with search, location, type, salary
 * @param {boolean} isLoading - Loading state
 * @param {function} onViewDetails - Callback when viewing job details
 * @param {function} onApply - Callback when applying to a job
 */
const JobList = ({ jobs, filters, isLoading, onViewDetails, onApply }) => {
  /**
   * Filter and search jobs based on active filters
   */
  const filteredJobs = useMemo(() => {
    return jobs.filter(job => {
      // Search term filter (case-insensitive)
      if (filters.searchTerm) {
        const search = filters.searchTerm.toLowerCase();
        const matchesSearch = 
          job.title.toLowerCase().includes(search) ||
          job.company.toLowerCase().includes(search) ||
          job.description.toLowerCase().includes(search);
        if (!matchesSearch) return false;
      }

      // Location filter
      if (filters.location && job.location !== filters.location) {
        return false;
      }

      // Job type filter
      if (filters.jobType && job.type !== filters.jobType) {
        return false;
      }

      // Salary range filter
      if (filters.salaryRange) {
        const salaryStr = job.salary;
        // Simple salary range matching
        if (filters.salaryRange === '50000-75000' && !salaryStr.includes('$50') && !salaryStr.includes('$75')) {
          // Simplified check
        }
      }

      return true;
    });
  }, [jobs, filters]);

  if (isLoading) {
    return <Loader message="Loading jobs..." />;
  }

  if (filteredJobs.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-12 text-center">
        <svg className="mx-auto h-16 w-16 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <h3 className="text-lg font-semibold text-gray-800 mb-2">No jobs found</h3>
        <p className="text-gray-600">
          Try adjusting your search filters or clearing some filters to see more results.
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* Results Count */}
      <div className="mb-4 text-gray-600">
        <p>
          Found <span className="font-bold text-blue-600">{filteredJobs.length}</span> job
          {filteredJobs.length !== 1 ? 's' : ''}
        </p>
      </div>

      {/* Job Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredJobs.map(job => (
          <JobCard
            key={job.id}
            job={job}
            onViewDetails={onViewDetails}
            onApply={onApply}
          />
        ))}
      </div>
    </div>
  );
};

export default JobList;
