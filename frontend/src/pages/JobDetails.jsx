import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { jobsData } from '../data/jobsData';
import { applicationsData } from '../data/applicationsData';

/**
 * Job Details Page
 * Displays complete job information including:
 * - Job description
 * - Requirements
 * - Benefits
 * - Application status (if already applied)
 */
const JobDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Find the job
  const job = jobsData.find(j => j.id === parseInt(id));

  // Check if already applied
  const existingApplication = applicationsData.find(app => app.jobId === parseInt(id));

  if (!job) {
    return (
      <div className="min-h-screen bg-slate-50 py-12 flex items-center justify-center">
        <div className="text-center p-8">
          <div className="text-6xl mb-4">🔍</div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Job Not Found</h2>
          <p className="text-slate-600 mb-6">The job you're looking for doesn't exist or has been removed.</p>
          <button
            onClick={() => navigate('/')}
            className="btn-primary"
          >
            Back to Jobs
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-12 animate-fade-in-down">
      {/* Hero Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <button
            onClick={() => navigate('/')}
            className="text-slate-500 hover:text-primary-600 font-medium flex items-center gap-2 mb-6 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
            Back to Job Listings
          </button>

          <div className="flex flex-col md:flex-row md:items-start md:justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${job.status === 'Open'
                    ? 'bg-green-100 text-green-800 border border-green-200'
                    : 'bg-slate-100 text-slate-800 border border-slate-200'
                  }`}>
                  {job.status}
                </span>
                <span className="text-slate-400 text-sm">•</span>
                <span className="text-slate-500 text-sm">Posted {new Date(job.postedDate).toLocaleDateString()}</span>
              </div>

              <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">{job.title}</h1>
              <p className="text-xl text-primary-600 font-medium mb-6">{job.company}</p>

              <div className="flex flex-wrap gap-4 md:gap-8 border-t border-slate-100 pt-6">
                <div className="flex items-center text-slate-700">
                  <div className="p-2 bg-slate-100 rounded-lg mr-3 text-slate-500">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-medium uppercase">Location</p>
                    <p className="font-semibold">{job.location}</p>
                  </div>
                </div>

                <div className="flex items-center text-slate-700">
                  <div className="p-2 bg-slate-100 rounded-lg mr-3 text-slate-500">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-medium uppercase">Salary</p>
                    <p className="font-semibold">{job.salary}</p>
                  </div>
                </div>

                <div className="flex items-center text-slate-700">
                  <div className="p-2 bg-slate-100 rounded-lg mr-3 text-slate-500">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-medium uppercase">Job Type</p>
                    <p className="font-semibold">{job.type}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Application Status Banner */}
        {existingApplication && (
          <div className={`mb-8 p-4 rounded-xl border flex items-center gap-4 ${existingApplication.status === 'Accepted'
              ? 'bg-green-50 border-green-200 text-green-800'
              : existingApplication.status === 'Rejected'
                ? 'bg-red-50 border-red-200 text-red-800'
                : 'bg-blue-50 border-blue-200 text-blue-800'
            }`}>
            <div className={`p-2 rounded-full ${existingApplication.status === 'Accepted' ? 'bg-green-100' :
                existingApplication.status === 'Rejected' ? 'bg-red-100' : 'bg-blue-100'
              }`}>
              {existingApplication.status === 'Accepted' ? '✅' :
                existingApplication.status === 'Rejected' ? '❌' : '⏳'}
            </div>
            <div>
              <p className="font-bold">Application Status: {existingApplication.status}</p>
              <p className="text-sm opacity-90">{existingApplication.notes || 'Your application is currently being reviewed by the hiring team.'}</p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
              <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center">
                <span className="w-1 h-6 bg-primary-600 rounded-full mr-3"></span>
                Job Description
              </h2>
              <p className="text-slate-700 leading-relaxed whitespace-pre-line">{job.description}</p>
            </div>

            {/* Requirements */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
              <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center">
                <span className="w-1 h-6 bg-primary-600 rounded-full mr-3"></span>
                Requirements
              </h2>
              <ul className="space-y-4">
                {job.requirements.map((req, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                    <span className="text-slate-700">{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Benefits */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
              <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center">
                <span className="w-1 h-6 bg-primary-600 rounded-full mr-3"></span>
                Benefits
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {job.benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg border border-slate-100">
                    <svg className="w-5 h-5 text-primary-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"></path></svg>
                    <span className="text-slate-700 font-medium">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Apply Card */}
            <div className="bg-white rounded-xl shadow-lg shadow-slate-200 border border-slate-100 p-6 sticky top-24">
              <h3 className="font-bold text-slate-800 mb-2 text-lg">Interested in this job?</h3>
              <p className="text-slate-500 text-sm mb-6">Review the details and apply when you are ready.</p>

              {existingApplication ? (
                <div className="text-center">
                  <div className="bg-blue-50 text-blue-700 px-4 py-3 rounded-lg mb-4 text-sm font-medium">
                    Application Submitted
                  </div>
                  <button
                    onClick={() => navigate('/dashboard')}
                    className="btn-secondary w-full"
                  >
                    View Application Status
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => navigate(`/apply/${job.id}`)}
                  className="btn-primary w-full py-3.5 text-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all"
                >
                  Apply Now
                </button>
              )}

              <div className="mt-6 pt-6 border-t border-slate-100">
                <h4 className="font-semibold text-slate-800 mb-3 text-sm">Job Stats</h4>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-500">Applications</span>
                    <span className="font-bold text-slate-800 bg-slate-100 px-2 py-0.5 rounded text-xs">{job.applications} Applicants</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-500">Posted</span>
                    <span className="font-semibold text-slate-800">
                      {Math.floor((new Date() - new Date(job.postedDate)) / (1000 * 60 * 60 * 24))} days ago
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-slate-100">
                <h4 className="font-semibold text-slate-800 mb-3 text-sm">Share this job</h4>
                <div className="flex gap-2">
                  <button className="flex-1 py-2 px-3 bg-[#1877F2]/10 text-[#1877F2] rounded-lg text-sm font-semibold hover:bg-[#1877F2]/20 transition">
                    Facebook
                  </button>
                  <button className="flex-1 py-2 px-3 bg-[#1DA1F2]/10 text-[#1DA1F2] rounded-lg text-sm font-semibold hover:bg-[#1DA1F2]/20 transition">
                    Twitter
                  </button>
                  <button className="flex-1 py-2 px-3 bg-[#0A66C2]/10 text-[#0A66C2] rounded-lg text-sm font-semibold hover:bg-[#0A66C2]/20 transition">
                    LinkedIn
                  </button>
                </div>
              </div>
            </div>

            {/* Company Info */}
            <div className="bg-slate-800 rounded-xl shadow-sm p-6 text-white">
              <h3 className="font-bold text-white mb-3 flex items-center">
                <span className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center mr-2 text-sm">🏢</span>
                About Company
              </h3>
              <p className="text-sm text-slate-300 mb-4 leading-relaxed">
                {job.company} is a leading organization in the tech industry, committed to innovation and excellence. We value creativity and dedication.
              </p>
              <button className="text-white hover:text-primary-200 text-sm font-semibold flex items-center transition-colors">
                View Company Profile <span className="ml-1">→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;
