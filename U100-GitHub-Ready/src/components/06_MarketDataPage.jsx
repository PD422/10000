import React, { useState, useEffect } from 'react';
import MarketDataCharts from './22_MarketDataCharts';
import { useApp } from '../contexts/AppContext';
import { mockMarketData } from '../utils/mockData';

const MarketDataPage = () => {
  const [marketData, setMarketData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    loadMarketData();
  }, []);

  const loadMarketData = async () => {
    setLoading(true);
    setError(null);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setMarketData(mockMarketData);
    } catch (err) {
      console.error('Failed to load market data:', err);
      setError('Failed to load market data. Please try again.');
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

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading market data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">📊</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Market Data Unavailable</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={loadMarketData}
            className="bg-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-purple-700 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              📊 Market Data & Analytics
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real-time market insights, trends, and analytics for informed investment decisions
            </p>
          </div>
        </div>
      </div>

      {/* Market Overview */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Market Cap</p>
                <p className="text-2xl font-bold text-gray-900">
                  {marketData ? formatCurrency(marketData.totalMarketCap) : '$0'}
                </p>
                <p className="text-sm text-green-600 mt-1">
                  {marketData ? formatPercentage(marketData.marketCapChange) : '+0%'}
                </p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <span className="text-purple-600 text-xl">💰</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Projects</p>
                <p className="text-2xl font-bold text-gray-900">
                  {marketData ? marketData.activeProjects.toLocaleString() : '0'}
                </p>
                <p className="text-sm text-green-600 mt-1">
                  {marketData ? `+${marketData.newProjectsThisMonth}` : '+0'} this month
                </p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <span className="text-blue-600 text-xl">🦄</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Funding</p>
                <p className="text-2xl font-bold text-gray-900">
                  {marketData ? formatCurrency(marketData.totalFunding) : '$0'}
                </p>
                <p className="text-sm text-green-600 mt-1">
                  {marketData ? formatPercentage(marketData.fundingGrowth) : '+0%'}
                </p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <span className="text-green-600 text-xl">📈</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Success Rate</p>
                <p className="text-2xl font-bold text-gray-900">
                  {marketData ? `${marketData.successRate}%` : '0%'}
                </p>
                <p className="text-sm text-green-600 mt-1">
                  {marketData ? formatPercentage(marketData.successRateChange) : '+0%'}
                </p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <span className="text-yellow-600 text-xl">🎯</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-sm mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {[
                { id: 'overview', name: 'Market Overview', icon: '📊' },
                { id: 'trends', name: 'Trends', icon: '📈' },
                { id: 'sectors', name: 'Sectors', icon: '🏢' },
                { id: 'geography', name: 'Geography', icon: '🌍' }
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
              <div className="space-y-8">
                {/* Market Charts */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Market Performance</h3>
                  <MarketDataCharts data={marketData} />
                </div>

                {/* Top Performing Sectors */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Performing Sectors</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {marketData?.topSectors?.map((sector, index) => (
                      <div key={sector.name} className="bg-gray-50 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium text-gray-900">{sector.name}</h4>
                          <span className="text-sm text-green-600 font-medium">
                            {formatPercentage(sector.growth)}
                          </span>
                        </div>
                        <div className="text-sm text-gray-600">
                          {sector.projects} projects • {formatCurrency(sector.totalFunding)} funding
                        </div>
                        <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-purple-600 h-2 rounded-full"
                            style={{ width: `${Math.min(sector.growth * 2, 100)}%` }}
                          ></div>
                        </div>
                      </div>
                    )) || []}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'trends' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Market Trends</h3>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="bg-gray-50 rounded-lg p-6">
                      <h4 className="font-medium text-gray-900 mb-4">Funding Trends</h4>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">Q1 2024</span>
                          <span className="font-medium">$2.5B</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">Q2 2024</span>
                          <span className="font-medium">$3.2B</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">Q3 2024</span>
                          <span className="font-medium">$4.1B</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-gray-50 rounded-lg p-6">
                      <h4 className="font-medium text-gray-900 mb-4">Hot Technologies</h4>
                      <div className="space-y-3">
                        {['AI/ML', 'Blockchain', 'IoT', 'CleanTech', 'HealthTech'].map((tech, index) => (
                          <div key={tech} className="flex justify-between items-center">
                            <span className="text-gray-600">{tech}</span>
                            <div className="flex items-center space-x-2">
                              <div className="w-16 bg-gray-200 rounded-full h-2">
                                <div 
                                  className="bg-purple-600 h-2 rounded-full"
                                  style={{ width: `${100 - index * 15}%` }}
                                ></div>
                              </div>
                              <span className="text-sm font-medium">{100 - index * 15}%</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'sectors' && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Sector Analysis</h3>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sector</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Projects</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total Funding</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Avg Valuation</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Growth</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {marketData?.sectorAnalysis?.map((sector) => (
                        <tr key={sector.name} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <span className="text-2xl mr-3">{sector.icon}</span>
                              <div className="text-sm font-medium text-gray-900">{sector.name}</div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {sector.projects}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {formatCurrency(sector.totalFunding)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {formatCurrency(sector.avgValuation)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`text-sm font-medium ${
                              sector.growth >= 0 ? 'text-green-600' : 'text-red-600'
                            }`}>
                              {formatPercentage(sector.growth)}
                            </span>
                          </td>
                        </tr>
                      )) || []}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'geography' && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Geographic Distribution</h3>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h4 className="font-medium text-gray-900 mb-4">Top Regions</h4>
                    <div className="space-y-4">
                      {marketData?.topRegions?.map((region, index) => (
                        <div key={region.name} className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <span className="text-2xl">{region.flag}</span>
                            <div>
                              <div className="font-medium text-gray-900">{region.name}</div>
                              <div className="text-sm text-gray-500">{region.projects} projects</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-medium text-gray-900">{formatCurrency(region.funding)}</div>
                            <div className="text-sm text-green-600">{formatPercentage(region.growth)}</div>
                          </div>
                        </div>
                      )) || []}
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 rounded-lg p-6 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-4xl mb-2">🗺️</div>
                      <p className="text-gray-600">Interactive world map would be displayed here</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketDataPage;

