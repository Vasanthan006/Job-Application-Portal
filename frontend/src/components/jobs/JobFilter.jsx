import React from 'react';

/**
 * JobFilter Component
 * Provides filtering options for job listings
 * Supports filtering by: search term, location, job type, salary range
 */
const JobFilter = ({ filters, onFilterChange }) => {
  const handleSearchChange = (e) => {
    onFilterChange({
      ...filters,
      searchTerm: e.target.value
    });
  };

  const handleLocationChange = (e) => {
    onFilterChange({
      ...filters,
      location: e.target.value
    });
  };

  const handleJobTypeChange = (e) => {
    onFilterChange({
      ...filters,
      jobType: e.target.value
    });
  };

  const handleSalaryChange = (e) => {
    onFilterChange({
      ...filters,
      salaryRange: e.target.value
    });
  };

  const handleReset = () => {
    onFilterChange({
      searchTerm: '',
      location: '',
      jobType: '',
      salaryRange: ''
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 sticky top-24">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-bold text-slate-900 text-lg">Filter Jobs</h3>
        {(filters.searchTerm || filters.location || filters.jobType || filters.salaryRange) && (
          <button
            onClick={handleReset}
            className="text-xs text-primary-600 hover:text-primary-800 font-medium hover:underline"
          >
            Clear All
          </button>
        )}
      </div>

      <div className="space-y-5">
        {/* Search Field */}
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">
            Search
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            </span>
            <input
              type="text"
              placeholder="Title or keyword..."
              value={filters.searchTerm}
              onChange={handleSearchChange}
              className="input-field pl-9"
            />
          </div>
        </div>

        {/* Location Filter */}
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">
            Location
          </label>
          <select
            value={filters.location}
            onChange={handleLocationChange}
            className="input-field cursor-pointer"
          >
            <option value="">All Locations</option>
            <option value="San Francisco, CA">San Francisco, CA</option>
            <option value="New York, NY">New York, NY</option>
            <option value="Austin, TX">Austin, TX</option>
            <option value="Boston, MA">Boston, MA</option>
            <option value="Seattle, WA">Seattle, WA</option>
            <option value="Remote">Remote</option>
          </select>
        </div>

        {/* Job Type Filter */}
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">
            Job Type
          </label>
          <div className="space-y-2">
            {['Full-time', 'Part-time', 'Contract', 'Internship'].map((type) => (
              <label key={type} className="flex items-center cursor-pointer group">
                <div className={`w-4 h-4 rounded border flex items-center justify-center mr-2 transition-colors ${filters.jobType === type
                    ? 'bg-primary-600 border-primary-600'
                    : 'border-slate-300 group-hover:border-primary-400'
                  }`}>
                  {filters.jobType === type && (
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                  )}
                </div>
                <input
                  type="radio"
                  name="jobType"
                  value={type}
                  checked={filters.jobType === type}
                  onChange={handleJobTypeChange}
                  className="hidden"
                />
                <span className={`text-sm ${filters.jobType === type ? 'text-slate-900 font-medium' : 'text-slate-600'}`}>
                  {type}
                </span>
              </label>
            ))}
            <label className="flex items-center cursor-pointer group">
              <div className={`w-4 h-4 rounded border flex items-center justify-center mr-2 transition-colors ${filters.jobType === ''
                  ? 'bg-primary-600 border-primary-600'
                  : 'border-slate-300 group-hover:border-primary-400'
                }`}>
                {filters.jobType === '' && (
                  <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                )}
              </div>
              <input
                type="radio"
                name="jobType"
                value=""
                checked={filters.jobType === ''}
                onChange={handleJobTypeChange}
                className="hidden"
              />
              <span className={`text-sm ${filters.jobType === '' ? 'text-slate-900 font-medium' : 'text-slate-600'}`}>
                All Types
              </span>
            </label>
          </div>
        </div>

        {/* Salary Range Filter */}
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">
            Salary Range
          </label>
          <select
            value={filters.salaryRange}
            onChange={handleSalaryChange}
            className="input-field cursor-pointer"
          >
            <option value="">Any Salary</option>
            <option value="50000-75000">$50K - $75K</option>
            <option value="75000-100000">$75K - $100K</option>
            <option value="100000-150000">$100K - $150K</option>
            <option value="150000+">$150K+</option>
          </select>
        </div>
      </div>

      {/* Active Filters Summary */}
      {(filters.location || filters.jobType || filters.salaryRange) && (
        <div className="mt-6 pt-4 border-t border-slate-100">
          <p className="text-xs font-semibold text-slate-400 uppercase mb-3">Active Filters</p>
          <div className="flex flex-wrap gap-2">
            {filters.location && (
              <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-primary-50 text-primary-700 border border-primary-100">
                {filters.location}
                <button onClick={() => onFilterChange({ ...filters, location: '' })} className="ml-1 hover:text-primary-900">×</button>
              </span>
            )}
            {filters.jobType && (
              <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-primary-50 text-primary-700 border border-primary-100">
                {filters.jobType}
                <button onClick={() => onFilterChange({ ...filters, jobType: '' })} className="ml-1 hover:text-primary-900">×</button>
              </span>
            )}
            {filters.salaryRange && (
              <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-primary-50 text-primary-700 border border-primary-100">
                {filters.salaryRange}
                <button onClick={() => onFilterChange({ ...filters, salaryRange: '' })} className="ml-1 hover:text-primary-900">×</button>
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default JobFilter;
