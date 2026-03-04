import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import Loader from '../components/common/Loader';

/**
 * Apply Job Page
 * Job application form with:
 * - Ability to upload resume
 * - Cover letter
 * - Additional information
 * - Phone number confirmation
 */
const ApplyJob = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [resumeFile, setResumeFile] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [job, setJob] = useState(null);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    coverLetter: '',
    yearsOfExperience: '',
    currentCompany: ''
  });

  const [validationErrors, setValidationErrors] = useState({});

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const response = await api.get(`/jobs/${id}`);
        setJob(response.data);
      } catch (err) {
        console.error('Error fetching job:', err);
        setError('Job not found or an error occurred.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchJob();
  }, [id]);

  if (isLoading) {
    return <Loader message="Loading job details..." />;
  }

  if (error || !job) {
    return (
      <div className="min-h-screen bg-slate-50 py-12 flex items-center justify-center">
        <div className="text-center p-8">
          <h2 className="text-2xl font-bold text-slate-800 mb-4">{error || 'Job Not Found'}</h2>
          <button onClick={() => navigate('/')} className="btn-primary">
            Back to Jobs
          </button>
        </div>
      </div>
    );
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (validationErrors[name]) {
      setValidationErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setValidationErrors(prev => ({
          ...prev,
          resume: 'File size must be less than 5MB'
        }));
      } else if (!['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'].includes(file.type)) {
        setValidationErrors(prev => ({
          ...prev,
          resume: 'Only PDF and DOC files are allowed'
        }));
      } else {
        setResumeFile(file);
        setValidationErrors(prev => ({
          ...prev,
          resume: ''
        }));
      }
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
    // if (!resumeFile) newErrors.resume = 'Resume is required'; // Temporarily optional until file upload is fixed
    if (!formData.coverLetter.trim()) newErrors.coverLetter = 'Cover letter is required';
    if (formData.coverLetter.trim().length < 50) newErrors.coverLetter = 'Cover letter must be at least 50 characters';

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validateForm();

    if (Object.keys(newErrors).length > 0) {
      setValidationErrors(newErrors);
      window.scrollTo(0, 0);
      return;
    }

    setIsSubmitting(true);

    try {
      // In a real scenario, we would use FormData to send file:
      // const data = new FormData();
      // data.append('resume', resumeFile);
      // ... append other fields

      // For now, sending JSON as controller expects JSON body 
      // Resume upload logic to be implemented with multer later
      await api.post('/applications', {
        jobId: job._id,
        ...formData,
        resume: resumeFile ? resumeFile.name : 'resume_placeholder.pdf'
      });

      setSubmitted(true);
      window.scrollTo(0, 0);
    } catch (err) {
      console.error('Error submitting application:', err);
      setError(err.response?.data?.message || 'Failed to submit application');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-slate-50 py-12 flex items-center justify-center">
        <div className="max-w-xl w-full px-4">
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center animate-fade-in-down border border-slate-100">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
            </div>
            <h2 className="text-3xl font-bold text-slate-900 mb-2">Application Submitted!</h2>
            <div className="h-1 w-20 bg-green-500 mx-auto rounded-full mb-6"></div>
            <p className="text-slate-600 mb-2 text-lg">
              Thank you for applying to <br />
              <span className="font-bold text-slate-800">{job.title}</span> at <span className="text-primary-600 font-bold">{job.company}</span>
            </p>
            <p className="text-slate-500 mb-8 text-sm">
              We have received your application and will review it shortly. You can track your application status in your dashboard.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => navigate('/dashboard')}
                className="btn-primary"
              >
                View My Applications
              </button>
              <button
                onClick={() => navigate('/')}
                className="btn-secondary"
              >
                Browse More Jobs
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12 animate-fade-in-down">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <button
          onClick={() => navigate(`/job/${job._id}`)}
          className="text-slate-500 hover:text-slate-800 font-medium flex items-center gap-2 mb-6"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
          Back to Job Details
        </button>

        {/* Header */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 mb-6">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 mb-2">Apply for {job.title}</h1>
              <p className="text-slate-600">at <span className="font-semibold text-primary-600">{job.company}</span></p>
            </div>
            <div className="hidden sm:block">
              <div className="w-12 h-12 bg-primary-50 rounded-lg flex items-center justify-center text-xl">
                💼
              </div>
            </div>
          </div>
        </div>

        {/* Application Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-8 space-y-8">
            {/* Personal Information Section */}
            <div>
              <h2 className="text-lg font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100 flex items-center">
                <span className="w-6 h-6 bg-slate-100 rounded-full flex items-center justify-center text-xs text-slate-600 mr-2">1</span>
                Personal Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-slate-700 text-sm font-bold mb-2">Full Name <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    className={`input-field ${validationErrors.fullName ? 'border-red-500 focus:ring-red-200' : ''}`}
                    placeholder="Enter your full name"
                  />
                  {validationErrors.fullName && <p className="text-red-500 text-xs mt-1 font-medium">{validationErrors.fullName}</p>}
                </div>

                <div>
                  <label className="block text-slate-700 text-sm font-bold mb-2">Email Address <span className="text-red-500">*</span></label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`input-field ${validationErrors.email ? 'border-red-500 focus:ring-red-200' : ''}`}
                    placeholder="Enter your email"
                  />
                  {validationErrors.email && <p className="text-red-500 text-xs mt-1 font-medium">{validationErrors.email}</p>}
                </div>

                <div>
                  <label className="block text-slate-700 text-sm font-bold mb-2">Phone Number <span className="text-red-500">*</span></label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className={`input-field ${validationErrors.phone ? 'border-red-500 focus:ring-red-200' : ''}`}
                    placeholder="Enter your phone number"
                  />
                  {validationErrors.phone && <p className="text-red-500 text-xs mt-1 font-medium">{validationErrors.phone}</p>}
                </div>
              </div>
            </div>

            {/* Professional Information */}
            <div>
              <h2 className="text-lg font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100 flex items-center">
                <span className="w-6 h-6 bg-slate-100 rounded-full flex items-center justify-center text-xs text-slate-600 mr-2">2</span>
                Professional Details
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-slate-700 text-sm font-bold mb-2">Years of Experience</label>
                  <div className="relative">
                    <select
                      name="yearsOfExperience"
                      value={formData.yearsOfExperience}
                      onChange={handleInputChange}
                      className="input-field appearance-none"
                    >
                      <option value="">Select your experience level</option>
                      <option value="fresher">Fresher (0 years)</option>
                      <option value="1-3">1-3 years</option>
                      <option value="3-5">3-5 years</option>
                      <option value="5-10">5-10 years</option>
                      <option value="10+">10+ years</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                      <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" /></svg>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-slate-700 text-sm font-bold mb-2">Current Company</label>
                  <input
                    type="text"
                    name="currentCompany"
                    value={formData.currentCompany}
                    onChange={handleInputChange}
                    className="input-field"
                    placeholder="Enter your current company"
                  />
                </div>
              </div>
            </div>

            {/* Resume Upload */}
            <div>
              <h2 className="text-lg font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100 flex items-center">
                <span className="w-6 h-6 bg-slate-100 rounded-full flex items-center justify-center text-xs text-slate-600 mr-2">3</span>
                Resume / CV
              </h2>
              <div className={`border-2 border-dashed rounded-xl p-8 text-center transition-all ${validationErrors.resume ? 'border-red-300 bg-red-50' : 'border-slate-300 bg-slate-50 hover:border-primary-400'
                }`}>
                {resumeFile ? (
                  <div className="flex flex-col items-center">
                    <div className="p-3 bg-white rounded-full shadow-sm mb-3">
                      <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    </div>
                    <p className="text-slate-800 font-semibold mb-1">{resumeFile.name}</p>
                    <p className="text-slate-500 text-sm mb-4">{(resumeFile.size / 1024 / 1024).toFixed(2)} MB</p>
                    <button
                      type="button"
                      onClick={() => setResumeFile(null)}
                      className="text-red-500 hover:text-red-700 font-medium text-sm hover:underline"
                    >
                      Remove File
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col items-center">
                    <svg className="w-10 h-10 text-slate-400 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path></svg>
                    <p className="text-slate-700 font-medium mb-1">Click to upload your resume</p>
                    <p className="text-slate-500 text-sm mb-4">or drag and drop here</p>
                    <input
                      type="file"
                      onChange={handleFileChange}
                      accept=".pdf,.doc,.docx"
                      className="hidden"
                      id="resume-input"
                    />
                    <label
                      htmlFor="resume-input"
                      className="btn-secondary bg-white text-xs cursor-pointer"
                    >
                      Browse Files
                    </label>
                    <p className="text-slate-400 text-xs mt-4">Supported formats: PDF, DOC, DOCX (Max 5MB)</p>
                  </div>
                )}
                {validationErrors.resume && <p className="text-red-500 text-sm mt-3 font-medium bg-white px-3 py-1 rounded-full inline-block shadow-sm">{validationErrors.resume}</p>}
              </div>
            </div>

            {/* Cover Letter */}
            <div>
              <h2 className="text-lg font-bold text-slate-900 mb-4 pb-2 border-b border-slate-100 flex items-center">
                <span className="w-6 h-6 bg-slate-100 rounded-full flex items-center justify-center text-xs text-slate-600 mr-2">4</span>
                Cover Letter <span className="text-red-500 ml-1">*</span>
              </h2>
              <label className="block text-slate-700 text-sm font-bold mb-2">
                Why are you a good fit for this role?
              </label>
              <textarea
                name="coverLetter"
                value={formData.coverLetter}
                onChange={handleInputChange}
                className={`input-field h-40 resize-none ${validationErrors.coverLetter ? 'border-red-500 focus:ring-red-200' : ''}`}
                placeholder="Briefly explain your relevant experience and why you're interested..."
              />
              <div className="flex justify-between mt-1">
                {validationErrors.coverLetter ? (
                  <p className="text-red-500 text-xs font-medium">{validationErrors.coverLetter}</p>
                ) : <div></div>}
                <p className={`text-xs ${formData.coverLetter.length < 50 ? 'text-orange-500' : 'text-slate-500'}`}>
                  {formData.coverLetter.length} / 50 characters minimum
                </p>
              </div>
            </div>

            {/* Terms */}
            <div className="bg-slate-50 rounded-lg p-4 flex items-start gap-3">
              <input
                type="checkbox"
                id="terms"
                className="mt-1 h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                required
              />
              <label htmlFor="terms" className="text-sm text-slate-600">
                I agree to the Terms of Service and Privacy Policy. I confirm that the information provided in this application is accurate and complete to the best of my knowledge.
              </label>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="px-8 py-6 bg-slate-50 border-t border-slate-200 flex flex-col-reverse sm:flex-row gap-4 justify-end">
            <button
              type="button"
              onClick={() => navigate(`/job/${job._id}`)}
              className="btn-secondary bg-white text-slate-700"
            >
              Cancel Application
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary min-w-[160px] flex items-center justify-center"
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Submitting...
                </>
              ) : (
                'Submit Application'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ApplyJob;
