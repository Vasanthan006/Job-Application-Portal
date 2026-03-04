import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { USER_ROLES } from '../utils/constants';

/**
 * Profile Page
 * User profile management with:
 * - View/edit profile information
 * - Resume upload
 * - Update contact information
 * - Account settings
 */
const Profile = () => {
  const { user, updateProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [resumeFile, setResumeFile] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');

  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    location: user?.location || '',
    bio: user?.bio || '',
    company: user?.company || '',
    department: user?.department || ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert('File size must be less than 5MB');
      } else {
        setResumeFile(file);
      }
    }
  };

  const handleSave = () => {
    const result = updateProfile({
      ...formData,
      resume: resumeFile?.name || user?.resume
    });

    if (result.success) {
      setIsEditing(false);
      setSuccessMessage('Profile updated successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">My Profile</h1>
            <p className="text-slate-600 mt-1">Manage your personal information and settings</p>
          </div>
          <div className="mt-4 md:mt-0">
            <button
              onClick={() => setIsEditing(!isEditing)}
              className={`${isEditing ? 'btn-secondary bg-white' : 'btn-primary'} transition-all shadow-sm`}
            >
              {isEditing ? 'Cancel Editing' : 'Edit Profile'}
            </button>
          </div>
        </div>

        {/* Success Message */}
        {successMessage && (
          <div className="mb-6 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg flex items-center animate-fade-in-down">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
            {successMessage}
          </div>
        )}

        {/* Profile Content */}
        {!isEditing ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in-down">
            {/* Left Column: Profile Card */}
            <div className="md:col-span-1 space-y-6">
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-br from-primary-500 to-primary-600"></div>
                <div className="relative pt-12">
                  <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-3xl font-bold text-primary-600 mx-auto mb-4 shadow-md border-4 border-white">
                    {user?.name?.charAt(0).toUpperCase()}
                  </div>
                  <h2 className="text-xl font-bold text-slate-900">{user?.name}</h2>
                  <p className="text-primary-600 font-medium text-sm capitalize mb-4">{user?.role}</p>

                  <div className="border-t border-slate-100 pt-4 mt-4 text-left space-y-3">
                    <div className="flex items-center text-sm text-slate-600">
                      <svg className="w-4 h-4 mr-2 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                      {user?.email}
                    </div>
                    <div className="flex items-center text-sm text-slate-600">
                      <svg className="w-4 h-4 mr-2 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                      {user?.phone || 'No phone added'}
                    </div>
                    <div className="flex items-center text-sm text-slate-600">
                      <svg className="w-4 h-4 mr-2 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                      {user?.location || 'No location added'}
                    </div>
                  </div>
                </div>
              </div>

              {/* Account Settings Mini */}
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
                <h3 className="font-bold text-slate-800 mb-3 text-sm uppercase tracking-wider">Account</h3>
                <div className="space-y-1">
                  <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-50 text-sm text-slate-600 transition-colors flex items-center">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
                    Change Password
                  </button>
                  <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-50 text-sm text-slate-600 transition-colors flex items-center">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.2-2.85.567-4.166m2.41 11.232c-1.341-2.92-2.457-6.085-2.457-9.524 0-2.808.767-5.418 2.122-7.668m9.222 17.562c1.34-2.92 2.456-6.085 2.456-9.524 0-2.809-.767-5.419-2.122-7.668"></path></svg>
                    Two-Factor Auth
                  </button>
                  <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-red-50 text-sm text-red-600 transition-colors flex items-center">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                    Delete Account
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column: Details */}
            <div className="md:col-span-2 space-y-6">
              {/* Bio/About */}
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <h3 className="font-bold text-slate-800 mb-4 text-lg">About</h3>
                {user?.bio ? (
                  <p className="text-slate-700 leading-relaxed">{user.bio}</p>
                ) : (
                  <p className="text-slate-500 italic">No bio provided. Click edit to add a bio.</p>
                )}
              </div>

              {/* Role-specific Info */}
              {user?.role === USER_ROLES.RECRUITER && (
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                  <h3 className="font-bold text-slate-800 mb-4 text-lg">Company Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <p className="text-slate-500 text-sm mb-1">Company</p>
                      <p className="font-semibold text-slate-800">{user?.company || 'Not provided'}</p>
                    </div>
                    <div>
                      <p className="text-slate-500 text-sm mb-1">Department</p>
                      <p className="font-semibold text-slate-800">{user?.department || 'Not provided'}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Resume */}
              {user?.role === USER_ROLES.USER && (
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-bold text-slate-800 text-lg">Resume</h3>
                    {user?.resume && (
                      <span className="text-xs font-semibold px-2 py-1 bg-green-100 text-green-700 rounded-full">Uploaded</span>
                    )}
                  </div>

                  {user?.resume ? (
                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-200">
                      <div className="flex items-center">
                        <svg className="w-8 h-8 text-red-500 mr-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd"></path></svg>
                        <div>
                          <p className="font-medium text-slate-700">{user.resume}</p>
                          <p className="text-xs text-slate-500">PDF Document</p>
                        </div>
                      </div>
                      <button className="text-primary-600 hover:text-primary-800 text-sm font-medium hover:underline">Download</button>
                    </div>
                  ) : (
                    <div className="text-center py-8 bg-slate-50 rounded-lg border border-dashed border-slate-300">
                      <p className="text-slate-500">No resume uploaded</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        ) : (
          /* Edit Form */
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8 animate-fade-in-down">
            <h2 className="text-xl font-bold text-slate-900 mb-6 pb-4 border-b border-slate-100">Edit Profile Information</h2>

            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-slate-700 text-sm font-bold mb-2">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="input-field"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 text-sm font-bold mb-2">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="input-field bg-slate-50 text-slate-500 cursor-not-allowed"
                    disabled
                  />
                  <p className="text-slate-400 text-xs mt-1">Email cannot be changed</p>
                </div>

                <div>
                  <label className="block text-slate-700 text-sm font-bold mb-2">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="input-field"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 text-sm font-bold mb-2">Location</label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    className="input-field"
                    placeholder="City, Country"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 text-sm font-bold mb-2">Bio</label>
                <textarea
                  name="bio"
                  value={formData.bio}
                  onChange={handleInputChange}
                  className="input-field h-32 resize-none"
                  placeholder="Tell us about yourself..."
                />
              </div>

              {/* Company Info for Recruiters */}
              {user?.role === USER_ROLES.RECRUITER && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
                  <div className="md:col-span-2">
                    <h3 className="font-semibold text-slate-800">Company Details</h3>
                  </div>
                  <div>
                    <label className="block text-slate-700 text-sm font-bold mb-2">Company</label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      className="input-field"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-700 text-sm font-bold mb-2">Department</label>
                    <input
                      type="text"
                      name="department"
                      value={formData.department}
                      onChange={handleInputChange}
                      className="input-field"
                    />
                  </div>
                </div>
              )}

              {/* Resume Upload */}
              {user?.role === USER_ROLES.USER && (
                <div className="pt-4 border-t border-slate-100">
                  <label className="block text-slate-700 text-sm font-bold mb-2">Upload Resume</label>
                  <div className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${resumeFile ? 'border-primary-300 bg-primary-50' : 'border-slate-300 hover:border-primary-400'}`}>
                    {resumeFile ? (
                      <div>
                        <svg className="w-12 h-12 text-primary-500 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                        <p className="text-primary-700 font-semibold mb-1">{resumeFile.name}</p>
                        <p className="text-primary-500 text-sm mb-4">{(resumeFile.size / 1024 / 1024).toFixed(2)} MB</p>
                        <button
                          onClick={() => setResumeFile(null)}
                          className="text-sm text-red-500 hover:text-red-700 font-medium"
                        >
                          Remove file
                        </button>
                      </div>
                    ) : (
                      <div>
                        <svg className="w-12 h-12 text-slate-400 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path></svg>
                        <p className="text-slate-600 mb-2">drag and drop your resume here, or</p>
                        <input
                          type="file"
                          onChange={handleFileChange}
                          accept=".pdf,.doc,.docx"
                          className="hidden"
                          id="resume-upload"
                        />
                        <label htmlFor="resume-upload" className="cursor-pointer inline-block">
                          <span className="text-primary-600 hover:text-primary-800 font-semibold hover:underline">
                            browse files
                          </span>
                        </label>
                        <p className="text-slate-400 text-xs mt-2">Supports PDF, DOC, DOCX (Max 5MB)</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Save Button */}
              <div className="pt-6 border-t border-slate-100 flex justify-end gap-3">
                <button
                  onClick={() => setIsEditing(false)}
                  className="btn-secondary bg-white px-6"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="btn-primary px-8"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
