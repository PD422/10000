import React, { useState } from 'react';
import { Link, useLocation, useNavigate, Routes, Route } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import LanguageSwitcher from './18_LanguageSwitcher';
import MobileBottomNavigation from './23_MobileBottomNavigation';
import LoginModal from './05_LoginModal';

// Import all page components
import HomePage from './02_HomePage';
import ProjectsPage from './03_ProjectsPage';
import PortfolioPage from './04_PortfolioPage';
import MarketDataPage from './06_MarketDataPage';
import ProfilePage from './07_ProfilePage';
import FoundersPage from './08_FoundersPage';
import VCRadarPage from './09_VCRadarPage';
import DemoDayPage from './10_DemoDayPage';

const Layout = () => {
  const { state, actions } = useApp();
  const { user, isAuthenticated, modals } = state;
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogin = async (credentials) => {
    try {
      // Mock login logic - replace with real authentication
      const mockUser = {
        id: 1,
        name: credentials.email.split('@')[0],
        email: credentials.email,
        avatar: `https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100`
      };
      
      actions.setUser(mockUser);
      actions.setAuthenticated(true);
      actions.toggleModal('login', false);
      actions.addNotification({
        type: 'success',
        message: 'Successfully logged in!'
      });
      
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const handleLogout = () => {
    actions.setUser(null);
    actions.setAuthenticated(false);
    actions.addNotification({
      type: 'info',
      message: 'Successfully logged out!'
    });
    navigate('/');
  };

  const navItems = [
    { name: 'Home', path: '/', icon: '🏠' },
    { name: 'Projects', path: '/projects', icon: '🦄' },
    { name: 'Portfolio', path: '/portfolio', icon: '💼' },
    { name: 'VC Radar', path: '/vc-radar', icon: '🎯' },
    { name: 'Demo Day', path: '/demo-day', icon: '🚀' },
    { name: 'Market Data', path: '/market-data', icon: '📊' },
    { name: 'Founders', path: '/founders', icon: '👥' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">U</span>
              </div>
              <span className="text-xl font-bold text-gray-900">Unicorn 100</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`text-sm font-medium transition-colors duration-200 ${
                    location.pathname === item.path
                      ? 'text-purple-600'
                      : 'text-gray-700 hover:text-purple-600'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            {/* Right side actions */}
            <div className="flex items-center space-x-4">
              {/* Language Switcher */}
              <LanguageSwitcher compact={true} />

              {/* User Actions */}
              {isAuthenticated && user ? (
                <div className="flex items-center space-x-3">
                  <Link
                    to="/portfolio"
                    className="text-sm font-medium text-gray-700 hover:text-purple-600"
                  >
                    Portfolio
                  </Link>
                  <Link
                    to="/profile"
                    className="text-sm font-medium text-gray-700 hover:text-purple-600"
                  >
                    Profile
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="text-sm font-medium text-gray-700 hover:text-purple-600"
                  >
                    Logout
                  </button>
                  <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-medium">
                      {user.name?.charAt(0) || 'U'}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => actions.toggleModal('login', true)}
                    className="text-sm font-medium text-gray-700 hover:text-purple-600"
                  >
                    Login
                  </button>
                  <button
                    onClick={() => actions.toggleModal('login', true)}
                    className="bg-purple-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors"
                  >
                    Register
                  </button>
                </div>
              )}

              {/* Mobile menu button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 rounded-md text-gray-700 hover:text-purple-600 hover:bg-gray-100"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-200">
            <div className="px-4 py-2 space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block px-3 py-2 rounded-md text-base font-medium ${
                    location.pathname === item.path
                      ? 'text-purple-600 bg-purple-50'
                      : 'text-gray-700 hover:text-purple-600 hover:bg-gray-50'
                  }`}
                >
                  <span className="mr-2">{item.icon}</span>
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/market-data" element={<MarketDataPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/founders" element={<FoundersPage />} />
          <Route path="/vc-radar" element={<VCRadarPage />} />
          <Route path="/demo-day" element={<DemoDayPage />} />
        </Routes>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNavigation />

      {/* Login Modal */}
      <LoginModal
        isOpen={modals.login}
        onClose={() => actions.toggleModal('login', false)}
        onLogin={handleLogin}
      />
    </div>
  );
};

export default Layout;

