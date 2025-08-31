import React, { useState, useEffect } from 'react';
import { investmentService } from '../services/investmentService';
import { authService } from '../services/authService';

const InvestmentModal = ({ isOpen, onClose, project }) => {
  const [investmentType, setInvestmentType] = useState('paper');
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isOpen) {
      loadUserData();
    }
  }, [isOpen]);

  const loadUserData = async () => {
    try {
      const currentUser = await authService.getCurrentUser();
      setUser(currentUser);
    } catch (error) {
      console.error('Failed to load user data:', error);
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!amount || parseFloat(amount) <= 0) {
      newErrors.amount = 'Please enter a valid investment amount';
    }
    
    if (investmentType === 'real') {
      if (parseFloat(amount) < 1000) {
        newErrors.amount = 'Minimum real investment is $1,000';
      }
      
      if (!user?.isAccredited) {
        newErrors.accreditation = 'Real investments require accredited investor status';
      }
    }
    
    if (investmentType === 'paper' && parseFloat(amount) > (user?.paperBalance || 0)) {
      newErrors.amount = 'Insufficient paper trading balance';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    try {
      const investmentData = {
        projectId: project.id,
        amount: parseFloat(amount),
        type: investmentType,
        userId: user.id // User ID for tracking
      };

      await investmentService.createInvestment(investmentData);
      
      // Update user account information
      if (investmentType === 'paper') {
        await authService.updateUserBalance(user.id, -parseFloat(amount));
      }
      
      onClose();
      // Show success message or redirect
    } catch (error) {
      console.error('Investment failed:', error);
      setErrors({ submit: 'Investment failed. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen || !project) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Modal Header */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900">
              Invest in {project.name}
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Modal Content */}
        <div className="p-6">
          {/* Project Summary */}
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <div className="flex items-center mb-3">
              <img
                src={project.logo}
                alt={project.name}
                className="w-12 h-12 object-cover rounded-lg mr-3"
              />
              <div>
                <h3 className="font-semibold text-gray-900">{project.name}</h3>
                <p className="text-sm text-gray-600">{project.industry}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-500">Valuation:</span>
                <div className="font-medium">${project.valuation?.toLocaleString()}</div>
              </div>
              <div>
                <span className="text-gray-500">Min Investment:</span>
                <div className="font-medium">${project.minInvestment?.toLocaleString()}</div>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Investment Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Investment Type
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setInvestmentType('paper')}
                  className={`p-4 rounded-lg border-2 text-left transition-colors ${
                    investmentType === 'paper'
                      ? 'border-purple-500 bg-purple-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="font-medium text-gray-900">Paper Trading</div>
                  <div className="text-sm text-gray-600 mt-1">
                    Practice with virtual money
                  </div>
                  <div className="text-xs text-purple-600 mt-2">
                    Balance: ${user?.paperBalance?.toLocaleString() || '0'}
                  </div>
                </button>
                
                <button
                  type="button"
                  onClick={() => setInvestmentType('real')}
                  className={`p-4 rounded-lg border-2 text-left transition-colors ${
                    investmentType === 'real'
                      ? 'border-purple-500 bg-purple-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="font-medium text-gray-900">Real Investment</div>
                  <div className="text-sm text-gray-600 mt-1">
                    Invest actual money
                  </div>
                  <div className="text-xs text-green-600 mt-2">
                    {user?.isAccredited ? '✓ Accredited' : '⚠️ Requires accreditation'}
                  </div>
                </button>
              </div>
            </div>

            {/* Investment Amount */}
            <div>
              <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-2">
                Investment Amount
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="text-gray-500 sm:text-sm">$</span>
                </div>
                <input
                  type="number"
                  id="amount"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className={`block w-full pl-7 pr-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                    errors.amount ? 'border-red-300' : 'border-gray-300'
                  }`}
                  placeholder="0"
                  min="0"
                  step="1"
                />
              </div>
              {errors.amount && (
                <p className="mt-1 text-sm text-red-600">{errors.amount}</p>
              )}
            </div>

            {/* Investment Terms */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-medium text-blue-900 mb-2">Investment Terms</h4>
              <div className="space-y-2 text-sm text-blue-800">
                <div className="flex justify-between">
                  <span>Security Type:</span>
                  <span>{project.securityType || 'SAFE'}</span>
                </div>
                <div className="flex justify-between">
                  <span>Valuation Cap:</span>
                  <span>${project.valuationCap?.toLocaleString() || 'N/A'}</span>
                </div>
                <div className="flex justify-between">
                  <span>Discount Rate:</span>
                  <span>{project.discountRate || '20'}%</span>
                </div>
              </div>
            </div>

            {/* Risk Warning */}
            {investmentType === 'real' && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <h4 className="text-sm font-medium text-yellow-800">Investment Risk Warning</h4>
                    <p className="mt-1 text-sm text-yellow-700">
                      Startup investments are high-risk and illiquid. You may lose your entire investment.
                      Only invest what you can afford to lose.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Error Message */}
            {errors.submit && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <p className="text-sm text-red-600">{errors.submit}</p>
              </div>
            )}

            {errors.accreditation && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <p className="text-sm text-red-600">{errors.accreditation}</p>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex space-x-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {loading ? 'Processing...' : `Invest $${amount || '0'}`}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default InvestmentModal;

