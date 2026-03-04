import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import RegisterForm from '../components/auth/RegisterForm';

/**
 * Register Page
 * User registration/signup page
 * Allows new users to create accounts
 */
const Register = () => {
  const navigate = useNavigate();

  const handleRegisterSuccess = () => {
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 -ml-20 -mt-20 w-96 h-96 rounded-full bg-blue-50 opacity-50 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 -mr-20 -mb-20 w-80 h-80 rounded-full bg-primary-50 opacity-50 blur-3xl"></div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white text-primary-600 shadow-md mb-6 hover:shadow-lg transition-all duration-300">
            <span className="text-2xl font-bold">JP</span>
          </Link>
          <h2 className="text-3xl font-bold text-slate-900 mb-2">Get Started</h2>
          <p className="text-slate-600">Create your account to start your job search</p>
        </div>

        {/* Register Form Card */}
        <div className="bg-white py-8 px-4 shadow-xl shadow-slate-200/50 sm:rounded-2xl sm:px-10 border border-slate-100 backdrop-blur-sm bg-white/95">
          <RegisterForm onSuccess={handleRegisterSuccess} />

          {/* Already Have Account */}
          <div className="mt-8 pt-6 border-t border-slate-100 text-center">
            <p className="text-slate-600 text-sm">
              Already have an account?{' '}
              <Link
                to="/login"
                className="text-primary-600 hover:text-primary-700 font-semibold hover:underline transition-all"
              >
                Sign in here
              </Link>
            </p>
          </div>
        </div>

        {/* Terms Info */}
        <div className="mt-6 text-center text-xs text-slate-500 max-w-xs mx-auto">
          <p>
            By signing up, you agree to our{' '}
            <Link to="#" className="text-primary-600 hover:underline">
              Terms of Service
            </Link>{' '}
            and{' '}
            <Link to="#" className="text-primary-600 hover:underline">
              Privacy Policy
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
