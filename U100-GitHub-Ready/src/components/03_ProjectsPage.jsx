import React, { useState, useEffect, useCallback } from 'react';
import InvestmentModal from './11_InvestmentModal';
import AIAnalysisModal from './12_AIAnalysisModal';
import { mockProjects } from '../utils/mockData';

const ProjectsPage = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isInvestmentModalOpen, setIsInvestmentModalOpen] = useState(false);
  const [isAIAnalysisModalOpen, setIsAIAnalysisModalOpen] = useState(false);
  const [filters, setFilters] = useState({
    industry: '',
    stage: '',
    minValuation: '',
    maxValuation: '',
    search: ''
  });

  useEffect(() => {
    loadProjects();
  }, [loadProjects, filters]);

  const loadProjects = useCallback(async () => {
    setLoading(true);
    try {
      // Simulate API call with filters
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Use imported mock data
      setProjects(mockProjects);
      setLoading(false);
      return;
      
      const allProjects = [
        {
          id: 1,
          name: 'TechFlow AI',
          description: 'Revolutionary AI-powered workflow automation platform transforming enterprise productivity with advanced machine learning algorithms and intelligent process optimization.',
          industry: 'AI/ML',
          stage: 'Series A',
          valuation: 50000000,
          fundingGoal: 10000000,
          raised: 7500000,
          image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&h=300&fit=crop',
          tags: ['AI', 'Enterprise', 'SaaS', 'Automation'],
          growth: '+150%',
          location: 'San Francisco, CA',
          founded: 2021,
          employees: '50-100',
          revenue: '$2.5M ARR',
          investors: ['Sequoia Capital', 'Andreessen Horowitz'],
          aiScore: 8.7
        },
        {
          id: 2,
          name: 'GreenEnergy Solutions',
          description: 'Next-generation renewable energy storage and distribution technology revolutionizing the clean energy sector with breakthrough battery technology.',
          industry: 'CleanTech',
          stage: 'Seed',
          valuation: 25000000,
          fundingGoal: 5000000,
          raised: 3200000,
          image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=400&h=300&fit=crop',
          tags: ['CleanTech', 'Energy', 'Sustainability', 'Hardware'],
          growth: '+200%',
          location: 'Austin, TX',
          founded: 2022,
          employees: '20-50',
          revenue: '$800K ARR',
          investors: ['Tesla Ventures', 'Energy Impact Partners'],
          aiScore: 9.1
        },
        {
          id: 3,
          name: 'HealthTech Pro',
          description: 'AI-driven personalized healthcare platform revolutionizing patient care through predictive analytics and precision medicine solutions.',
          industry: 'HealthTech',
          stage: 'Series B',
          valuation: 100000000,
          fundingGoal: 20000000,
          raised: 15000000,
          image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=300&fit=crop',
          tags: ['HealthTech', 'AI', 'Healthcare', 'Biotech'],
          growth: '+120%',
          location: 'Boston, MA',
          founded: 2020,
          employees: '100-200',
          revenue: '$5.2M ARR',
          investors: ['GV', 'Kleiner Perkins', 'Johnson & Johnson Innovation'],
          aiScore: 8.9
        },
        {
          id: 4,
          name: 'FinanceFlow',
          description: 'Blockchain-based financial services platform providing decentralized lending and investment solutions for the next generation of finance.',
          industry: 'FinTech',
          stage: 'Series A',
          valuation: 75000000,
          fundingGoal: 15000000,
          raised: 12000000,
          image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=300&fit=crop',
          tags: ['FinTech', 'Blockchain', 'DeFi', 'Lending'],
          growth: '+180%',
          location: 'New York, NY',
          founded: 2021,
          employees: '75-100',
          revenue: '$3.8M ARR',
          investors: ['Coinbase Ventures', 'Paradigm'],
          aiScore: 8.5
        },
        {
          id: 5,
          name: 'EduTech Innovation',
          description: 'Personalized learning platform using AI to adapt educational content to individual student needs and learning styles.',
          industry: 'EdTech',
          stage: 'Seed',
          valuation: 30000000,
          fundingGoal: 8000000,
          raised: 5500000,
          image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=300&fit=crop',
          tags: ['EdTech', 'AI', 'Education', 'Personalization'],
          growth: '+160%',
          location: 'Seattle, WA',
          founded: 2022,
          employees: '30-50',
          revenue: '$1.2M ARR',
          investors: ['Reach Capital', 'GSV Ventures'],
          aiScore: 8.3
        },
        {
          id: 6,
          name: 'SpaceTech Dynamics',
          description: 'Advanced satellite technology and space exploration solutions for commercial and government applications.',
          industry: 'SpaceTech',
          stage: 'Series A',
          valuation: 120000000,
          fundingGoal: 25000000,
          raised: 18000000,
          image: 'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=400&h=300&fit=crop',
          tags: ['SpaceTech', 'Satellites', 'Aerospace', 'Defense'],
          growth: '+140%',
          location: 'Los Angeles, CA',
          founded: 2020,
          employees: '150-200',
          revenue: '$8.5M ARR',
          investors: ['SpaceX Ventures', 'Lockheed Martin Ventures'],
          aiScore: 9.2
        }
      ];

      // Apply filters
      let filteredProjects = allProjects;
      
      if (filters.industry) {
        filteredProjects = filteredProjects.filter(p => p.industry === filters.industry);
      }
      
      if (filters.stage) {
        filteredProjects = filteredProjects.filter(p => p.stage === filters.stage);
      }
      
      if (filters.search) {
        filteredProjects = filteredProjects.filter(p => 
          p.name.toLowerCase().includes(filters.search.toLowerCase()) ||
          p.description.toLowerCase().includes(filters.search.toLowerCase()) ||
          p.tags.some(tag => tag.toLowerCase().includes(filters.search.toLowerCase()))
        );
      }
      
      setProjects(filteredProjects);
    } catch (error) {
      console.error('Failed to load projects:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleInvestClick = (project) => {
    setSelectedProject(project);
    setIsInvestmentModalOpen(true);
  };

  const handleAIAnalysisClick = (project) => {
    setSelectedProject(project);
    setIsAIAnalysisModalOpen(true);
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const calculateFundingProgress = (raised, goal) => {
    return Math.min((raised / goal) * 100, 100);
  };

  const industries = ['AI/ML', 'FinTech', 'HealthTech', 'CleanTech', 'EdTech', 'SpaceTech'];
  const stages = ['Pre-Seed', 'Seed', 'Series A', 'Series B', 'Series C+'];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              🦄 Project Discovery
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover the next unicorn, featuring the world's most promising innovative projects
            </p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
              <input
                type="text"
                placeholder="Search projects..."
                value={filters.search}
                onChange={(e) => setFilters({...filters, search: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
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
              <label className="block text-sm font-medium text-gray-700 mb-2">Min Valuation</label>
              <select
                value={filters.minValuation}
                onChange={(e) => setFilters({...filters, minValuation: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="">No Minimum</option>
                <option value="10000000">$10M+</option>
                <option value="50000000">$50M+</option>
                <option value="100000000">$100M+</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Max Valuation</label>
              <select
                value={filters.maxValuation}
                onChange={(e) => setFilters({...filters, maxValuation: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="">No Maximum</option>
                <option value="50000000">Under $50M</option>
                <option value="100000000">Under $100M</option>
                <option value="500000000">Under $500M</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-white rounded-xl shadow-sm animate-pulse">
                <div className="h-48 bg-gray-200 rounded-t-xl"></div>
                <div className="p-6">
                  <div className="h-4 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded mb-4 w-3/4"></div>
                  <div className="h-3 bg-gray-200 rounded mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded mb-4 w-1/2"></div>
                  <div className="h-8 bg-gray-200 rounded"></div>
                </div>
              </div>
            ))}
          </div>
        ) : projects.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No projects found</h3>
            <p className="text-gray-600">Try adjusting your filters to see more results.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div key={project.id} className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-48 object-cover rounded-t-xl"
                />
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-semibold text-gray-900">{project.name}</h3>
                    <div className="flex items-center space-x-1">
                      <span className="text-yellow-500">⭐</span>
                      <span className="text-sm font-medium text-gray-700">{project.aiScore}</span>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 mb-4 line-clamp-3">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="bg-purple-100 text-purple-800 px-2 py-1 rounded-full text-xs font-medium">
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 3 && (
                      <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs font-medium">
                        +{project.tags.length - 3}
                      </span>
                    )}
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                    <div>
                      <span className="text-gray-500">Stage:</span>
                      <div className="font-medium">{project.stage}</div>
                    </div>
                    <div>
                      <span className="text-gray-500">Industry:</span>
                      <div className="font-medium">{project.industry}</div>
                    </div>
                    <div>
                      <span className="text-gray-500">Valuation:</span>
                      <div className="font-medium">{formatCurrency(project.valuation)}</div>
                    </div>
                    <div>
                      <span className="text-gray-500">Revenue:</span>
                      <div className="font-medium">{project.revenue}</div>
                    </div>
                  </div>
                  
                  {/* Funding Progress */}
                  <div className="mb-4">
                    <div className="flex justify-between text-sm text-gray-600 mb-1">
                      <span>Funding Progress</span>
                      <span>{Math.round(calculateFundingProgress(project.raised, project.fundingGoal))}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-purple-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${calculateFundingProgress(project.raised, project.fundingGoal)}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>{formatCurrency(project.raised)} raised</span>
                      <span>{formatCurrency(project.fundingGoal)} goal</span>
                    </div>
                  </div>
                  
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleInvestClick(project)}
                      className="flex-1 bg-purple-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors"
                    >
                      Invest
                    </button>
                    <button
                      onClick={() => handleAIAnalysisClick(project)}
                      className="flex-1 border border-purple-600 text-purple-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-purple-50 transition-colors"
                    >
                      AI Analysis
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Investment Modal */}
      <InvestmentModal
        isOpen={isInvestmentModalOpen}
        onClose={() => setIsInvestmentModalOpen(false)}
        project={selectedProject}
      />

      {/* AI Analysis Modal */}
      <AIAnalysisModal
        isOpen={isAIAnalysisModalOpen}
        onClose={() => setIsAIAnalysisModalOpen(false)}
        project={selectedProject}
        analysisType="evaluation"
      />
    </div>
  );
};

export default ProjectsPage;

