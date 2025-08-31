import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import EmptyState from './15_EmptyState';
import { useApp } from '../contexts/AppContext';
import { mockPortfolio } from '../utils/mockData';

const PortfolioPage = () => {
  const [user, setUser] = useState(null);
  const [portfolio, setPortfolio] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const navigate = useNavigate();

  useEffect(() => {
    loadPortfolioData();
  }, []);

  const loadPortfolioData = async () => {
    try {
            // Mock user check - replace with real auth
      const mockUser = { id: 1, name: 'John Doe', email: 'john@example.com' };
      setUser(mockUser);
      
      // Simulate portfolio data loading
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const portfolioData = {
        totalValue: mockPortfolio.reduce((sum, item) => sum + item.currentValue, 0),
        totalInvested: mockPortfolio.reduce((sum, item) => sum + item.investmentAmount, 0),
        totalReturn: 0, // Will be calculated
        returnPercentage: 0, // Will be calculated
        investments: mockPortfolio
      };
      
      // Calculate returns
      portfolioData.totalReturn = portfolioData.totalValue - portfolioData.totalInvested;
      portfolioData.returnPercentage = (portfolioData.totalReturn / portfolioData.totalInvested) * 100;
      
      const oldPortfolioData = {
        totalValue: 125000,
        totalInvested: 100000,
        totalReturn: 25000,
        returnPercentage: 25.0,
        oldInvestments: [
          {
            id: 1,
            projectName: 'TechFlow AI',
            investmentAmount: 25000,
            currentValue: 32500,
            shares: 0.05,
            investmentDate: '2024-01-15',
            status: 'active',
            growth: '+30%',
            industry: 'AI/ML'
          },
          {
            id: 2,
            projectName: 'GreenEnergy Solutions',
            investmentAmount: 15000,
            currentValue: 18000,
            shares: 0.06,
            investmentDate: '2024-02-20',
            status: 'active',
            growth: '+20%',
            industry: 'CleanTech'
          },
          {
            id: 3,
            projectName: 'HealthTech Pro',
            investmentAmount: 35000,
            currentValue: 42000,
            shares: 0.035,
            investmentDate: '2024-01-10',
            status: 'active',
            growth: '+20%',
            industry: 'HealthTech'
          },
          {
            id: 4,
            projectName: 'FinanceFlow',
            investmentAmount: 25000,
            currentValue: 33000,
            shares: 0.033,
            investmentDate: '2024-03-05',
            status: 'active',
            growth: '+32%',
            industry: 'FinTech'
          }
        ],
        recentActivity: [
          {
            id: 1,
            type: 'investment',
            description: 'Invested $25,000 in FinanceFlow',
            date: '2024-03-05',
            amount: 25000
          },
          {
            id: 2,
            type: 'valuation_update',
            description: 'TechFlow AI valuation increased by 15%',
            date: '2024-03-01',
            amount: 3750
          },
          {
            id: 3,
            type: 'dividend',
            description: 'Received dividend from HealthTech Pro',
            date: '2024-02-28',
            amount: 1200
          }
        ],
        performanceData: {
          monthlyReturns: [2.5, 3.1, -1.2, 4.8, 2.3, 5.2, 1.8, 3.4, 2.9, 4.1, 3.7, 2.8],
          benchmarkReturns: [1.8, 2.2, -0.8, 3.2, 1.9, 3.8, 1.2, 2.6, 2.1, 3.0, 2.8, 2.1]
        }
      };
      
      setPortfolio(portfolioData);
    } catch (error) {
      console.error('Failed to load portfolio data:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatPercentage = (value) => {
    return `${value >= 0 ? '+' : ''}${value.toFixed(1)}%`;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50">
        <EmptyState
          icon="🔐"
          title="Authentication Required"
          description="Please log in to view your investment portfolio."
          actionText="Log In"
          onAction={() => navigate('/')}
        />
      </div>
    );
  }

  if (!portfolio || portfolio.investments.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <EmptyState
          icon="💼"
          title="Start Your Investment Journey"
          description="You haven't made any investments yet. Discover promising projects and start building your portfolio today."
          actionText="Explore Projects"
          onAction={() => navigate('/projects')}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Investment Portfolio</h1>
              <p className="text-gray-600 mt-1">Track your investments and portfolio performance</p>
            </div>
            <button
              onClick={() => navigate('/projects')}
              className="bg-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-purple-700 transition-colors"
            >
              New Investment
            </button>
          </div>
        </div>
      </div>

      {/* Portfolio Summary */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Portfolio Value</p>
                <p className="text-2xl font-bold text-gray-900">{formatCurrency(portfolio.totalValue)}</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <span className="text-purple-600 text-xl">💼</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Invested</p>
                <p className="text-2xl font-bold text-gray-900">{formatCurrency(portfolio.totalInvested)}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <span className="text-blue-600 text-xl">💰</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Return</p>
                <p className="text-2xl font-bold text-green-600">{formatCurrency(portfolio.totalReturn)}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <span className="text-green-600 text-xl">📈</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Return Percentage</p>
                <p className="text-2xl font-bold text-green-600">{formatPercentage(portfolio.returnPercentage)}</p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <span className="text-yellow-600 text-xl">⚡</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-sm mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {[
                { id: 'overview', name: 'Overview', icon: '📊' },
                { id: 'investments', name: 'Investments', icon: '💼' },
                { id: 'performance', name: 'Performance', icon: '📈' },
                { id: 'activity', name: 'Activity', icon: '📋' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-purple-500 text-purple-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <span className="mr-2">{tab.icon}</span>
                  {tab.name}
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Portfolio Allocation</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      {portfolio.investments.map((investment) => (
                        <div key={investment.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center space-x-3">
                            <div className="w-3 h-3 bg-purple-600 rounded-full"></div>
                            <span className="font-medium text-gray-900">{investment.projectName}</span>
                          </div>
                          <div className="text-right">
                            <div className="font-semibold text-gray-900">{formatCurrency(investment.currentValue)}</div>
                            <div className="text-sm text-gray-500">{((investment.currentValue / portfolio.totalValue) * 100).toFixed(1)}%</div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4 flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-4xl mb-2">📊</div>
                        <p className="text-gray-600">Portfolio visualization chart would be displayed here</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'investments' && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Investments</h3>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Project</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Investment</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Current Value</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Return</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Shares</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {portfolio.investments.map((investment) => (
                        <tr key={investment.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div>
                              <div className="text-sm font-medium text-gray-900">{investment.projectName}</div>
                              <div className="text-sm text-gray-500">{investment.industry}</div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {formatCurrency(investment.investmentAmount)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {formatCurrency(investment.currentValue)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="text-sm font-medium text-green-600">{investment.growth}</span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {(investment.shares * 100).toFixed(2)}%
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {formatDate(investment.investmentDate)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'performance' && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Analysis</h3>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h4 className="font-medium text-gray-900 mb-4">Monthly Returns</h4>
                    <div className="space-y-2">
                      {portfolio.performanceData.monthlyReturns.slice(-6).map((return_, index) => (
                        <div key={index} className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">
                            {new Date(2024, new Date().getMonth() - 5 + index).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                          </span>
                          <span className={`text-sm font-medium ${return_ >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {formatPercentage(return_)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h4 className="font-medium text-gray-900 mb-4">Key Metrics</h4>
                    <div className="space-y-4">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Average Monthly Return</span>
                        <span className="font-medium text-green-600">+3.2%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Best Month</span>
                        <span className="font-medium text-green-600">+5.2%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Volatility</span>
                        <span className="font-medium text-gray-900">12.5%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Sharpe Ratio</span>
                        <span className="font-medium text-gray-900">1.85</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'activity' && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
                {portfolio.recentActivity.length === 0 ? (
                  <div className="text-center py-8">
                    <div className="text-4xl mb-2">📋</div>
                    <p className="text-gray-600">No recent activity records</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {portfolio.recentActivity.map((activity) => (
                      <div key={activity.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            activity.type === 'investment' ? 'bg-purple-100' :
                            activity.type === 'valuation_update' ? 'bg-blue-100' :
                            'bg-green-100'
                          }`}>
                            <span className="text-lg">
                              {activity.type === 'investment' ? '💰' :
                               activity.type === 'valuation_update' ? '📈' :
                               '💵'}
                            </span>
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{activity.description}</p>
                            <p className="text-sm text-gray-500">{formatDate(activity.date)}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className={`font-semibold ${
                            activity.type === 'investment' ? 'text-purple-600' : 'text-green-600'
                          }`}>
                            {activity.type === 'investment' ? '-' : '+'}{formatCurrency(activity.amount)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortfolioPage;

