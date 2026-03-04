import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import Loader from '../components/common/Loader';

const PostJob = () => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const [formData, setFormData] = useState({
        title: '',
        company: user?.name || '',
        location: user?.location || '',
        salary: '',
        type: 'Full-time',
        description: '',
        requirements: '',
        benefits: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);

        // Basic validation
        if (!formData.title || !formData.company || !formData.location || !formData.description || !formData.requirements) {
            setError('Please fill in all required fields');
            setIsLoading(false);
            return;
        }

        try {
            // Split requirements and benefits by new line or comma
            const requirementsArray = formData.requirements.split('\n').filter(item => item.trim() !== '');
            const benefitsArray = formData.benefits.split('\n').filter(item => item.trim() !== '');

            await api.post('/jobs', {
                ...formData,
                requirements: requirementsArray,
                benefits: benefitsArray
            });

            navigate('/');
        } catch (err) {
            console.error('Error posting job:', err);
            setError(err.response?.data?.message || 'Failed to post job');
        } finally {
            setIsLoading(false);
        }
    };

    if (!user || user.role !== 'employer') {
        return (
            <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center">
                <h2 className="text-2xl font-bold text-red-600 mb-4">Access Denied</h2>
                <p className="text-slate-600">You must be an employer to post jobs.</p>
                <button
                    onClick={() => navigate('/')}
                    className="mt-4 btn-primary"
                >
                    Go Back Home
                </button>
            </div>
        );
    }

    if (isLoading) {
        return <Loader message="Posting job..." />;
    }

    return (
        <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                <div className="bg-white shadow-xl shadow-slate-200/50 rounded-2xl overflow-hidden border border-slate-100">
                    <div className="px-6 py-8 sm:p-10">
                        <h2 className="text-3xl font-bold text-slate-900 mb-6 text-center">Post a New Job</h2>

                        {error && (
                            <div className="bg-red-50 text-red-600 p-4 rounded-lg mb-6 border border-red-200">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Job Title *</label>
                                    <input
                                        type="text"
                                        name="title"
                                        value={formData.title}
                                        onChange={handleChange}
                                        className="input-field"
                                        placeholder="e.g. Senior React Developer"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Company Name *</label>
                                    <input
                                        type="text"
                                        name="company"
                                        value={formData.company}
                                        onChange={handleChange}
                                        className="input-field"
                                        placeholder="Company Name"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Location *</label>
                                    <input
                                        type="text"
                                        name="location"
                                        value={formData.location}
                                        onChange={handleChange}
                                        className="input-field"
                                        placeholder="e.g. Remote, San Francisco, CA"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Job Type</label>
                                    <select
                                        name="type"
                                        value={formData.type}
                                        onChange={handleChange}
                                        className="input-field"
                                    >
                                        <option value="Full-time">Full-time</option>
                                        <option value="Part-time">Part-time</option>
                                        <option value="Contract">Contract</option>
                                        <option value="Freelance">Freelance</option>
                                        <option value="Internship">Internship</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Salary Range</label>
                                    <input
                                        type="text"
                                        name="salary"
                                        value={formData.salary}
                                        onChange={handleChange}
                                        className="input-field"
                                        placeholder="e.g. $100k - $120k or Competitive"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Job Description *</label>
                                <textarea
                                    name="description"
                                    rows={4}
                                    value={formData.description}
                                    onChange={handleChange}
                                    className="input-field"
                                    placeholder="Describe the role and responsibilities..."
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Requirements * (One per line)</label>
                                <textarea
                                    name="requirements"
                                    rows={4}
                                    value={formData.requirements}
                                    onChange={handleChange}
                                    className="input-field"
                                    placeholder="- 5+ years of experience&#10;- Knowledge of React&#10;- Team player"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Benefits (One per line)</label>
                                <textarea
                                    name="benefits"
                                    rows={3}
                                    value={formData.benefits}
                                    onChange={handleChange}
                                    className="input-field"
                                    placeholder="- Health Insurance&#10;- Remote work options"
                                />
                            </div>

                            <div className="pt-4">
                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="btn-primary w-full py-3 text-lg shadow-lg shadow-primary-600/20"
                                >
                                    {isLoading ? 'Publishing...' : 'Post Job'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PostJob;
