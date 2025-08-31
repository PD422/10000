import React, { useState, useRef, useEffect } from 'react';

const SafeButton = ({
  children,
  onClick,
  disabled = false,
  loading = false,
  variant = 'primary',
  size = 'medium',
  debounceMs = 300,
  confirmAction = false,
  confirmMessage = 'Are you sure you want to proceed?',
  className = '',
  ...props
}) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [clickCount, setClickCount] = useState(0);
  const timeoutRef = useRef(null);
  const lastClickRef = useRef(0);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  // Variant styles
  const variantStyles = {
    primary: 'bg-purple-600 text-white hover:bg-purple-700 focus:ring-purple-500',
    secondary: 'bg-gray-600 text-white hover:bg-gray-700 focus:ring-gray-500',
    outline: 'border border-purple-600 text-purple-600 hover:bg-purple-50 focus:ring-purple-500',
    danger: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500',
    success: 'bg-green-600 text-white hover:bg-green-700 focus:ring-green-500',
    ghost: 'text-purple-600 hover:bg-purple-50 focus:ring-purple-500'
  };

  // Size styles
  const sizeStyles = {
    small: 'px-3 py-1.5 text-sm',
    medium: 'px-4 py-2 text-sm',
    large: 'px-6 py-3 text-base'
  };

  // Base styles
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

  // Combine all styles
  const buttonStyles = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  const handleClick = async (e) => {
    e.preventDefault();
    
    // Prevent multiple rapid clicks
    const now = Date.now();
    if (now - lastClickRef.current < debounceMs) {
      return;
    }
    lastClickRef.current = now;

    // Track click count for debugging
    setClickCount(prev => prev + 1);

    // Show confirmation if required
    if (confirmAction && !showConfirm) {
      setShowConfirm(true);
      return;
    }

    // Reset confirmation state
    setShowConfirm(false);

    // Prevent action if disabled or already processing
    if (disabled || loading || isProcessing) {
      return;
    }

    // Set processing state
    setIsProcessing(true);

    try {
      // Execute the onClick handler
      if (onClick) {
        await onClick(e);
      }
    } catch (error) {
      console.error('SafeButton onClick error:', error);
      
      // Report error to monitoring service
      const errorReport = {
        component: 'SafeButton',
        action: 'onClick',
        error: error.message,
        timestamp: new Date().toISOString(),
        clickCount,
        variant,
        size
      };
      console.log('SafeButton Error Report:', errorReport);
    } finally {
      // Reset processing state after a minimum delay
      timeoutRef.current = setTimeout(() => {
        setIsProcessing(false);
      }, 100);
    }
  };

  const handleConfirmCancel = () => {
    setShowConfirm(false);
  };

  const isButtonDisabled = disabled || loading || isProcessing;

  return (
    <>
      <button
        {...props}
        onClick={handleClick}
        disabled={isButtonDisabled}
        className={buttonStyles}
        aria-busy={loading || isProcessing}
        aria-describedby={showConfirm ? 'confirm-dialog' : undefined}
      >
        {/* Loading Spinner */}
        {(loading || isProcessing) && (
          <svg 
            className="animate-spin -ml-1 mr-2 h-4 w-4" 
            fill="none" 
            viewBox="0 0 24 24"
          >
            <circle 
              className="opacity-25" 
              cx="12" 
              cy="12" 
              r="10" 
              stroke="currentColor" 
              strokeWidth="4"
            />
            <path 
              className="opacity-75" 
              fill="currentColor" 
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}
        
        {/* Button Content */}
        <span>
          {loading || isProcessing ? 'Processing...' : children}
        </span>
      </button>

      {/* Confirmation Dialog */}
      {showConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div 
            id="confirm-dialog"
            className="bg-white rounded-lg max-w-sm w-full p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirm-title"
            aria-describedby="confirm-message"
          >
            <div className="text-center">
              <div className="text-4xl mb-4">⚠️</div>
              <h3 id="confirm-title" className="text-lg font-semibold text-gray-900 mb-3">
                Confirm Action
              </h3>
              <p id="confirm-message" className="text-gray-600 mb-6">
                {confirmMessage}
              </p>
              <div className="flex space-x-3">
                <button
                  onClick={handleConfirmCancel}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleClick}
                  className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                >
                  Confirm
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

// Specialized button variants
export const PrimaryButton = (props) => (
  <SafeButton variant="primary" {...props} />
);

export const SecondaryButton = (props) => (
  <SafeButton variant="secondary" {...props} />
);

export const DangerButton = (props) => (
  <SafeButton variant="danger" confirmAction={true} {...props} />
);

export const SuccessButton = (props) => (
  <SafeButton variant="success" {...props} />
);

export const OutlineButton = (props) => (
  <SafeButton variant="outline" {...props} />
);

export const GhostButton = (props) => (
  <SafeButton variant="ghost" {...props} />
);

// Investment-specific safe buttons
export const InvestButton = ({ amount, ...props }) => (
  <SafeButton
    variant="success"
    confirmAction={true}
    confirmMessage={`Are you sure you want to invest $${amount?.toLocaleString() || '0'}?`}
    {...props}
  />
);

export const WithdrawButton = (props) => (
  <SafeButton
    variant="danger"
    confirmAction={true}
    confirmMessage="Are you sure you want to withdraw this investment? This action cannot be undone."
    {...props}
  />
);

export const DeleteButton = (props) => (
  <SafeButton
    variant="danger"
    confirmAction={true}
    confirmMessage="Are you sure you want to delete this item? This action cannot be undone."
    {...props}
  />
);

export default SafeButton;

