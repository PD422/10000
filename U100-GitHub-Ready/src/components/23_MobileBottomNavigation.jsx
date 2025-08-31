import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const MobileBottomNavigation = ({ className = '' }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const navigationItems = [
    {
      id: 'home',
      label: 'Home',
      icon: '🏠',
      path: '/',
      activeIcon: '🏠'
    },
    {
      id: 'projects',
      label: 'Projects',
      icon: '🦄',
      path: '/projects',
      activeIcon: '🦄'
    },
    {
      id: 'portfolio',
      label: 'Portfolio',
      icon: '📊',
      path: '/portfolio',
      activeIcon: '📊'
    },
    {
      id: 'ai',
      label: 'AI Match',
      icon: '🎯',
      path: '/ai-match',
      activeIcon: '🎯'
    },
    {
      id: 'profile',
      label: 'Profile',
      icon: '👤',
      path: '/profile',
      activeIcon: '👤'
    }
  ];

  const handleNavigation = (path) => {
    navigate(path);
  };

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className={`fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-40 ${className}`}>
      {/* Safe area padding for devices with home indicator */}
      <div className="pb-safe">
        <div className="flex items-center justify-around px-2 py-1">
          {navigationItems.map((item) => {
            const active = isActive(item.path);
            
            return (
              <button
                key={item.id}
                onClick={() => handleNavigation(item.path)}
                className={`flex flex-col items-center justify-center py-2 px-3 rounded-lg transition-all duration-200 min-w-0 flex-1 ${
                  active
                    ? 'text-purple-600 bg-purple-50'
                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                }`}
                aria-label={item.label}
              >
                {/* Icon */}
                <div className={`text-xl mb-1 transition-transform duration-200 ${
                  active ? 'scale-110' : 'scale-100'
                }`}>
                  {active ? item.activeIcon : item.icon}
                </div>
                
                {/* Label */}
                <span className={`text-xs font-medium truncate max-w-full ${
                  active ? 'text-purple-600' : 'text-gray-500'
                }`}>
                  {item.label}
                </span>
                
                {/* Active Indicator */}
                {active && (
                  <div className="w-1 h-1 bg-purple-600 rounded-full mt-1"></div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// Enhanced version with badges and notifications
export const MobileBottomNavigationEnhanced = ({ className = '', notifications = {} }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const navigationItems = [
    {
      id: 'home',
      label: 'Home',
      icon: '🏠',
      path: '/',
      activeIcon: '🏠',
      badge: notifications.home
    },
    {
      id: 'projects',
      label: 'Projects',
      icon: '🦄',
      path: '/projects',
      activeIcon: '🦄',
      badge: notifications.projects
    },
    {
      id: 'portfolio',
      label: 'Portfolio',
      icon: '📊',
      path: '/portfolio',
      activeIcon: '📊',
      badge: notifications.portfolio
    },
    {
      id: 'ai',
      label: 'AI Match',
      icon: '🎯',
      path: '/ai-match',
      activeIcon: '🎯',
      badge: notifications.ai
    },
    {
      id: 'profile',
      label: 'Profile',
      icon: '👤',
      path: '/profile',
      activeIcon: '👤',
      badge: notifications.profile
    }
  ];

  const handleNavigation = (path) => {
    // Add haptic feedback for supported devices
    if (navigator.vibrate) {
      navigator.vibrate(10);
    }
    
    navigate(path);
  };

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className={`fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-40 shadow-lg ${className}`}>
      {/* Safe area padding for devices with home indicator */}
      <div className="pb-safe">
        <div className="flex items-center justify-around px-1 py-1">
          {navigationItems.map((item) => {
            const active = isActive(item.path);
            
            return (
              <button
                key={item.id}
                onClick={() => handleNavigation(item.path)}
                className={`relative flex flex-col items-center justify-center py-2 px-2 rounded-lg transition-all duration-200 min-w-0 flex-1 ${
                  active
                    ? 'text-purple-600 bg-purple-50'
                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50 active:bg-gray-100'
                }`}
                aria-label={item.label}
              >
                {/* Badge/Notification */}
                {item.badge && item.badge > 0 && (
                  <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                    {item.badge > 99 ? '99+' : item.badge}
                  </div>
                )}
                
                {/* Icon */}
                <div className={`text-xl mb-1 transition-all duration-200 ${
                  active ? 'scale-110 filter drop-shadow-sm' : 'scale-100'
                }`}>
                  {active ? item.activeIcon : item.icon}
                </div>
                
                {/* Label */}
                <span className={`text-xs font-medium truncate max-w-full transition-colors duration-200 ${
                  active ? 'text-purple-600' : 'text-gray-500'
                }`}>
                  {item.label}
                </span>
                
                {/* Active Indicator */}
                {active && (
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-purple-600 rounded-full"></div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// Floating Action Button version
export const MobileFloatingNavigation = ({ className = '', onActionClick }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  
  const quickActions = [
    { id: 'invest', label: 'Invest', icon: '💰', color: 'bg-green-500' },
    { id: 'analyze', label: 'AI Analysis', icon: '🤖', color: 'bg-blue-500' },
    { id: 'share', label: 'Share', icon: '📤', color: 'bg-purple-500' },
    { id: 'bookmark', label: 'Save', icon: '🔖', color: 'bg-orange-500' }
  ];

  const handleActionClick = (actionId) => {
    if (onActionClick) {
      onActionClick(actionId);
    }
    setIsExpanded(false);
  };

  return (
    <div className={`fixed bottom-20 right-4 z-50 ${className}`}>
      {/* Quick Actions */}
      {isExpanded && (
        <div className="mb-4 space-y-2">
          {quickActions.map((action, index) => (
            <div
              key={action.id}
              className="flex items-center justify-end"
              style={{
                animation: `slideInUp 0.3s ease-out ${index * 0.1}s both`
              }}
            >
              <div className="bg-white px-3 py-1 rounded-full shadow-lg mr-3 text-sm font-medium text-gray-700">
                {action.label}
              </div>
              <button
                onClick={() => handleActionClick(action.id)}
                className={`w-12 h-12 ${action.color} text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center text-lg`}
              >
                {action.icon}
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Main FAB */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className={`w-14 h-14 bg-purple-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center text-xl ${
          isExpanded ? 'rotate-45' : 'rotate-0'
        }`}
      >
        {isExpanded ? '✕' : '+'}
      </button>
    </div>
  );
};

// Styles for animations
const styles = `
  @keyframes slideInUp {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  .pb-safe {
    padding-bottom: env(safe-area-inset-bottom);
  }
`;

// Inject styles
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement('style');
  styleSheet.textContent = styles;
  document.head.appendChild(styleSheet);
}

export default MobileBottomNavigation;

