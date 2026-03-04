import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { USER_ROLES } from '../../utils/constants';

/**
 * Navbar Component
 * Navigation bar with role-based menu items
 * Displays different options based on user role (User, Recruiter, Admin)
 */
const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle logout
  const handleLogout = () => {
    logout();
    setIsMenuOpen(false);
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  const NavLink = ({ to, children }) => (
    <Link
      to={to}
      className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive(to)
        ? 'text-primary-600 bg-primary-50'
        : 'text-slate-600 hover:text-primary-600 hover:bg-slate-50'
        }`}
    >
      {children}
    </Link>
  );

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled || isMenuOpen
        ? 'bg-white/90 backdrop-blur-md shadow-sm border-b border-slate-200'
        : 'bg-transparent'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className={`p-2 rounded-lg transition-colors ${isScrolled ? 'bg-primary-600 text-white' : 'bg-primary-600 text-white md:bg-white md:text-primary-600'}`}>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <span className={`font-bold text-xl tracking-tight transition-colors ${isScrolled ? 'text-slate-900' : 'text-slate-900 md:text-white'}`}>
              Job<span className="text-primary-600">Portal</span>
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-4">
            <NavLink to="/">Home</NavLink>

            {user ? (
              <>
                {/* User Menu Items */}
                {user.role === USER_ROLES.USER && (
                  <>
                    <NavLink to="/dashboard">Dashboard</NavLink>
                    <NavLink to="/profile">Profile</NavLink>
                  </>
                )}

                {/* Recruiter Menu Items */}
                {user.role === USER_ROLES.RECRUITER && (
                  <>
                    <NavLink to="/dashboard">Employer Dashboard</NavLink>
                    <NavLink to="/post-job">Post Job</NavLink>
                    <NavLink to="/profile">Company Profile</NavLink>
                  </>
                )}

                {/* Admin Menu Items */}
                {user.role === USER_ROLES.ADMIN && (
                  <>
                    <NavLink to="/dashboard">Admin Dashboard</NavLink>
                    <NavLink to="/profile">Settings</NavLink>
                  </>
                )}

                {/* User profile and logout */}
                <div className="flex items-center space-x-4 ml-4 pl-4 border-l border-slate-200">
                  <div className="text-right hidden lg:block">
                    <p className={`text-sm font-semibold ${isScrolled ? 'text-slate-900' : 'text-white'}`}>{user.name}</p>
                    <p className="text-xs text-slate-500 capitalize">{user.role}</p>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="btn-danger py-1.5 px-4 text-sm"
                  >
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-3 ml-4">
                <Link
                  to="/login"
                  className={`text-sm font-medium transition-colors ${isScrolled ? 'text-slate-600 hover:text-primary-600' : 'text-white/90 hover:text-white'}`}
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-5 py-2.5 bg-primary-600 text-white text-sm font-medium rounded-lg shadow-lg shadow-primary-500/30 hover:bg-primary-700 hover:shadow-xl hover:shadow-primary-500/40 transition-all duration-300 transform hover:-translate-y-0.5"
                >
                  Register
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors ${isScrolled ? 'text-slate-600 hover:bg-slate-100' : 'text-slate-600 md:text-white hover:bg-white/10'}`}
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={isMenuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
              />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 px-2 space-y-2 bg-white border-t border-slate-100 shadow-xl rounded-b-2xl absolute left-0 right-0 top-16 animate-fade-in-down">
            <Link
              to="/"
              className="block px-4 py-3 rounded-lg hover:bg-slate-50 text-slate-700 hover:text-primary-600 font-medium transition"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>

            {user ? (
              <>
                <Link
                  to="/dashboard"
                  className="block px-4 py-3 rounded-lg hover:bg-slate-50 text-slate-700 hover:text-primary-600 font-medium transition"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Dashboard
                </Link>
                <Link
                  to="/profile"
                  className="block px-4 py-3 rounded-lg hover:bg-slate-50 text-slate-700 hover:text-primary-600 font-medium transition"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Profile
                </Link>
                <div className="border-t border-slate-100 my-2 pt-2">
                  <p className="px-4 text-sm text-slate-500 mb-2">Signed in as <span className="font-semibold text-slate-900">{user.name}</span></p>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 font-medium transition"
                  >
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <div className="p-4 space-y-3 border-t border-slate-100 mt-2">
                <Link
                  to="/login"
                  className="block w-full text-center px-4 py-2.5 rounded-lg border border-slate-200 text-slate-700 font-medium hover:bg-slate-50 transition"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="block w-full text-center px-4 py-2.5 rounded-lg bg-primary-600 text-white font-medium hover:bg-primary-700 shadow-lg shadow-primary-500/30 transition"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
