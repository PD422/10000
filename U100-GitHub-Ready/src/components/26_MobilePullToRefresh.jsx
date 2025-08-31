import React, { useState, useRef, useEffect } from 'react';

const MobilePullToRefresh = ({
  children,
  onRefresh,
  refreshThreshold = 80,
  maxPullDistance = 120,
  disabled = false,
  className = '',
  refreshingText = 'Refreshing...',
  pullText = 'Pull to refresh',
  releaseText = 'Release to refresh'
}) => {
  const [pullDistance, setPullDistance] = useState(0);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isPulling, setIsPulling] = useState(false);
  const [canRefresh, setCanRefresh] = useState(false);
  const [startY, setStartY] = useState(0);
  const containerRef = useRef(null);
  const contentRef = useRef(null);

  // Check if at top of scroll
  const isAtTop = () => {
    const container = containerRef.current;
    return container && container.scrollTop <= 0;
  };

  // Haptic feedback
  const triggerHapticFeedback = (type = 'light') => {
    try {
      if (navigator.vibrate) {
        switch (type) {
          case 'light':
            navigator.vibrate(10);
            break;
          case 'medium':
            navigator.vibrate(20);
            break;
          case 'heavy':
            navigator.vibrate([10, 10, 20]);
            break;
        }
      }
    } catch (error) {
      // Haptic feedback not supported
    }
  };

  // Touch handlers
  const handleTouchStart = (event) => {
    if (disabled || isRefreshing || !isAtTop()) return;

    const touch = event.touches[0];
    setStartY(touch.clientY);
    setIsPulling(true);
  };

  const handleTouchMove = (event) => {
    if (disabled || isRefreshing || !isPulling || !isAtTop()) return;

    const touch = event.touches[0];
    const deltaY = touch.clientY - startY;
    
    if (deltaY > 0) {
      // Prevent default scroll behavior
      event.preventDefault();
      
      // Apply resistance curve for natural feel
      const resistance = 0.5;
      const distance = Math.min(deltaY * resistance, maxPullDistance);
      
      setPullDistance(distance);
      
      // Check if can refresh
      const shouldRefresh = distance >= refreshThreshold;
      if (shouldRefresh !== canRefresh) {
        setCanRefresh(shouldRefresh);
        triggerHapticFeedback(shouldRefresh ? 'medium' : 'light');
      }
    }
  };

  const handleTouchEnd = () => {
    if (disabled || isRefreshing || !isPulling) return;

    setIsPulling(false);
    
    if (canRefresh && pullDistance >= refreshThreshold) {
      // Trigger refresh
      setIsRefreshing(true);
      triggerHapticFeedback('heavy');
      
      if (onRefresh) {
        Promise.resolve(onRefresh()).finally(() => {
          setIsRefreshing(false);
          setPullDistance(0);
          setCanRefresh(false);
        });
      }
    } else {
      // Snap back
      setPullDistance(0);
      setCanRefresh(false);
    }
  };

  // Get refresh indicator rotation
  const getIndicatorRotation = () => {
    if (isRefreshing) return 'rotate-0';
    
    const progress = Math.min(pullDistance / refreshThreshold, 1);
    const rotation = progress * 180;
    return `rotate-${Math.floor(rotation)}`;
  };

  // Get refresh indicator opacity
  const getIndicatorOpacity = () => {
    if (isRefreshing) return 1;
    return Math.min(pullDistance / refreshThreshold, 1);
  };

  // Get status text
  const getStatusText = () => {
    if (isRefreshing) return refreshingText;
    if (canRefresh) return releaseText;
    return pullText;
  };

  return (
    <div 
      ref={containerRef}
      className={`relative overflow-auto ${className}`}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      style={{ height: '100%' }}
    >
      {/* Refresh Indicator */}
      <div
        className="absolute top-0 left-0 right-0 flex flex-col items-center justify-end z-10 transition-all duration-200"
        style={{
          height: Math.max(pullDistance, isRefreshing ? refreshThreshold : 0),
          opacity: getIndicatorOpacity()
        }}
      >
        <div className="flex flex-col items-center pb-4">
          {/* Spinner/Arrow */}
          <div className={`w-8 h-8 mb-2 transition-transform duration-200 ${
            isRefreshing ? 'animate-spin' : getIndicatorRotation()
          }`}>
            {isRefreshing ? (
              <svg className="w-full h-full text-purple-600" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
            ) : (
              <svg className="w-full h-full text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            )}
          </div>
          
          {/* Status Text */}
          <div className={`text-sm font-medium transition-colors duration-200 ${
            canRefresh ? 'text-purple-600' : 'text-gray-500'
          }`}>
            {getStatusText()}
          </div>
          
          {/* Progress Bar */}
          <div className="w-16 h-1 bg-gray-200 rounded-full mt-2 overflow-hidden">
            <div
              className="h-full bg-purple-600 transition-all duration-200"
              style={{
                width: `${Math.min((pullDistance / refreshThreshold) * 100, 100)}%`
              }}
            />
          </div>
        </div>
      </div>

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-0 transition-transform duration-200"
        style={{
          transform: `translateY(${Math.max(pullDistance, isRefreshing ? refreshThreshold : 0)}px)`
        }}
      >
        {children}
      </div>
    </div>
  );
};

// Simple Pull to Refresh variant
export const SimplePullToRefresh = ({
  children,
  onRefresh,
  isRefreshing = false,
  className = ''
}) => {
  const [pullDistance, setPullDistance] = useState(0);
  const [startY, setStartY] = useState(0);
  const [isPulling, setIsPulling] = useState(false);

  const handleTouchStart = (event) => {
    const touch = event.touches[0];
    setStartY(touch.clientY);
    setIsPulling(true);
  };

  const handleTouchMove = (event) => {
    if (!isPulling || isRefreshing) return;

    const touch = event.touches[0];
    const deltaY = touch.clientY - startY;
    
    if (deltaY > 0 && window.scrollY === 0) {
      event.preventDefault();
      setPullDistance(Math.min(deltaY * 0.5, 100));
    }
  };

  const handleTouchEnd = () => {
    setIsPulling(false);
    
    if (pullDistance > 60 && !isRefreshing) {
      onRefresh && onRefresh();
    }
    
    setPullDistance(0);
  };

  return (
    <div
      className={className}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Simple Refresh Indicator */}
      {(pullDistance > 0 || isRefreshing) && (
        <div className="flex justify-center py-4">
          <div className={`transition-all duration-200 ${
            isRefreshing ? 'animate-spin' : ''
          }`}>
            {isRefreshing ? '⟳' : '↓'}
          </div>
        </div>
      )}
      
      {children}
    </div>
  );
};

export default MobilePullToRefresh;

