import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import Loader from '../components/common/Loader';

const JobApplications = () => {
    const { jobId } = useParams();
    const navigate = useNavigate();
    const [applications, setApplications] = useState([]);
    const [job, setJob] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                // Fetch Job Details
                const jobResponse = await api.get(`/jobs/${jobId}`);
                setJob(jobResponse.data);

                // Fetch Applications
                const appResponse = await api.get(`/applications/job/${jobId}`);
                setApplications(appResponse.data);
            } catch (err) {
                console.error('Error fetching data:', err);
                setError('Failed to load applications. You might not be authorized.');
            } finally {
                setIsLoading(false);
            }
        };

        fetchData();
    }, [jobId]);

    const handleStatusUpdate = async (applicationId, newStatus) => {
        try {
            await api.put(`/applications/${applicationId}/status`, { status: newStatus });

            // Update local state to reflect change immediately
            setApplications(prevApps =>
                prevApps.map(app =>
                    app._id === applicationId ? { ...app, status: newStatus } : app
                )
            );
        } catch (err) {
            console.error('Error updating status:', err);
            alert('Failed to update status');
        }
    };

    const getStatusBadgeColor = (status) => {
        switch (status) {
            case 'accepted': return 'bg-green-100 text-green-800';
            case 'rejected': return 'bg-red-100 text-red-800';
            case 'interview': return 'bg-blue-100 text-blue-800';
            default: return 'bg-slate-100 text-slate-800';
        }
    };

    if (isLoading) {
        return <Loader message="Loading applications..." />;
    }

    if (error) {
        return (
            <div className="min-h-screen bg-slate-50 py-12 px-4">
                <div className="max-w-7xl mx-auto">
                    <div className="bg-red-50 p-6 rounded-xl border border-red-200 text-center">
                        <h2 className="text-xl font-bold text-red-700 mb-2">Error Loading Data</h2>
                        <p className="text-red-600 mb-4">{error}</p>
                        <button
                            onClick={() => navigate('/dashboard')}
                            className="btn-primary"
                        >
                            Back to Dashboard
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between">
                    <div>
                        <button
                            onClick={() => navigate('/dashboard')}
                            className="text-slate-500 hover:text-slate-800 font-medium flex items-center gap-2 mb-4"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
                            Back to Dashboard
                        </button>
                        <h1 className="text-2xl font-bold text-slate-900">
                            Applications for <span className="text-primary-600">{job?.title}</span>
                        </h1>
                        <p className="text-slate-600 mt-1">
                            Total Applicants: <span className="font-bold">{applications.length}</span>
                        </p>
                    </div>
                </div>

                {/* Applications List */}
                <div className="grid grid-cols-1 gap-6">
                    {applications.length === 0 ? (
                        <div className="bg-white p-12 rounded-xl shadow-sm border border-slate-100 text-center">
                            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 mb-2">No Applications Yet</h3>
                            <p className="text-slate-500">Wait for candidates to apply for this position.</p>
                        </div>
                    ) : (
                        applications.map((app) => (
                            <div key={app._id} className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-md transition-shadow">
                                <div className="p-6">
                                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-3 mb-2">
                                                <h3 className="text-xl font-bold text-slate-900">{app.fullName}</h3>
                                                <span className={`px-2 py-1 text-xs font-semibold rounded-full uppercase tracking-wide ${getStatusBadgeColor(app.status)}`}>
                                                    {app.status}
                                                </span>
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-2 gap-x-8 text-sm text-slate-600 mb-4">
                                                <div className="flex items-center gap-2">
                                                    <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                                                    {app.email}
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                                                    {app.phone}
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                                                    Experience: {app.yearsOfExperience || 'N/A'}
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                                                    Applied: {new Date(app.appliedDate).toLocaleDateString()}
                                                </div>
                                            </div>

                                            <div className="bg-slate-50 p-4 rounded-lg mb-4">
                                                <h4 className="text-sm font-bold text-slate-700 mb-2">Cover Letter</h4>
                                                <p className="text-sm text-slate-600 italic">"{app.coverLetter}"</p>
                                            </div>
                                        </div>

                                        <div className="flex flex-col gap-2 min-w-[140px]">
                                            <a
                                                href="#"
                                                className="btn-secondary text-sm text-center flex items-center justify-center gap-2"
                                                onClick={(e) => { e.preventDefault(); alert('Resume download not implemented yet'); }}
                                            >
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                                                Download Resume
                                            </a>
                                            <div className="border-t border-slate-100 my-2"></div>
                                            <p className="text-xs text-center text-slate-400 mb-1">Update Status</p>

                                            {app.status !== 'rejected' && (
                                                <button
                                                    onClick={() => handleStatusUpdate(app._id, 'interview')}
                                                    className="text-xs font-medium text-blue-600 hover:text-blue-800 py-1 bg-blue-50 rounded hover:bg-blue-100 transition-colors mb-2 w-full"
                                                >
                                                    Shortlist
                                                </button>
                                            )}

                                            {app.status !== 'accepted' && app.status !== 'rejected' && (
                                                <button
                                                    onClick={() => handleStatusUpdate(app._id, 'rejected')}
                                                    className="text-xs font-medium text-red-600 hover:text-red-800 py-1 bg-red-50 rounded hover:bg-red-100 transition-colors w-full"
                                                >
                                                    Reject
                                                </button>
                                            )}

                                            {app.status === 'interview' && (
                                                <button
                                                    onClick={() => handleStatusUpdate(app._id, 'accepted')}
                                                    className="text-xs font-medium text-green-600 hover:text-green-800 py-1 bg-green-50 rounded hover:bg-green-100 transition-colors w-full mt-1"
                                                >
                                                    Hire
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default JobApplications;
