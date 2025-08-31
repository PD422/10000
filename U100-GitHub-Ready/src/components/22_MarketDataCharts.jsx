import React, { useState, useEffect } from 'react';

const MarketDataCharts = ({ className = '' }) => {
  const [activeChart, setActiveChart] = useState('market_overview');
  const [timeRange, setTimeRange] = useState('1M');
  const [chartData, setChartData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadChartData();
  }, [activeChart, timeRange]);

  const loadChartData = async () => {
    setLoading(true);
    try {
      // Simulate data loading
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const mockData = generateMockChartData();
      setChartData(mockData);
    } catch (error) {
      console.error('Failed to load chart data:', error);
    } finally {
      setLoading(false);
    }
  };

  const generateMockChartData = () => {
    const periods = timeRange === '1D' ? 24 : timeRange === '1W' ? 7 : timeRange === '1M' ? 30 : timeRange === '3M' ? 90 : 365;
    
    const marketData = [];
    const fundingData = [];
    const valuationData = [];
    
    for (let i = 0; i < periods; i++) {
      const date = new Date(Date.now() - (periods - i) * 24 * 60 * 60 * 1000);
      
      marketData.push({
        date,
        value: 1000 + Math.random() * 500 + i * 2,
        volume: Math.floor(Math.random() * 1000000) + 500000
      });
      
      fundingData.push({
        date,
        amount: Math.floor(Math.random() * 50) + 10,
        deals: Math.floor(Math.random() * 20) + 5
      });
      
      valuationData.push({
        date,
        median: Math.floor(Math.random() * 20) + 30,
        average: Math.floor(Math.random() * 40) + 50
      });
    }

    return {
      marketOverview: {
        totalMarketCap: 2.4e12,
        dailyVolume: 45.6e9,
        activeProjects: 12847,
        newListings: 23,
        topGainers: [
          { name: 'TechFlow AI', symbol: 'TFAI', change: 15.6, price: 245.80 },
          { name: 'GreenEnergy Solutions', symbol: 'GES', change: 12.3, price: 89.45 },
          { name: 'HealthTech Innovations', symbol: 'HTI', change: 9.8, price: 156.20 }
        ],
        topLosers: [
          { name: 'RetailTech Corp', symbol: 'RTC', change: -8.4, price: 67.30 },
          { name: 'CloudStorage Plus', symbol: 'CSP', change: -6.2, price: 123.45 },
          { name: 'Social Media Next', symbol: 'SMN', change: -5.1, price: 78.90 }
        ],
        data: marketData
      },
      fundingTrends: {
        totalFunding: 156.7e9,
        dealCount: 8934,
        averageDeal: 17.5e6,
        topSectors: [
          { sector: 'AI/ML', funding: 45.2e9, deals: 1234, growth: 23.5 },
          { sector: 'FinTech', funding: 38.9e9, deals: 987, growth: 18.2 },
          { sector: 'HealthTech', funding: 29.4e9, deals: 756, growth: 15.8 },
          { sector: 'CleanTech', funding: 22.1e9, deals: 543, growth: 28.9 },
          { sector: 'EdTech', funding: 21.1e9, deals: 432, growth: 12.4 }
        ],
        data: fundingData
      },
      valuationTrends: {
        medianValuation: 45.2e6,
        averageValuation: 78.9e6,
        unicornCount: 1234,
        newUnicorns: 67,
        data: valuationData
      }
    };
  };

  const formatCurrency = (value, compact = false) => {
    if (compact) {
      if (value >= 1e12) return `$${(value / 1e12).toFixed(1)}T`;
      if (value >= 1e9) return `$${(value / 1e9).toFixed(1)}B`;
      if (value >= 1e6) return `$${(value / 1e6).toFixed(1)}M`;
      if (value >= 1e3) return `$${(value / 1e3).toFixed(1)}K`;
      return `$${value.toFixed(0)}`;
    }
    
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  };

  const formatNumber = (value, compact = false) => {
    if (compact) {
      if (value >= 1e9) return `${(value / 1e9).toFixed(1)}B`;
      if (value >= 1e6) return `${(value / 1e6).toFixed(1)}M`;
      if (value >= 1e3) return `${(value / 1e3).toFixed(1)}K`;
      return value.toString();
    }
    
    return new Intl.NumberFormat('en-US').format(value);
  };

  const chartTypes = [
    { id: 'market_overview', name: 'Market Overview', icon: '📊' },
    { id: 'funding_trends', name: 'Funding Trends', icon: '💰' },
    { id: 'valuation_trends', name: 'Valuation Trends', icon: '📈' },
    { id: 'sector_analysis', name: 'Sector Analysis', icon: '🏭' },
    { id: 'geographic', name: 'Geographic', icon: '🌍' }
  ];

  if (loading) {
    return (
      <div className={`bg-white rounded-lg border border-gray-200 p-6 ${className}`}>
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
          <div className="h-64 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-white rounded-lg border border-gray-200 ${className}`}>
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Market Data & Analytics</h2>
            <p className="text-sm text-gray-600 mt-1">
              Real-time market insights and trends
            </p>
          </div>
          
          {/* Time Range Selector */}
          <div className="flex bg-gray-100 rounded-lg p-1">
            {['1D', '1W', '1M', '3M', '1Y'].map((range) => (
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

      {/* Chart Type Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8 px-6 overflow-x-auto">
          {chartTypes.map((chart) => (
            <button
              key={chart.id}
              onClick={() => setActiveChart(chart.id)}
              className={`py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap ${
                activeChart === chart.id
                  ? 'border-purple-500 text-purple-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <span className="mr-2">{chart.icon}</span>
              {chart.name}
            </button>
          ))}
        </nav>
      </div>

      {/* Chart Content */}
      <div className="p-6">
        {activeChart === 'market_overview' && chartData && (
          <div className="space-y-6">
            {/* Key Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg p-4 text-white">
                <div className="text-sm opacity-90">Market Cap</div>
                <div className="text-xl font-bold">{formatCurrency(chartData.marketOverview.totalMarketCap, true)}</div>
                <div className="text-xs opacity-75">Total market value</div>
              </div>
              
              <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-lg p-4 text-white">
                <div className="text-sm opacity-90">Daily Volume</div>
                <div className="text-xl font-bold">{formatCurrency(chartData.marketOverview.dailyVolume, true)}</div>
                <div className="text-xs opacity-75">24h trading volume</div>
              </div>
              
              <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg p-4 text-white">
                <div className="text-sm opacity-90">Active Projects</div>
                <div className="text-xl font-bold">{formatNumber(chartData.marketOverview.activeProjects, true)}</div>
                <div className="text-xs opacity-75">Listed projects</div>
              </div>
              
              <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg p-4 text-white">
                <div className="text-sm opacity-90">New Listings</div>
                <div className="text-xl font-bold">{chartData.marketOverview.newListings}</div>
                <div className="text-xs opacity-75">This week</div>
              </div>
            </div>

            {/* Market Chart Placeholder */}
            <div className="bg-gray-50 rounded-lg p-6 h-64 flex items-center justify-center">
              <div className="text-center">
                <div className="text-4xl mb-2">📈</div>
                <div className="text-gray-600 font-medium">Market Overview Chart</div>
                <div className="text-sm text-gray-500 mt-1">
                  Interactive chart showing market trends over {timeRange}
                </div>
              </div>
            </div>

            {/* Top Gainers & Losers */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">🚀 Top Gainers</h4>
                <div className="space-y-2">
                  {chartData.marketOverview.topGainers.map((stock, index) => (
                    <div key={stock.symbol} className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                      <div>
                        <div className="font-medium text-gray-900">{stock.name}</div>
                        <div className="text-sm text-gray-600">{stock.symbol}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-green-600">+{stock.change}%</div>
                        <div className="text-sm text-gray-600">{formatCurrency(stock.price)}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-3">📉 Top Losers</h4>
                <div className="space-y-2">
                  {chartData.marketOverview.topLosers.map((stock, index) => (
                    <div key={stock.symbol} className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                      <div>
                        <div className="font-medium text-gray-900">{stock.name}</div>
                        <div className="text-sm text-gray-600">{stock.symbol}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-red-600">{stock.change}%</div>
                        <div className="text-sm text-gray-600">{formatCurrency(stock.price)}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeChart === 'funding_trends' && chartData && (
          <div className="space-y-6">
            {/* Funding Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-lg p-4 text-white">
                <div className="text-sm opacity-90">Total Funding</div>
                <div className="text-xl font-bold">{formatCurrency(chartData.fundingTrends.totalFunding, true)}</div>
                <div className="text-xs opacity-75">YTD funding</div>
              </div>
              
              <div className="bg-gradient-to-r from-cyan-500 to-cyan-600 rounded-lg p-4 text-white">
                <div className="text-sm opacity-90">Deal Count</div>
                <div className="text-xl font-bold">{formatNumber(chartData.fundingTrends.dealCount, true)}</div>
                <div className="text-xs opacity-75">Total deals</div>
              </div>
              
              <div className="bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-lg p-4 text-white">
                <div className="text-sm opacity-90">Avg Deal Size</div>
                <div className="text-xl font-bold">{formatCurrency(chartData.fundingTrends.averageDeal, true)}</div>
                <div className="text-xs opacity-75">Per deal</div>
              </div>
              
              <div className="bg-gradient-to-r from-pink-500 to-pink-600 rounded-lg p-4 text-white">
                <div className="text-sm opacity-90">Growth Rate</div>
                <div className="text-xl font-bold">+23.4%</div>
                <div className="text-xs opacity-75">YoY growth</div>
              </div>
            </div>

            {/* Funding Chart Placeholder */}
            <div className="bg-gray-50 rounded-lg p-6 h-64 flex items-center justify-center">
              <div className="text-center">
                <div className="text-4xl mb-2">💰</div>
                <div className="text-gray-600 font-medium">Funding Trends Chart</div>
                <div className="text-sm text-gray-500 mt-1">
                  Funding volume and deal count over {timeRange}
                </div>
              </div>
            </div>

            {/* Top Sectors by Funding */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Top Sectors by Funding</h4>
              <div className="space-y-3">
                {chartData.fundingTrends.topSectors.map((sector, index) => (
                  <div key={sector.sector} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-3">
                        <span className="text-sm font-bold text-purple-600">#{index + 1}</span>
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">{sector.sector}</div>
                        <div className="text-sm text-gray-600">{sector.deals} deals</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-gray-900">{formatCurrency(sector.funding, true)}</div>
                      <div className={`text-sm ${sector.growth >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {sector.growth >= 0 ? '+' : ''}{sector.growth}%
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeChart === 'valuation_trends' && chartData && (
          <div className="space-y-6">
            {/* Valuation Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-gradient-to-r from-violet-500 to-violet-600 rounded-lg p-4 text-white">
                <div className="text-sm opacity-90">Median Valuation</div>
                <div className="text-xl font-bold">{formatCurrency(chartData.valuationTrends.medianValuation, true)}</div>
                <div className="text-xs opacity-75">50th percentile</div>
              </div>
              
              <div className="bg-gradient-to-r from-rose-500 to-rose-600 rounded-lg p-4 text-white">
                <div className="text-sm opacity-90">Average Valuation</div>
                <div className="text-xl font-bold">{formatCurrency(chartData.valuationTrends.averageValuation, true)}</div>
                <div className="text-xs opacity-75">Mean value</div>
              </div>
              
              <div className="bg-gradient-to-r from-amber-500 to-amber-600 rounded-lg p-4 text-white">
                <div className="text-sm opacity-90">Unicorns</div>
                <div className="text-xl font-bold">{formatNumber(chartData.valuationTrends.unicornCount)}</div>
                <div className="text-xs opacity-75">$1B+ valuations</div>
              </div>
              
              <div className="bg-gradient-to-r from-teal-500 to-teal-600 rounded-lg p-4 text-white">
                <div className="text-sm opacity-90">New Unicorns</div>
                <div className="text-xl font-bold">{chartData.valuationTrends.newUnicorns}</div>
                <div className="text-xs opacity-75">This year</div>
              </div>
            </div>

            {/* Valuation Chart Placeholder */}
            <div className="bg-gray-50 rounded-lg p-6 h-64 flex items-center justify-center">
              <div className="text-center">
                <div className="text-4xl mb-2">📈</div>
                <div className="text-gray-600 font-medium">Valuation Trends Chart</div>
                <div className="text-sm text-gray-500 mt-1">
                  Median and average valuations over {timeRange}
                </div>
              </div>
            </div>

            {/* Valuation Distribution */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Valuation Distribution</h4>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {[
                  { range: '$1M - $10M', count: 4567, percentage: 45.2 },
                  { range: '$10M - $50M', count: 2890, percentage: 28.6 },
                  { range: '$50M - $100M', count: 1234, percentage: 12.2 },
                  { range: '$100M - $1B', count: 987, percentage: 9.8 },
                  { range: '$1B+', count: 432, percentage: 4.2 }
                ].map((bucket) => (
                  <div key={bucket.range} className="bg-gray-50 rounded-lg p-4 text-center">
                    <div className="text-lg font-bold text-purple-600 mb-1">{bucket.percentage}%</div>
                    <div className="text-sm font-medium text-gray-900">{bucket.range}</div>
                    <div className="text-xs text-gray-500 mt-1">{formatNumber(bucket.count)} companies</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeChart === 'sector_analysis' && (
          <div className="space-y-6">
            <div className="text-center py-12">
              <div className="text-4xl mb-4">🏭</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Sector Analysis</h3>
              <p className="text-gray-600">
                Detailed sector performance and trends analysis
              </p>
            </div>
          </div>
        )}

        {activeChart === 'geographic' && (
          <div className="space-y-6">
            <div className="text-center py-12">
              <div className="text-4xl mb-4">🌍</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Geographic Analysis</h3>
              <p className="text-gray-600">
                Global investment distribution and regional trends
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MarketDataCharts;

