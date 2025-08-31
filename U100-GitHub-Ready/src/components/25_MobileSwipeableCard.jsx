import React, { useState, useRef, useEffect } from 'react';
import { useSwipeGesture } from '../hooks/useSwipeGesture';

const MobileSwipeableCard = ({
  children,
  onSwipeLeft,
  onSwipeRight,
  onSwipeUp,
  onSwipeDown,
  leftAction,
  rightAction,
  swipeThreshold = 100,
  snapBack = true,
  disabled = false,
  className = '',
  ...props
}) => {
  const [transform, setTransform] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [actionTriggered, setActionTriggered] = useState(null);
  const cardRef = useRef(null);

  // Swipe gesture hook
  const {
    onTouchStart,
    onTouchMove,
    onTouchEnd,
    swipeState
  } = useSwipeGesture({
    onSwipeLeft: () => {
      if (onSwipeLeft) onSwipeLeft();
      triggerHapticFeedback();
    },
    onSwipeRight: () => {
      if (onSwipeRight) onSwipeRight();
      triggerHapticFeedback();
    },
    onSwipeUp: () => {
      if (onSwipeUp) onSwipeUp();
      triggerHapticFeedback();
    },
    onSwipeDown: () => {
      if (onSwipeDown) onSwipeDown();
      triggerHapticFeedback();
    },
    threshold: swipeThreshold,
    disabled
  });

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

  // Enhanced touch handlers with visual feedback
  const handleTouchStart = (event) => {
    if (disabled) return;
    
    setIsDragging(true);
    setActionTriggered(null);
    triggerHapticFeedback('light');
    onTouchStart(event);
  };

  const handleTouchMove = (event) => {
    if (disabled || !isDragging) return;

    onTouchMove(event);
    
    // Update visual transform based on swipe distance
    const touch = event.touches[0];
    const rect = cardRef.current?.getBoundingClientRect();
    
    if (rect) {
      const deltaX = touch.clientX - (rect.left + rect.width / 2);
      const deltaY = touch.clientY - (rect.top + rect.height / 2);
      
      // Apply resistance for better feel
      const resistanceFactor = 0.3;
      const maxTransform = 50;
      
      const transformX = Math.max(-maxTransform, Math.min(maxTransform, deltaX * resistanceFactor));
      const transformY = Math.max(-maxTransform, Math.min(maxTransform, deltaY * resistanceFactor));
      
      setTransform({ x: transformX, y: transformY });
      
      // Check for action triggers
      if (Math.abs(deltaX) > swipeThreshold) {
        const action = deltaX > 0 ? rightAction : leftAction;
        if (action && actionTriggered !== action.id) {
          setActionTriggered(action.id);
          triggerHapticFeedback('medium');
        }
      }
    }
  };

  const handleTouchEnd = (event) => {
    if (disabled) return;

    setIsDragging(false);
    onTouchEnd(event);
    
    // Snap back to original position
    if (snapBack) {
      setTransform({ x: 0, y: 0 });
    }
    
    setActionTriggered(null);
  };

  // Action button component
  const ActionButton = ({ action, side }) => {
    if (!action) return null;

    const isLeft = side === 'left';
    const isActive = actionTriggered === action.id;

    return (
      <div
        className={`absolute top-0 ${isLeft ? 'left-0' : 'right-0'} h-full w-20 flex items-center justify-center transition-all duration-200 ${
          isActive ? 'scale-110' : 'scale-100'
        }`}
        style={{
          background: action.color || (isLeft ? '#10B981' : '#EF4444'),
          opacity: isActive ? 1 : 0.8
        }}
      >
        <div className="text-white text-center">
          <div className="text-xl mb-1">{action.icon}</div>
          <div className="text-xs font-medium">{action.label}</div>
        </div>
      </div>
    );
  };

  const cardClasses = `
    relative bg-white rounded-lg border border-gray-200 shadow-sm
    ${isDragging ? 'shadow-lg' : 'hover:shadow-md'}
    ${disabled ? 'opacity-50' : ''}
    transition-all duration-200
    ${className}
  `;

  return (
    <div className="relative overflow-hidden rounded-lg">
      {/* Action Buttons */}
      <ActionButton action={leftAction} side="left" />
      <ActionButton action={rightAction} side="right" />
      
      {/* Main Card */}
      <div
        ref={cardRef}
        className={cardClasses}
        style={{
          transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
          transition: isDragging ? 'none' : 'transform 0.3s ease-out'
        }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        {...props}
      >
        {children}
        
        {/* Swipe Indicator */}
        {isDragging && (leftAction || rightAction) && (
          <div className="absolute top-2 left-1/2 transform -translate-x-1/2">
            <div className="bg-gray-900 bg-opacity-75 text-white text-xs px-2 py-1 rounded-full">
              {Math.abs(transform.x) > swipeThreshold * 0.7 ? 
                (transform.x > 0 ? rightAction?.label : leftAction?.label) : 
                'Swipe for actions'
              }
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Swipeable List Item variant
export const MobileSwipeableListItem = ({
  children,
  leftActions = [],
  rightActions = [],
  onSwipe,
  className = '',
  ...props
}) => {
  const [revealedSide, setRevealedSide] = useState(null);
  const [swipeDistance, setSwipeDistance] = useState(0);

  const handleSwipeStart = () => {
    setRevealedSide(null);
    setSwipeDistance(0);
  };

  const handleSwipeMove = (distance, direction) => {
    setSwipeDistance(distance);
    
    if (Math.abs(distance) > 50) {
      setRevealedSide(direction === 'left' ? 'right' : 'left');
    }
  };

  const handleSwipeEnd = (distance, direction) => {
    if (Math.abs(distance) > 100) {
      // Trigger action
      const actions = direction === 'left' ? rightActions : leftActions;
      if (actions.length > 0 && onSwipe) {
        onSwipe(actions[0], direction);
      }
    }
    
    // Reset state
    setRevealedSide(null);
    setSwipeDistance(0);
  };

  return (
    <div className="relative overflow-hidden">
      {/* Left Actions */}
      {leftActions.length > 0 && (
        <div className={`absolute left-0 top-0 h-full flex transition-transform duration-200 ${
          revealedSide === 'left' ? 'translate-x-0' : '-translate-x-full'
        }`}>
          {leftActions.map((action, index) => (
            <button
              key={index}
              className={`h-full px-4 flex items-center justify-center text-white font-medium ${
                action.color || 'bg-blue-500'
              }`}
              onClick={() => onSwipe && onSwipe(action, 'left')}
            >
              <div className="text-center">
                <div className="text-lg mb-1">{action.icon}</div>
                <div className="text-xs">{action.label}</div>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Right Actions */}
      {rightActions.length > 0 && (
        <div className={`absolute right-0 top-0 h-full flex transition-transform duration-200 ${
          revealedSide === 'right' ? 'translate-x-0' : 'translate-x-full'
        }`}>
          {rightActions.map((action, index) => (
            <button
              key={index}
              className={`h-full px-4 flex items-center justify-center text-white font-medium ${
                action.color || 'bg-red-500'
              }`}
              onClick={() => onSwipe && onSwipe(action, 'right')}
            >
              <div className="text-center">
                <div className="text-lg mb-1">{action.icon}</div>
                <div className="text-xs">{action.label}</div>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Main Content */}
      <div
        className={`transition-transform duration-200 ${className}`}
        style={{
          transform: `translateX(${swipeDistance * 0.3}px)`
        }}
      >
        {children}
      </div>
    </div>
  );
};

// Stack Card variant for Tinder-like interface
export const MobileStackCard = ({
  children,
  onSwipeLeft,
  onSwipeRight,
  onSwipeUp,
  onSwipeDown,
  index = 0,
  total = 1,
  className = '',
  ...props
}) => {
  const [isDismissed, setIsDismissed] = useState(false);
  const [dismissDirection, setDismissDirection] = useState(null);

  const handleSwipe = (direction) => {
    setDismissDirection(direction);
    setIsDismissed(true);
    
    // Trigger appropriate callback after animation
    setTimeout(() => {
      switch (direction) {
        case 'left':
          onSwipeLeft && onSwipeLeft();
          break;
        case 'right':
          onSwipeRight && onSwipeRight();
          break;
        case 'up':
          onSwipeUp && onSwipeUp();
          break;
        case 'down':
          onSwipeDown && onSwipeDown();
          break;
      }
    }, 300);
  };

  const getTransform = () => {
    if (isDismissed) {
      switch (dismissDirection) {
        case 'left':
          return 'translateX(-100%) rotate(-30deg)';
        case 'right':
          return 'translateX(100%) rotate(30deg)';
        case 'up':
          return 'translateY(-100%)';
        case 'down':
          return 'translateY(100%)';
        default:
          return 'translateX(0)';
      }
    }
    
    // Stack effect
    const offset = index * 4;
    const scale = 1 - (index * 0.05);
    
    return `translateY(${offset}px) scale(${scale})`;
  };

  const cardClasses = `
    absolute inset-0 bg-white rounded-xl shadow-lg border border-gray-200
    ${isDismissed ? 'transition-all duration-300 ease-out' : 'transition-transform duration-200'}
    ${className}
  `;

  return (
    <MobileSwipeableCard
      className={cardClasses}
      style={{
        transform: getTransform(),
        zIndex: total - index,
        opacity: isDismissed ? 0 : 1 - (index * 0.1)
      }}
      onSwipeLeft={() => handleSwipe('left')}
      onSwipeRight={() => handleSwipe('right')}
      onSwipeUp={() => handleSwipe('up')}
      onSwipeDown={() => handleSwipe('down')}
      {...props}
    >
      {children}
    </MobileSwipeableCard>
  );
};

export default MobileSwipeableCard;

