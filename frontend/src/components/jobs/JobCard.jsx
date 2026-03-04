import React from 'react';

/**
 * JobCard Component
 * Displays individual job listing in a card format
 * Shows job title, company, location, salary, and quick actions
 */
const JobCard = ({ job, onViewDetails, onApply }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 transition-all hover:shadow-md hover:-translate-y-1 animate-fade-in-down">
      {/* Header */}
      <div className="mb-4">
        <h3 className="text-xl font-bold text-slate-900 mb-1">{job.title}</h3>
        <p className="text-primary-600 font-semibold">{job.company}</p>
      </div>

      {/* Job Details */}
      <div className="space-y-2 mb-4 text-sm text-slate-600">
        <div className="flex items-center gap-2">
          <span className="w-5 flex justify-center text-slate-400">📍</span>
          <span className="font-medium text-slate-700">{job.location}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-5 flex justify-center text-slate-400">💰</span>
          <span className="font-medium text-slate-700">{job.salary}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-5 flex justify-center text-slate-400">⏱️</span>
          <span className="font-medium text-slate-700">{job.type}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-5 flex justify-center text-slate-400">📅</span>
          <span className="text-slate-500">Posted: {new Date(job.postedDate).toLocaleDateString()}</span>
        </div>
      </div>

      {/* Description Preview */}
      <p className="text-slate-600 text-sm mb-5 line-clamp-2 leading-relaxed">
        {job.description}
      </p>

      {/* Status Badge */}
      <div className="mb-5">
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${job.status === 'Open'
            ? 'bg-green-50 text-green-700 border border-green-200'
            : 'bg-slate-100 text-slate-700 border border-slate-200'
          }`}>
          {job.status}
        </span>
      </div>

      {/* Applications Count */}
      <div className="text-xs text-slate-400 mb-4 font-medium">
        {job.applications} applications received
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 mt-auto">
        <button
          onClick={() => onViewDetails(job.id)}
          className="btn-secondary flex-1 text-sm py-2 bg-slate-50 border-slate-200"
        >
          Details
        </button>
        <button
          onClick={() => onApply(job.id)}
          className="btn-primary flex-1 text-sm py-2 shadow-sm"
        >
          Apply Now
        </button>
      </div>
    </div>
  );
};

export default JobCard;
