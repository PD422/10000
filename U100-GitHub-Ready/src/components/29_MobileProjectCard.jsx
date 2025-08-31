import React, { useState } from 'react';
import MobileOptimizedButton from './MobileOptimizedButton';
import MobileLazyImage from './MobileLazyImage';

const MobileProjectCard = ({
  project,
  onInvest,
  onAnalyze,
  onBookmark,
  onShare,
  compact = false,
  showActions = true,
  className = '',
  ...props
}) => {
  const [isBookmarked, setIsBookmarked] = useState(project?.isBookmarked || false);
  const [showFullDescription, setShowFullDescription] = useState(false);

  // Handle bookmark toggle
  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked);
    if (onBookmark) {
      onBookmark(project, !isBookmarked);
    }
  };

  // Handle share
  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: project.name,
          text: project.description,
          url: window.location.href
        });
      } catch (error) {
        // Fallback to copy to clipboard
        if (navigator.clipboard) {
          navigator.clipboard.writeText(window.location.href);
        }
      }
    }
    
    if (onShare) {
      onShare(project);
    }
  };

  // Format funding amount
  const formatFunding = (amount) => {
    if (amount >= 1e9) return `$${(amount / 1e9).toFixed(1)}B`;
    if (amount >= 1e6) return `$${(amount / 1e6).toFixed(1)}M`;
    if (amount >= 1e3) return `$${(amount / 1e3).toFixed(1)}K`;
    return `$${amount}`;
  };

  // Get stage color
  const getStageColor = (stage) => {
    const colors = {
      'Pre-Seed': 'bg-blue-100 text-blue-800',
      'Seed': 'bg-green-100 text-green-800',
      'Series A': 'bg-purple-100 text-purple-800',
      'Series B': 'bg-orange-100 text-orange-800',
      'Series C': 'bg-red-100 text-red-800',
      'Growth': 'bg-indigo-100 text-indigo-800',
      'IPO Ready': 'bg-yellow-100 text-yellow-800'
    };
    return colors[stage] || 'bg-gray-100 text-gray-800';
  };

  // Get risk level color
  const getRiskColor = (risk) => {
    const colors = {
      'Low': 'text-green-600',
      'Medium': 'text-yellow-600',
      'High': 'text-red-600'
    };
    return colors[risk] || 'text-gray-600';
  };

  if (compact) {
    return (
      <div className={`bg-white rounded-lg border border-gray-200 p-4 ${className}`} {...props}>
        <div className="flex items-center space-x-3">
          {/* Project Logo */}
          <MobileLazyImage
            src={project.logo}
            alt={project.name}
            className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
            fallback={
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <span className="text-purple-600 font-bold text-lg">
                  {project.name?.charAt(0) || '?'}
                </span>
              </div>
            }
          />
          
          {/* Project Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-gray-900 truncate">{project.name}</h3>
              <button
                onClick={handleBookmark}
                className="text-lg ml-2 flex-shrink-0"
              >
                {isBookmarked ? '🔖' : '📌'}
              </button>
            </div>
            
            <div className="flex items-center space-x-2 mt-1">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStageColor(project.stage)}`}>
                {project.stage}
              </span>
              <span className="text-sm text-gray-600">
                {formatFunding(project.funding)}
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden ${className}`} {...props}>
      {/* Project Image */}
      <div className="relative aspect-video">
        <MobileLazyImage
          src={project.image}
          alt={project.name}
          className="w-full h-full object-cover"
          fallback={
            <div className="w-full h-full bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center">
              <span className="text-white text-4xl font-bold">
                {project.name?.charAt(0) || '?'}
              </span>
            </div>
          }
        />
        
        {/* Bookmark Button */}
        <button
          onClick={handleBookmark}
          className="absolute top-3 right-3 w-8 h-8 bg-white bg-opacity-90 rounded-full flex items-center justify-center shadow-sm"
        >
          <span className="text-lg">
            {isBookmarked ? '🔖' : '📌'}
          </span>
        </button>
        
        {/* Stage Badge */}
        <div className="absolute top-3 left-3">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStageColor(project.stage)}`}>
            {project.stage}
          </span>
        </div>
        
        {/* Hot/Trending Badge */}
        {project.trending && (
          <div className="absolute bottom-3 left-3">
            <span className="px-2 py-1 bg-red-500 text-white rounded-full text-xs font-medium">
              🔥 Trending
            </span>
          </div>
        )}
      </div>

      {/* Project Content */}
      <div className="p-4">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h3 className="font-bold text-lg text-gray-900 mb-1">{project.name}</h3>
            <p className="text-sm text-gray-600">{project.industry} • {project.location}</p>
          </div>
          
          {/* Project Logo */}
          <MobileLazyImage
            src={project.logo}
            alt={project.name}
            className="w-12 h-12 rounded-lg object-cover ml-3 flex-shrink-0"
            fallback={
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <span className="text-purple-600 font-bold">
                  {project.name?.charAt(0) || '?'}
                </span>
              </div>
            }
          />
        </div>

        {/* Description */}
        <div className="mb-4">
          <p className={`text-gray-700 text-sm leading-relaxed ${
            showFullDescription ? '' : 'line-clamp-2'
          }`}>
            {project.description}
          </p>
          
          {project.description && project.description.length > 100 && (
            <button
              onClick={() => setShowFullDescription(!showFullDescription)}
              className="text-purple-600 text-sm font-medium mt-1 hover:underline"
            >
              {showFullDescription ? 'Show less' : 'Read more'}
            </button>
          )}
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-gray-50 rounded-lg p-3">
            <div className="text-xs text-gray-500 mb-1">Funding</div>
            <div className="font-semibold text-gray-900">{formatFunding(project.funding)}</div>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-3">
            <div className="text-xs text-gray-500 mb-1">Valuation</div>
            <div className="font-semibold text-gray-900">{formatFunding(project.valuation)}</div>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-3">
            <div className="text-xs text-gray-500 mb-1">Risk Level</div>
            <div className={`font-semibold ${getRiskColor(project.riskLevel)}`}>
              {project.riskLevel}
            </div>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-3">
            <div className="text-xs text-gray-500 mb-1">AI Score</div>
            <div className="font-semibold text-purple-600">{project.aiScore}/100</div>
          </div>
        </div>

        {/* Tags */}
        {project.tags && project.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tags.slice(0, 3).map((tag, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-purple-50 text-purple-700 rounded-full text-xs font-medium"
              >
                {tag}
              </span>
            ))}
            {project.tags.length > 3 && (
              <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs">
                +{project.tags.length - 3} more
              </span>
            )}
          </div>
        )}

        {/* Team Info */}
        {project.team && (
          <div className="flex items-center mb-4">
            <div className="flex -space-x-2">
              {project.team.slice(0, 3).map((member, index) => (
                <MobileLazyImage
                  key={index}
                  src={member.avatar}
                  alt={member.name}
                  className="w-8 h-8 rounded-full border-2 border-white object-cover"
                  fallback={
                    <div className="w-8 h-8 bg-purple-100 rounded-full border-2 border-white flex items-center justify-center">
                      <span className="text-purple-600 text-xs font-bold">
                        {member.name?.charAt(0) || '?'}
                      </span>
                    </div>
                  }
                />
              ))}
              {project.team.length > 3 && (
                <div className="w-8 h-8 bg-gray-100 rounded-full border-2 border-white flex items-center justify-center">
                  <span className="text-gray-600 text-xs font-bold">
                    +{project.team.length - 3}
                  </span>
                </div>
              )}
            </div>
            <div className="ml-3 text-sm text-gray-600">
              Founded by {project.team[0]?.name}
              {project.team.length > 1 && ` and ${project.team.length - 1} others`}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        {showActions && (
          <div className="flex space-x-2">
            <MobileOptimizedButton
              variant="primary"
              size="medium"
              onClick={() => onInvest && onInvest(project)}
              className="flex-1"
            >
              💰 Invest
            </MobileOptimizedButton>
            
            <MobileOptimizedButton
              variant="outline"
              size="medium"
              onClick={() => onAnalyze && onAnalyze(project)}
              className="flex-1"
            >
              🤖 Analyze
            </MobileOptimizedButton>
            
            <MobileOptimizedButton
              variant="ghost"
              size="medium"
              onClick={handleShare}
              className="px-3"
            >
              📤
            </MobileOptimizedButton>
          </div>
        )}

        {/* Performance Indicators */}
        {project.performance && (
          <div className="mt-4 pt-4 border-t border-gray-100">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">30-day performance</span>
              <span className={`font-semibold ${
                project.performance >= 0 ? 'text-green-600' : 'text-red-600'
              }`}>
                {project.performance >= 0 ? '+' : ''}{project.performance}%
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Horizontal scrollable project card
export const MobileHorizontalProjectCard = ({
  project,
  onInvest,
  onAnalyze,
  className = '',
  ...props
}) => {
  return (
    <div className={`bg-white rounded-xl border border-gray-200 shadow-sm w-72 flex-shrink-0 overflow-hidden ${className}`} {...props}>
      {/* Project Image */}
      <div className="relative h-32">
        <MobileLazyImage
          src={project.image}
          alt={project.name}
          className="w-full h-full object-cover"
          fallback={
            <div className="w-full h-full bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center">
              <span className="text-white text-2xl font-bold">
                {project.name?.charAt(0) || '?'}
              </span>
            </div>
          }
        />
        
        {/* Stage Badge */}
        <div className="absolute top-2 left-2">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStageColor(project.stage)}`}>
            {project.stage}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-3">
        <h3 className="font-bold text-base text-gray-900 mb-1 truncate">{project.name}</h3>
        <p className="text-xs text-gray-600 mb-2">{project.industry}</p>
        
        <p className="text-sm text-gray-700 line-clamp-2 mb-3">
          {project.description}
        </p>

        {/* Metrics */}
        <div className="flex justify-between text-xs text-gray-600 mb-3">
          <span>Funding: {formatFunding(project.funding)}</span>
          <span>AI Score: {project.aiScore}/100</span>
        </div>

        {/* Actions */}
        <div className="flex space-x-2">
          <MobileOptimizedButton
            variant="primary"
            size="small"
            onClick={() => onInvest && onInvest(project)}
            className="flex-1"
          >
            Invest
          </MobileOptimizedButton>
          
          <MobileOptimizedButton
            variant="outline"
            size="small"
            onClick={() => onAnalyze && onAnalyze(project)}
            className="flex-1"
          >
            Analyze
          </MobileOptimizedButton>
        </div>
      </div>
    </div>
  );
};

// Minimal project card for lists
export const MobileMinimalProjectCard = ({
  project,
  onClick,
  showMetrics = true,
  className = '',
  ...props
}) => {
  return (
    <div 
      className={`bg-white border-b border-gray-100 p-4 active:bg-gray-50 transition-colors duration-150 ${
        onClick ? 'cursor-pointer' : ''
      } ${className}`}
      onClick={() => onClick && onClick(project)}
      {...props}
    >
      <div className="flex items-center space-x-3">
        {/* Project Logo */}
        <MobileLazyImage
          src={project.logo}
          alt={project.name}
          className="w-10 h-10 rounded-lg object-cover flex-shrink-0"
          fallback={
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <span className="text-purple-600 font-bold text-sm">
                {project.name?.charAt(0) || '?'}
              </span>
            </div>
          }
        />
        
        {/* Project Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-900 truncate">{project.name}</h3>
            {showMetrics && (
              <span className="text-sm font-medium text-purple-600 ml-2">
                {project.aiScore}/100
              </span>
            )}
          </div>
          
          <div className="flex items-center space-x-2 mt-1">
            <span className="text-sm text-gray-600 truncate">{project.industry}</span>
            <span className="text-gray-400">•</span>
            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStageColor(project.stage)}`}>
              {project.stage}
            </span>
          </div>
          
          {showMetrics && (
            <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
              <span>💰 {formatFunding(project.funding)}</span>
              <span className={getRiskColor(project.riskLevel)}>
                📊 {project.riskLevel} Risk
              </span>
            </div>
          )}
        </div>
        
        {/* Arrow */}
        {onClick && (
          <div className="text-gray-400 ml-2">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        )}
      </div>
    </div>
  );
};

// Project card with swipe actions
export const MobileSwipeableProjectCard = ({
  project,
  onInvest,
  onAnalyze,
  onBookmark,
  onShare,
  onDelete,
  className = '',
  ...props
}) => {
  const leftActions = [
    {
      id: 'bookmark',
      icon: '🔖',
      label: 'Save',
      color: 'bg-blue-500',
      action: () => onBookmark && onBookmark(project)
    }
  ];

  const rightActions = [
    {
      id: 'share',
      icon: '📤',
      label: 'Share',
      color: 'bg-green-500',
      action: () => onShare && onShare(project)
    }
  ];

  if (onDelete) {
    rightActions.push({
      id: 'delete',
      icon: '🗑️',
      label: 'Delete',
      color: 'bg-red-500',
      action: () => onDelete && onDelete(project)
    });
  }

  return (
    <MobileSwipeableCard
      leftAction={leftActions[0]}
      rightAction={rightActions[0]}
      onSwipeLeft={() => rightActions[0]?.action()}
      onSwipeRight={() => leftActions[0]?.action()}
      className={className}
      {...props}
    >
      <MobileProjectCard
        project={project}
        onInvest={onInvest}
        onAnalyze={onAnalyze}
        onBookmark={onBookmark}
        onShare={onShare}
        showActions={false}
      />
    </MobileSwipeableCard>
  );
};

// Helper functions
const getStageColor = (stage) => {
  const colors = {
    'Pre-Seed': 'bg-blue-100 text-blue-800',
    'Seed': 'bg-green-100 text-green-800',
    'Series A': 'bg-purple-100 text-purple-800',
    'Series B': 'bg-orange-100 text-orange-800',
    'Series C': 'bg-red-100 text-red-800',
    'Growth': 'bg-indigo-100 text-indigo-800',
    'IPO Ready': 'bg-yellow-100 text-yellow-800'
  };
  return colors[stage] || 'bg-gray-100 text-gray-800';
};

const getRiskColor = (risk) => {
  const colors = {
    'Low': 'text-green-600',
    'Medium': 'text-yellow-600',
    'High': 'text-red-600'
  };
  return colors[risk] || 'text-gray-600';
};

export default MobileProjectCard;

