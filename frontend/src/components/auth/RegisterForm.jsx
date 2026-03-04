import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { VALIDATION } from '../../utils/constants';
import Loader from '../common/Loader';

/**
 * RegisterForm Component
 * Form for new user registration
 */
const RegisterForm = ({ onSuccess }) => {
  const { register, isLoading, error } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    location: '',
    role: 'candidate' // Default role
  });
  const [validationErrors, setValidationErrors] = useState({});
  const [agreeTerms, setAgreeTerms] = useState(false);

  /**
   * Handle form input change
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error for this field
    if (validationErrors[name]) {
      setValidationErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  /**
   * Validate form data
   */
  const validateForm = () => {
    const errors = {};

    if (!formData.name.trim()) {
      errors.name = 'Full name is required';
    }

    if (!formData.email) {
      errors.email = 'Email is required';
    } else if (!VALIDATION.EMAIL_REGEX.test(formData.email)) {
      errors.email = 'Invalid email format';
    }

    if (!formData.password) {
      errors.password = 'Password is required';
    } else if (formData.password.length < VALIDATION.PASSWORD_MIN_LENGTH) {
      errors.password = `Password must be at least ${VALIDATION.PASSWORD_MIN_LENGTH} characters`;
    }

    if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }

    if (formData.phone && !VALIDATION.PHONE_REGEX.test(formData.phone)) {
      errors.phone = 'Invalid phone number format';
    }

    if (!agreeTerms) {
      errors.terms = 'You must agree to the terms and conditions';
    }

    return errors;
  };

  /**
   * Handle form submission
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setValidationErrors({});

    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      return;
    }

    const result = await register({
      name: formData.name,
      email: formData.email,
      password: formData.password,
      phone: formData.phone,
      location: formData.location,
      role: formData.role
    });

    if (result.success && onSuccess) {
      onSuccess();
    }
  };

  if (isLoading) {
    return <Loader message="Creating account..." />;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Error Message */}
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      )}

      {/* Role Selection */}
      <div>
        <label className="block text-gray-700 text-sm font-bold mb-2">
          I want to...
        </label>
        <div className="flex gap-4">
          <label className="flex items-center cursor-pointer">
            <input
              type="radio"
              name="role"
              value="candidate"
              checked={formData.role === 'candidate'}
              onChange={handleChange}
              className="form-radio h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
            />
            <span className="ml-2 text-gray-700">Find a Job</span>
          </label>
          <label className="flex items-center cursor-pointer">
            <input
              type="radio"
              name="role"
              value="employer"
              checked={formData.role === 'employer'}
              onChange={handleChange}
              className="form-radio h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
            />
            <span className="ml-2 text-gray-700">Hire Talent</span>
          </label>
        </div>
      </div>

      {/* Full Name Field */}
      <div>
        <label className="block text-gray-700 text-sm font-bold mb-2">
          {formData.role === 'employer' ? 'Company Name' : 'Full Name'}
        </label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className={`input-field ${validationErrors.name ? 'border-red-500' : ''}`}
          placeholder={formData.role === 'employer' ? 'Enter company name' : 'Enter your full name'}
        />
        {validationErrors.name && (
          <p className="text-red-500 text-sm mt-1">{validationErrors.name}</p>
        )}
      </div>

      {/* Email Field */}
      <div>
        <label className="block text-gray-700 text-sm font-bold mb-2">
          Email Address
        </label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className={`input-field ${validationErrors.email ? 'border-red-500' : ''}`}
          placeholder="Enter your email"
        />
        {validationErrors.email && (
          <p className="text-red-500 text-sm mt-1">{validationErrors.email}</p>
        )}
      </div>

      {/* Password Field */}
      <div>
        <label className="block text-gray-700 text-sm font-bold mb-2">
          Password
        </label>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          className={`input-field ${validationErrors.password ? 'border-red-500' : ''}`}
          placeholder="Create a password"
        />
        {validationErrors.password && (
          <p className="text-red-500 text-sm mt-1">{validationErrors.password}</p>
        )}
      </div>

      {/* Confirm Password Field */}
      <div>
        <label className="block text-gray-700 text-sm font-bold mb-2">
          Confirm Password
        </label>
        <input
          type="password"
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleChange}
          className={`input-field ${validationErrors.confirmPassword ? 'border-red-500' : ''}`}
          placeholder="Confirm your password"
        />
        {validationErrors.confirmPassword && (
          <p className="text-red-500 text-sm mt-1">{validationErrors.confirmPassword}</p>
        )}
      </div>

      {/* Phone Field (Optional) */}
      <div>
        <label className="block text-gray-700 text-sm font-bold mb-2">
          Phone (Optional)
        </label>
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          className={`input-field ${validationErrors.phone ? 'border-red-500' : ''}`}
          placeholder="Enter your phone number"
        />
        {validationErrors.phone && (
          <p className="text-red-500 text-sm mt-1">{validationErrors.phone}</p>
        )}
      </div>

      {/* Location Field (Optional) */}
      <div>
        <label className="block text-gray-700 text-sm font-bold mb-2">
          Location (Optional)
        </label>
        <input
          type="text"
          name="location"
          value={formData.location}
          onChange={handleChange}
          className="input-field"
          placeholder="Enter your location"
        />
      </div>

      {/* Terms & Conditions */}
      <div className="flex items-center">
        <input
          type="checkbox"
          id="terms"
          checked={agreeTerms}
          onChange={(e) => setAgreeTerms(e.target.checked)}
          className="h-4 w-4 text-blue-600"
        />
        <label htmlFor="terms" className="ml-2 block text-sm text-gray-700">
          I agree to the Terms and Conditions
        </label>
        {validationErrors.terms && (
          <p className="text-red-500 text-sm ml-4">{validationErrors.terms}</p>
        )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isLoading}
        className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? 'Creating Account...' : 'Register'}
      </button>
    </form>
  );
};

export default RegisterForm;
