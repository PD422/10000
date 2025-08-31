import React from 'react';

const EmptyState = ({ 
  type = 'default',
  title,
  description,
  actionText,
  onAction,
  icon,
  className = ''
}) => {
  // Predefined empty state configurations
  const emptyStateConfigs = {
    portfolio: {
      icon: '📊',
      title: 'No Investments Yet',
      description: 'Start building your investment portfolio by exploring promising startups and making your first investment.',
      actionText: 'Explore Projects',
      actionPath: '/projects'
    },
    projects: {
      icon: '🦄',
      title: 'No Projects Found',
      description: 'We couldn\'t find any projects matching your criteria. Try adjusting your filters or check back later for new opportunities.',
      actionText: 'Clear Filters',
      actionPath: null
    },
    community: {
      icon: '👥',
      title: 'Welcome to the Community',
      description: 'Connect with fellow entrepreneurs and investors. Share insights, ask questions, and build valuable relationships.',
      actionText: 'Create First Post',
      actionPath: null
    },
    notifications: {
      icon: '🔔',
      title: 'No New Notifications',
      description: 'You\'re all caught up! We\'ll notify you when there are updates on your investments or new opportunities.',
      actionText: 'Explore Projects',
      actionPath: '/projects'
    },
    search: {
      icon: '🔍',
      title: 'No Results Found',
      description: 'We couldn\'t find anything matching your search. Try different keywords or browse our featured projects.',
      actionText: 'Browse All Projects',
      actionPath: '/projects'
    },
    analytics: {
      icon: '📈',
      title: 'No Data Available',
      description: 'Start investing to see detailed analytics and performance insights for your portfolio.',
      actionText: 'Make First Investment',
      actionPath: '/projects'
    },
    experts: {
      icon: '🎓',
      title: 'No Expert Sessions',
      description: 'Book a consultation with our investment experts to get personalized advice and insights.',
      actionText: 'Book Consultation',
      actionPath: null
    }
  };

  // Use provided props or fall back to predefined config
  const config = emptyStateConfigs[type] || {};
  const finalIcon = icon || config.icon || '📋';
  const finalTitle = title || config.title || 'No Data Available';
  const finalDescription = description || config.description || 'There\'s nothing to show here right now.';
  const finalActionText = actionText || config.actionText;
  const finalActionPath = config.actionPath;

  const handleAction = () => {
    if (onAction) {
      onAction();
    } else if (finalActionPath) {
      window.location.href = finalActionPath;
    }
  };

  return (
    <div className={`text-center py-12 px-6 ${className}`}>
      {/* Icon */}
      <div className="text-6xl mb-4" role="img" aria-label="Empty state icon">
        {finalIcon}
      </div>

      {/* Title */}
      <h3 className="text-xl font-semibold text-gray-900 mb-3">
        {finalTitle}
      </h3>

      {/* Description */}
      <p className="text-gray-600 mb-6 max-w-md mx-auto leading-relaxed">
        {finalDescription}
      </p>

      {/* Action Button */}
      {finalActionText && (
        <button
          onClick={handleAction}
          className="inline-flex items-center px-6 py-3 bg-purple-600 text-white font-medium rounded-lg hover:bg-purple-700 transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
        >
          {finalActionText}
          <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      )}

      {/* Additional Help Text */}
      {type === 'portfolio' && (
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4 max-w-md mx-auto">
          <div className="flex items-start">
            <div className="text-blue-500 mr-3 mt-0.5">💡</div>
            <div className="text-left">
              <div className="font-medium text-blue-900 text-sm mb-1">Getting Started Tips</div>
              <ul className="text-xs text-blue-800 space-y-1">
                <li>• Start with Paper Invest to practice risk-free</li>
                <li>• Review AI analysis before investing</li>
                <li>• Diversify across different industries</li>
                <li>• Set investment goals and risk tolerance</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {type === 'community' && (
        <div className="mt-8 bg-green-50 border border-green-200 rounded-lg p-4 max-w-md mx-auto">
          <div className="flex items-start">
            <div className="text-green-500 mr-3 mt-0.5">🌟</div>
            <div className="text-left">
              <div className="font-medium text-green-900 text-sm mb-1">Community Guidelines</div>
              <ul className="text-xs text-green-800 space-y-1">
                <li>• Share valuable insights and experiences</li>
                <li>• Be respectful and professional</li>
                <li>• Help others with constructive feedback</li>
                <li>• Follow community posting guidelines</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {type === 'analytics' && (
        <div className="mt-8 bg-purple-50 border border-purple-200 rounded-lg p-4 max-w-md mx-auto">
          <div className="flex items-start">
            <div className="text-purple-500 mr-3 mt-0.5">📊</div>
            <div className="text-left">
              <div className="font-medium text-purple-900 text-sm mb-1">What You'll See</div>
              <ul className="text-xs text-purple-800 space-y-1">
                <li>• Portfolio performance tracking</li>
                <li>• Investment return analysis</li>
                <li>• Risk assessment metrics</li>
                <li>• Benchmark comparisons</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmptyState;

