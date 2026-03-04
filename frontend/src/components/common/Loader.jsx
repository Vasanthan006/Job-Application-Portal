import React from 'react';

/**
 * Loader Component
 * Displays a loading spinner with modern styling
 * 
 * @param {object} props - Component props
 * @param {string} props.message - Loading message to display
 */
const Loader = ({ message = 'Loading...' }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 animate-fade-in">
      {/* Spinning Loader Animation */}
      <div className="mb-4 relative">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-slate-100 border-t-primary-600"></div>
      </div>

      {/* Loading Message */}
      <p className="text-slate-500 font-medium text-sm tracking-wide animate-pulse">{message}</p>
    </div>
  );
};

export default Loader;
