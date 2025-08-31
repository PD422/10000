import React, { useState, useRef, useEffect } from 'react';

const MobileOptimizedButton = ({
  children,
  onClick,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  hapticFeedback = true,
  rippleEffect = true,
  longPressAction = null,
  longPressDuration = 500,
  className = '',
  ...props
}) => {
  const [isPressed, setIsPressed] = useState(false);
  const [ripples, setRipples] = useState([]);
  const [longPressTimer, setLongPressTimer] = useState(null);
  const [isLongPressed, setIsLongPressed] = useState(false);
  const buttonRef = useRef(null);

  // Clean up timers on unmount
  useEffect(() => {
    return () => {
      if (longPressTimer) {
        clearTimeout(longPressTimer);
      }
    };
  }, [longPressTimer]);

  // Variant styles
  const getVariantStyles = () => {
    const baseStyles = 'font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 active:scale-95';
    
    switch (variant) {
      case 'primary':
        return `${baseStyles} bg-purple-600 text-white hover:bg-purple-700 focus:ring-purple-500 shadow-md hover:shadow-lg`;
      case 'secondary':
        return `${baseStyles} bg-gray-100 text-gray-900 hover:bg-gray-200 focus:ring-gray-500 border border-gray-300`;
      case 'outline':
        return `${baseStyles} bg-transparent text-purple-600 border-2 border-purple-600 hover:bg-purple-50 focus:ring-purple-500`;
      case 'ghost':
        return `${baseStyles} bg-transparent text-gray-600 hover:bg-gray-100 focus:ring-gray-500`;
      case 'danger':
        return `${baseStyles} bg-red-600 text-white hover:bg-red-700 focus:ring-red-500 shadow-md hover:shadow-lg`;
      case 'success':
        return `${baseStyles} bg-green-600 text-white hover:bg-green-700 focus:ring-green-500 shadow-md hover:shadow-lg`;
      default:
        return baseStyles;
    }
  };

  // Size styles
  const getSizeStyles = () => {
    switch (size) {
      case 'small':
        return 'px-3 py-2 text-sm min-h-[36px]';
      case 'medium':
        return 'px-4 py-3 text-base min-h-[44px]';
      case 'large':
        return 'px-6 py-4 text-lg min-h-[52px]';
      case 'xl':
        return 'px-8 py-5 text-xl min-h-[60px]';
      default:
        return 'px-4 py-3 text-base min-h-[44px]';
    }
  };

  // Haptic feedback
  const triggerHapticFeedback = (type = 'light') => {
    if (!hapticFeedback) return;
    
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
          default:
            navigator.vibrate(10);
        }
      }
    } catch (error) {
      // Haptic feedback not supported
    }
  };

  // Ripple effect
  const createRipple = (event) => {
    if (!rippleEffect || disabled) return;

    const button = buttonRef.current;
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;

    const newRipple = {
      id: Date.now(),
      x,
      y,
      size
    };

    setRipples(prev => [...prev, newRipple]);

    // Remove ripple after animation
    setTimeout(() => {
      setRipples(prev => prev.filter(ripple => ripple.id !== newRipple.id));
    }, 600);
  };

  // Touch handlers
  const handleTouchStart = (event) => {
    if (disabled) return;

    setIsPressed(true);
    triggerHapticFeedback('light');
    
    if (rippleEffect) {
      createRipple(event.touches[0]);
    }

    // Start long press timer
    if (longPressAction) {
      const timer = setTimeout(() => {
        setIsLongPressed(true);
        triggerHapticFeedback('heavy');
        longPressAction();
      }, longPressDuration);
      
      setLongPressTimer(timer);
    }
  };

  const handleTouchEnd = () => {
    setIsPressed(false);
    setIsLongPressed(false);
    
    // Clear long press timer
    if (longPressTimer) {
      clearTimeout(longPressTimer);
      setLongPressTimer(null);
    }
  };

  const handleClick = (event) => {
    if (disabled || loading || isLongPressed) return;

    triggerHapticFeedback('medium');
    
    if (onClick) {
      onClick(event);
    }
  };

  // Mouse handlers for desktop compatibility
  const handleMouseDown = (event) => {
    if (disabled) return;
    
    setIsPressed(true);
    
    if (rippleEffect) {
      createRipple(event);
    }
  };

  const handleMouseUp = () => {
    setIsPressed(false);
  };

  const handleMouseLeave = () => {
    setIsPressed(false);
    
    // Clear long press timer
    if (longPressTimer) {
      clearTimeout(longPressTimer);
      setLongPressTimer(null);
    }
  };

  const buttonClasses = `
    ${getVariantStyles()}
    ${getSizeStyles()}
    ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
    ${isPressed ? 'transform scale-95' : ''}
    ${className}
    relative overflow-hidden select-none
  `;

  return (
    <button
      ref={buttonRef}
      className={buttonClasses}
      disabled={disabled || loading}
      onClick={handleClick}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseLeave}
      {...props}
    >
      {/* Ripple Effects */}
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className="absolute bg-white bg-opacity-30 rounded-full pointer-events-none animate-ping"
          style={{
            left: ripple.x,
            top: ripple.y,
            width: ripple.size,
            height: ripple.size,
            animationDuration: '0.6s'
          }}
        />
      ))}

      {/* Button Content */}
      <div className="relative z-10 flex items-center justify-center">
        {loading ? (
          <div className="flex items-center">
            <svg className="animate-spin -ml-1 mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            Loading...
          </div>
        ) : (
          children
        )}
      </div>

      {/* Long Press Indicator */}
      {longPressAction && isPressed && (
        <div className="absolute inset-0 bg-white bg-opacity-20 rounded-lg">
          <div 
            className="h-full bg-white bg-opacity-30 rounded-lg transition-all"
            style={{
              width: '0%',
              animation: `fillProgress ${longPressDuration}ms linear forwards`
            }}
          />
        </div>
      )}
    </button>
  );
};

// Icon Button variant
export const MobileIconButton = ({
  icon,
  label,
  onClick,
  variant = 'ghost',
  size = 'medium',
  disabled = false,
  badge = null,
  className = '',
  ...props
}) => {
  const getSizeClasses = () => {
    switch (size) {
      case 'small':
        return 'w-8 h-8 text-sm';
      case 'medium':
        return 'w-10 h-10 text-base';
      case 'large':
        return 'w-12 h-12 text-lg';
      case 'xl':
        return 'w-14 h-14 text-xl';
      default:
        return 'w-10 h-10 text-base';
    }
  };

  return (
    <MobileOptimizedButton
      variant={variant}
      size="custom"
      disabled={disabled}
      onClick={onClick}
      className={`${getSizeClasses()} rounded-full relative ${className}`}
      aria-label={label}
      {...props}
    >
      {/* Badge */}
      {badge && (
        <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
          {badge > 99 ? '99+' : badge}
        </div>
      )}
      
      {/* Icon */}
      <span className="block">{icon}</span>
    </MobileOptimizedButton>
  );
};

// Toggle Button variant
export const MobileToggleButton = ({
  children,
  isToggled,
  onToggle,
  toggledVariant = 'primary',
  untoggledVariant = 'outline',
  size = 'medium',
  disabled = false,
  className = '',
  ...props
}) => {
  const handleClick = () => {
    if (onToggle) {
      onToggle(!isToggled);
    }
  };

  return (
    <MobileOptimizedButton
      variant={isToggled ? toggledVariant : untoggledVariant}
      size={size}
      disabled={disabled}
      onClick={handleClick}
      className={className}
      {...props}
    >
      {children}
    </MobileOptimizedButton>
  );
};

// CSS for animations
const animationStyles = `
  @keyframes fillProgress {
    from { width: 0%; }
    to { width: 100%; }
  }
`;

// Inject animation styles
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement('style');
  styleSheet.textContent = animationStyles;
  document.head.appendChild(styleSheet);
}

export default MobileOptimizedButton;

