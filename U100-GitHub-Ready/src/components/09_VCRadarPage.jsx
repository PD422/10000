import React, { useState, useEffect } from 'react';
import VCMatchingModal from './13_VCMatchingModal';
import { useApp } from '../contexts/AppContext';
import { mockVCFirms } from '../utils/mockData';

const VCRadarPage = () => {
  const [vcs, setVCs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedVC, setSelectedVC] = useState(null);
  const [isMatchingModalOpen, setIsMatchingModalOpen] = useState(false);
  const [filters, setFilters] = useState({
    stage: '',
    industry: '',
    location: '',
    checkSize: '',
    search: ''
  });

  useEffect(() => {
    loadVCs();
  }, [filters]);

  const loadVCs = async () => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setVCs(mockVCFirms);
    } catch (error) {
      console.error('Failed to load VCs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleMatchClick = (vc) => {
    setSelectedVC(vc);
    setIsMatchingModalOpen(true);
  };

  const formatCurrency = (value) => {
    if (value >= 1000000) {
      return `$${(value / 1000000).toFixed(1)}M`;
    } else if (value >= 1000) {
      return `$${(value / 1000).toFixed(0)}K`;
    }
    return `$${value}`;
  };

  const stages = ['Pre-Seed', 'Seed', 'Series A', 'Series B', 'Series C+'];
  const industries = ['AI/ML', 'FinTech', 'HealthTech', 'CleanTech', 'EdTech', 'SpaceTech'];
  const locations = ['San Francisco', 'New York', 'Boston', 'Austin', 'Seattle', 'Los Angeles'];
  const checkSizes = ['Under $100K', '$100K-$500K', '$500K-$1M', '$1M-$5M', '$5M+'];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              🎯 VC Radar
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover and connect with venture capital firms that align with your startup's stage, industry, and funding needs
            </p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
              <input
                type="text"
                placeholder="Search VCs..."
                value={filters.search}
                onChange={(e) => setFilters({...filters, search: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Stage</label>
              <select
                value={filters.stage}
                onChange={(e) => setFilters({...filters, stage: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="">All Stages</option>
                {stages.map(stage => (
                  <option key={stage} value={stage}>{stage}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Industry</label>
              <select
                value={filters.industry}
                onChange={(e) => setFilters({...filters, industry: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="">All Industries</option>
                {industries.map(industry => (
                  <option key={industry} value={industry}>{industry}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
              <select
                value={filters.location}
                onChange={(e) => setFilters({...filters, location: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="">All Locations</option>
                {locations.map(location => (
                  <option key={location} value={location}>{location}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Check Size</label>
              <select
                value={filters.checkSize}
                onChange={(e) => setFilters({...filters, checkSize: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="">All Sizes</option>
                {checkSizes.map(size => (
                  <option key={size} value={size}>{size}</option>
                ))}
              </select>
            </div>
            
            <div className="flex items-end">
              <button
                onClick={() => setFilters({ stage: '', industry: '', location: '', checkSize: '', search: '' })}
                className="w-full border border-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-50 transition-colors"
              >
                Clear Filters
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* VC Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-white rounded-xl shadow-sm animate-pulse">
                <div className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-16 h-16 bg-gray-200 rounded-lg mr-4"></div>
                    <div className="flex-1">
                      <div className="h-4 bg-gray-200 rounded mb-2"></div>
                      <div className="h-3 bg-gray-200 rounded w-3/4"></div>
                    </div>
                  </div>
                  <div className="space-y-2 mb-4">
                    <div className="h-3 bg-gray-200 rounded"></div>
                    <div className="h-3 bg-gray-200 rounded w-5/6"></div>
                  </div>
                  <div className="h-8 bg-gray-200 rounded"></div>
                </div>
              </div>
            ))}
          </div>
        ) : vcs.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No VCs found</h3>
            <p className="text-gray-600">Try adjusting your filters to see more results.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {vcs.map((vc) => (
              <div key={vc.id} className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow">
                <div className="p-6">
                  <div className="flex items-center mb-4">
                    <img
                      src={vc.logo}
                      alt={vc.name}
                      className="w-16 h-16 object-contain rounded-lg mr-4"
                    />
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-900">{vc.name}</h3>
                      <p className="text-gray-600">{vc.location}</p>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 mb-4 line-clamp-3">{vc.description}</p>
                  
                  <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                    <div>
                      <span className="text-gray-500">AUM:</span>
                      <div className="font-medium">{formatCurrency(vc.aum)}</div>
                    </div>
                    <div>
                      <span className="text-gray-500">Check Size:</span>
                      <div className="font-medium">{vc.checkSizeRange}</div>
                    </div>
                    <div>
                      <span className="text-gray-500">Portfolio:</span>
                      <div className="font-medium">{vc.portfolioCount} companies</div>
                    </div>
                    <div>
                      <span className="text-gray-500">Stage Focus:</span>
                      <div className="font-medium">{vc.stageFocus.join(', ')}</div>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <div className="text-sm text-gray-500 mb-2">Industry Focus</div>
                    <div className="flex flex-wrap gap-2">
                      {vc.industryFocus.slice(0, 3).map((industry) => (
                        <span key={industry} className="bg-purple-100 text-purple-800 px-2 py-1 rounded-full text-xs font-medium">
                          {industry}
                        </span>
                      ))}
                      {vc.industryFocus.length > 3 && (
                        <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs font-medium">
                          +{vc.industryFocus.length - 3}
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <div className="text-sm text-gray-500 mb-2">Notable Investments</div>
                    <div className="text-sm text-gray-700">
                      {vc.notableInvestments.slice(0, 3).join(', ')}
                      {vc.notableInvestments.length > 3 && '...'}
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <div className="flex items-center">
                        <span className="text-green-500 mr-1">●</span>
                        {vc.responseRate}% response rate
                      </div>
                      <div className="flex items-center">
                        <span className="text-yellow-500 mr-1">⭐</span>
                        {vc.rating}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleMatchClick(vc)}
                      className="flex-1 bg-purple-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors"
                    >
                      Get Matched
                    </button>
                    <button className="flex-1 border border-purple-600 text-purple-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-purple-50 transition-colors">
                      View Profile
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* VC Matching Modal */}
      <VCMatchingModal
        isOpen={isMatchingModalOpen}
        onClose={() => setIsMatchingModalOpen(false)}
        vc={selectedVC}
      />
    </div>
  );
};

export default VCRadarPage;

