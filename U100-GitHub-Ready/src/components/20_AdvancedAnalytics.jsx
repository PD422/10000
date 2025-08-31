import React, { useState, useEffect } from 'react';
import { authService } from '../services/authService';

const AdvancedAnalytics = ({ portfolioData, className = '' }) => {
  const [activeTab, setActiveTab] = useState('performance');
  const [timeRange, setTimeRange] = useState('1M');
  const [analyticsData, setAnalyticsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [insights, setInsights] = useState([]);

  useEffect(() => {
    loadAnalyticsData();
  }, [timeRange, portfolioData]);

  const loadAnalyticsData = async () => {
    setLoading(true);
    try {
      // Simulate analytics data loading
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockData = generateMockAnalytics();
      setAnalyticsData(mockData);
      setInsights(generateInsights(mockData));
    } catch (error) {
      console.error('Failed to load analytics data:', error);
    } finally {
      setLoading(false);
    }
  };

  const generateMockAnalytics = () => {
    const baseValue = 100000;
    const volatility = 0.15;
    const trend = 0.08;
    
    const dataPoints = [];
    const periods = timeRange === '1D' ? 24 : timeRange === '1W' ? 7 : timeRange === '1M' ? 30 : timeRange === '3M' ? 90 : 365;
    
    for (let i = 0; i < periods; i++) {
      const randomChange = (Math.random() - 0.5) * volatility;
      const trendChange = (trend / periods) * i;
      const value = baseValue * (1 + trendChange + randomChange);
      
      dataPoints.push({
        date: new Date(Date.now() - (periods - i) * 24 * 60 * 60 * 1000),
        value: Math.round(value),
        change: i > 0 ? value - dataPoints[i-1]?.value || 0 : 0
      });
    }

    return {
      totalValue: dataPoints[dataPoints.length - 1]?.value || baseValue,
      totalReturn: ((dataPoints[dataPoints.length - 1]?.value || baseValue) - baseValue) / baseValue,
      dataPoints,
      metrics: {
        sharpeRatio: 1.2 + Math.random() * 0.8,
        maxDrawdown: -0.05 - Math.random() * 0.1,
        volatility: 0.12 + Math.random() * 0.08,
        beta: 0.8 + Math.random() * 0.4,
        alpha: 0.02 + Math.random() * 0.03
      },
      sectorAllocation: [
        { sector: 'AI/ML', percentage: 25, value: 25000 },
        { sector: 'FinTech', percentage: 20, value: 20000 },
        { sector: 'HealthTech', percentage: 18, value: 18000 },
        { sector: 'CleanTech', percentage: 15, value: 15000 },
        { sector: 'EdTech', percentage: 12, value: 12000 },
        { sector: 'Other', percentage: 10, value: 10000 }
      ],
      riskMetrics: {
        riskScore: 6.5,
        riskLevel: 'Moderate',
        diversificationScore: 8.2,
        concentrationRisk: 'Low'
      }
    };
  };

  const generateInsights = (data) => {
    const insights = [];
    
    if (data.totalReturn > 0.1) {
      insights.push({
        type: 'positive',
        title: 'Strong Performance',
        description: `Your portfolio has outperformed the market with a ${(data.totalReturn * 100).toFixed(1)}% return.`,
        confidence: 95
      });
    }

    if (data.metrics.sharpeRatio > 1.5) {
      insights.push({
        type: 'positive',
        title: 'Excellent Risk-Adjusted Returns',
        description: `Your Sharpe ratio of ${data.metrics.sharpeRatio.toFixed(2)} indicates superior risk-adjusted performance.`,
        confidence: 90
      });
    }

    if (data.riskMetrics.diversificationScore > 8) {
      insights.push({
        type: 'positive',
        title: 'Well Diversified',
        description: 'Your portfolio shows excellent diversification across sectors and stages.',
        confidence: 88
      });
    }

    if (data.sectorAllocation[0].percentage > 30) {
      insights.push({
        type: 'warning',
        title: 'Sector Concentration',
        description: `Consider reducing exposure to ${data.sectorAllocation[0].sector} (${data.sectorAllocation[0].percentage}% of portfolio).`,
        confidence: 85
      });
    }

    if (Math.abs(data.metrics.maxDrawdown) > 0.15) {
      insights.push({
        type: 'warning',
        title: 'High Drawdown Risk',
        description: `Maximum drawdown of ${(data.metrics.maxDrawdown * 100).toFixed(1)}% suggests higher volatility risk.`,
        confidence: 92
      });
    }

    return insights.slice(0, 5); // Limit to 5 insights
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  };

  const formatPercentage = (value) => {
    return `${(value * 100).toFixed(2)}%`;
  };

  const getInsightIcon = (type) => {
    switch (type) {
      case 'positive': return '✅';
      case 'warning': return '⚠️';
      case 'negative': return '❌';
      default: return '💡';
    }
  };

  const getInsightColor = (type) => {
    switch (type) {
      case 'positive': return 'bg-green-50 border-green-200 text-green-800';
      case 'warning': return 'bg-yellow-50 border-yellow-200 text-yellow-800';
      case 'negative': return 'bg-red-50 border-red-200 text-red-800';
      default: return 'bg-blue-50 border-blue-200 text-blue-800';
    }
  };

  if (loading) {
    return (
      <div className={`bg-white rounded-lg border border-gray-200 p-6 ${className}`}>
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
          <div className="space-y-3">
            <div className="h-4 bg-gray-200 rounded"></div>
            <div className="h-4 bg-gray-200 rounded w-5/6"></div>
            <div className="h-4 bg-gray-200 rounded w-4/6"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!analyticsData) {
    return (
      <div className={`bg-white rounded-lg border border-gray-200 p-6 text-center ${className}`}>
        <div className="text-4xl mb-4">📊</div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Analytics Unavailable</h3>
        <p className="text-gray-600 mb-4">
          Unable to load analytics data. Please try again later.
        </p>
        <button
          onClick={loadAnalyticsData}
          className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className={`bg-white rounded-lg border border-gray-200 ${className}`}>
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Advanced Analytics</h2>
            <p className="text-sm text-gray-600 mt-1">
              Deep insights into your investment performance
            </p>
          </div>
          
          {/* Time Range Selector */}
          <div className="flex bg-gray-100 rounded-lg p-1">
            {['1D', '1W', '1M', '3M', '1Y', 'ALL'].map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                  timeRange === range
                    ? 'bg-white text-purple-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {range}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8 px-6">
          {[
            { id: 'performance', name: 'Performance', icon: '📈' },
            { id: 'risk', name: 'Risk Analysis', icon: '⚖️' },
            { id: 'allocation', name: 'Allocation', icon: '🥧' },
            { id: 'insights', name: 'AI Insights', icon: '🤖' },
            { id: 'benchmarks', name: 'Benchmarks', icon: '📊' }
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

      {/* Tab Content */}
      <div className="p-6">
        {activeTab === 'performance' && (
          <div className="space-y-6">
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-lg p-4 text-white">
                <div className="text-sm opacity-90">Total Value</div>
                <div className="text-2xl font-bold">{formatCurrency(analyticsData.totalValue)}</div>
                <div className="text-sm opacity-90">
                  {analyticsData.totalReturn >= 0 ? '+' : ''}{formatPercentage(analyticsData.totalReturn)}
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg p-4 text-white">
                <div className="text-sm opacity-90">Sharpe Ratio</div>
                <div className="text-2xl font-bold">{analyticsData.metrics.sharpeRatio.toFixed(2)}</div>
                <div className="text-sm opacity-90">Risk-adjusted return</div>
              </div>
              
              <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg p-4 text-white">
                <div className="text-sm opacity-90">Max Drawdown</div>
                <div className="text-2xl font-bold">{formatPercentage(analyticsData.metrics.maxDrawdown)}</div>
                <div className="text-sm opacity-90">Worst decline</div>
              </div>
              
              <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg p-4 text-white">
                <div className="text-sm opacity-90">Volatility</div>
                <div className="text-2xl font-bold">{formatPercentage(analyticsData.metrics.volatility)}</div>
                <div className="text-sm opacity-90">Price variation</div>
              </div>
            </div>

            {/* Performance Chart Placeholder */}
            <div className="bg-gray-50 rounded-lg p-6 h-64 flex items-center justify-center">
              <div className="text-center">
                <div className="text-4xl mb-2">📈</div>
                <div className="text-gray-600">Performance Chart</div>
                <div className="text-sm text-gray-500 mt-1">
                  Interactive chart showing portfolio value over time
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'risk' && (
          <div className="space-y-6">
            {/* Risk Score */}
            <div className="bg-gradient-to-r from-red-500 to-orange-500 rounded-lg p-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold mb-2">Portfolio Risk Score</h3>
                  <p className="opacity-90">
                    Based on volatility, correlation, and concentration analysis
                  </p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold">{analyticsData.riskMetrics.riskScore}/10</div>
                  <div className="text-sm opacity-80 mt-1">{analyticsData.riskMetrics.riskLevel}</div>
                </div>
              </div>
            </div>

            {/* Risk Breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h4 className="font-semibold text-gray-900 mb-4">Risk Factors</h4>
                <div className="space-y-4">
                  {[
                    { name: 'Market Risk', value: 7.2, description: 'Exposure to market volatility' },
                    { name: 'Sector Risk', value: 5.8, description: 'Concentration in specific sectors' },
                    { name: 'Stage Risk', value: 8.1, description: 'Early-stage investment risk' },
                    { name: 'Liquidity Risk', value: 6.5, description: 'Difficulty in selling positions' }
                  ].map((factor) => (
                    <div key={factor.name}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-gray-700">{factor.name}</span>
                        <span className="text-sm text-gray-600">{factor.value}/10</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${
                            factor.value >= 7 ? 'bg-red-500' :
                            factor.value >= 5 ? 'bg-yellow-500' : 'bg-green-500'
                          }`}
                          style={{ width: `${factor.value * 10}%` }}
                        ></div>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">{factor.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-6">
                <h4 className="font-semibold text-gray-900 mb-4">Risk Mitigation</h4>
                <div className="space-y-3">
                  <div className="flex items-start">
                    <div className="text-green-500 mr-2 mt-0.5">✓</div>
                    <div>
                      <div className="text-sm font-medium text-gray-900">Diversification Score: {analyticsData.riskMetrics.diversificationScore}/10</div>
                      <div className="text-xs text-gray-600">Good sector and stage diversification</div>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="text-green-500 mr-2 mt-0.5">✓</div>
                    <div>
                      <div className="text-sm font-medium text-gray-900">Concentration Risk: {analyticsData.riskMetrics.concentrationRisk}</div>
                      <div className="text-xs text-gray-600">No single investment dominates portfolio</div>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="text-yellow-500 mr-2 mt-0.5">⚠</div>
                    <div>
                      <div className="text-sm font-medium text-gray-900">Recommendation</div>
                      <div className="text-xs text-gray-600">Consider adding more mature-stage investments</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'allocation' && (
          <div className="space-y-6">
            {/* Sector Allocation */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Sector Allocation</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  {analyticsData.sectorAllocation.map((sector) => (
                    <div key={sector.sector} className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div 
                          className="w-4 h-4 rounded-full mr-3"
                          style={{ backgroundColor: `hsl(${sector.sector.length * 30}, 70%, 50%)` }}
                        ></div>
                        <span className="text-sm font-medium text-gray-700">{sector.sector}</span>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-semibold text-gray-900">{sector.percentage}%</div>
                        <div className="text-xs text-gray-500">{formatCurrency(sector.value)}</div>
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* Pie Chart Placeholder */}
                <div className="bg-gray-50 rounded-lg p-6 h-64 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-4xl mb-2">🥧</div>
                    <div className="text-gray-600">Sector Allocation Chart</div>
                    <div className="text-sm text-gray-500 mt-1">
                      Visual representation of portfolio allocation
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Stage Allocation */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Investment Stage Allocation</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { stage: 'Pre-Seed', percentage: 15, amount: 15000 },
                  { stage: 'Seed', percentage: 35, amount: 35000 },
                  { stage: 'Series A', percentage: 30, amount: 30000 },
                  { stage: 'Series B+', percentage: 20, amount: 20000 }
                ].map((stage) => (
                  <div key={stage.stage} className="bg-gray-50 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-purple-600 mb-1">{stage.percentage}%</div>
                    <div className="text-sm font-medium text-gray-900">{stage.stage}</div>
                    <div className="text-xs text-gray-500 mt-1">{formatCurrency(stage.amount)}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'insights' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">AI-Generated Insights</h3>
              <button
                onClick={loadAnalyticsData}
                className="text-sm text-purple-600 hover:text-purple-700 flex items-center"
              >
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Refresh Insights
              </button>
            </div>

            {insights.map((insight, index) => (
              <div key={index} className={`border rounded-lg p-4 ${getInsightColor(insight.type)}`}>
                <div className="flex items-start">
                  <div className="text-lg mr-3 mt-0.5">{getInsightIcon(insight.type)}</div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold">{insight.title}</h4>
                      <span className="text-xs bg-white bg-opacity-50 px-2 py-1 rounded">
                        {insight.confidence}% confidence
                      </span>
                    </div>
                    <p className="text-sm">{insight.description}</p>
                  </div>
                </div>
              </div>
            ))}

            {insights.length === 0 && (
              <div className="text-center py-8">
                <div className="text-4xl mb-4">🤖</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No Insights Available</h3>
                <p className="text-gray-600">
                  AI insights will appear as your portfolio grows and develops patterns.
                </p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'benchmarks' && (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900">Benchmark Comparison</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { name: 'S&P 500', return: 0.12, yourReturn: analyticsData.totalReturn, color: 'blue' },
                { name: 'NASDAQ', return: 0.15, yourReturn: analyticsData.totalReturn, color: 'green' },
                { name: 'Startup Index', return: 0.25, yourReturn: analyticsData.totalReturn, color: 'purple' }
              ].map((benchmark) => (
                <div key={benchmark.name} className="bg-gray-50 rounded-lg p-4">
                  <div className="text-sm font-medium text-gray-900 mb-3">{benchmark.name}</div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Benchmark</span>
                      <span className={`font-medium ${benchmark.return >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {formatPercentage(benchmark.return)}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Your Portfolio</span>
                      <span className={`font-medium ${benchmark.yourReturn >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {formatPercentage(benchmark.yourReturn)}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Difference</span>
                      <span className={`font-bold ${
                        benchmark.yourReturn - benchmark.return >= 0 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {benchmark.yourReturn - benchmark.return >= 0 ? '+' : ''}
                        {formatPercentage(benchmark.yourReturn - benchmark.return)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdvancedAnalytics;

