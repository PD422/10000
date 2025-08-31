import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from '../hooks/useTranslation';
import { mockProjects } from '../utils/mockData';

const HomePage = () => {
  const { t } = useTranslation();
  const [featuredProjects, setFeaturedProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFeaturedProjects();
  }, []);

  const loadFeaturedProjects = async () => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Use mock data instead of hardcoded projects
      setFeaturedProjects(mockProjects.slice(0, 3));
      return;
      
      const projects = [
        {
          id: 1,
          name: 'TechFlow AI',
          description: 'Revolutionary AI-powered workflow automation platform transforming enterprise productivity',
          industry: 'AI/ML',
          stage: 'Series A',
          valuation: 50000000,
          fundingGoal: 10000000,
          image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&h=300&fit=crop',
          tags: ['AI', 'Enterprise', 'SaaS'],
          growth: '+150%'
        },
        {
          id: 2,
          name: 'GreenEnergy Solutions',
          description: 'Next-generation renewable energy storage and distribution technology',
          industry: 'CleanTech',
          stage: 'Seed',
          valuation: 25000000,
          fundingGoal: 5000000,
          image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=400&h=300&fit=crop',
          tags: ['CleanTech', 'Energy', 'Sustainability'],
          growth: '+200%'
        },
        {
          id: 3,
          name: 'HealthTech Pro',
          description: 'AI-driven personalized healthcare platform revolutionizing patient care',
          industry: 'HealthTech',
          stage: 'Series B',
          valuation: 100000000,
          fundingGoal: 20000000,
          image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=300&fit=crop',
          tags: ['HealthTech', 'AI', 'Healthcare'],
          growth: '+120%'
        }
      ];
      
      setFeaturedProjects(projects);
    } catch (error) {
      console.error('Failed to load featured projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const coreFeatures = [
    {
      icon: '🎯',
      title: t('home.features.aiMatching'),
      description: 'Advanced AI algorithms match investors with the most suitable projects based on preferences, risk profile, and investment history'
    },
    {
      icon: '📊',
      title: t('home.features.dataAnalytics'),
      description: 'Comprehensive market data, trend analysis, and performance metrics to make informed investment decisions'
    },
    {
      icon: '🤝',
      title: t('home.features.networking'),
      description: 'Connect with top-tier investors, successful entrepreneurs, and industry experts in our exclusive community'
    },
    {
      icon: '🚀',
      title: t('home.features.demoDay'),
      description: 'Participate in exclusive demo day events where promising startups pitch to qualified investors'
    },
    {
      icon: '💼',
      title: t('home.features.portfolio'),
      description: 'Professional portfolio management tools with real-time tracking, analytics, and performance insights'
    },
    {
      icon: '🔒',
      title: t('home.features.security'),
      description: 'Enterprise-grade security with KYC/AML compliance, secure transactions, and data protection'
    }
  ];

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-900 via-purple-800 to-pink-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              {t('home.hero.title')}
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-purple-100 max-w-3xl mx-auto">
              {t('home.hero.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/projects"
                className="bg-white text-purple-900 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors"
              >
                {t('home.hero.exploreProjects')}
              </Link>
              <Link
                to="/market-data"
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-purple-900 transition-colors"
              >
                {t('home.hero.viewMarketData')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Core Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Six Core Features
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive investment ecosystem powered by AI technology, providing professional tools and services for global investors and entrepreneurs
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coreFeatures.map((feature, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-8 hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Featured Projects
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              AI-curated high-potential projects from leading startups and growth companies worldwide
            </p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white rounded-xl shadow-sm animate-pulse">
                  <div className="h-48 bg-gray-200 rounded-t-xl"></div>
                  <div className="p-6">
                    <div className="h-4 bg-gray-200 rounded mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded mb-4 w-3/4"></div>
                    <div className="h-3 bg-gray-200 rounded mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded mb-4 w-1/2"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProjects.map((project) => (
                <div key={project.id} className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-48 object-cover rounded-t-xl"
                  />
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-xl font-semibold text-gray-900">{project.name}</h3>
                      <span className="text-green-600 font-semibold text-sm">{project.growth}</span>
                    </div>
                    <p className="text-gray-600 mb-4 line-clamp-2">{project.description}</p>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {(project.tags || []).map((tag) => (
                        <span key={tag} className="bg-purple-100 text-purple-800 px-2 py-1 rounded-full text-xs font-medium">
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex justify-between items-center text-sm text-gray-500 mb-4">
                      <span>{project.stage}</span>
                      <span>{project.industry}</span>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="text-sm text-gray-500">Valuation</div>
                        <div className="font-semibold">{formatCurrency(project.valuation)}</div>
                      </div>
                      <Link
                        to={`/projects/${project.id}`}
                        className="bg-purple-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors"
                      >
                        Learn More
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Link
              to="/projects"
              className="bg-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors"
            >
              View All Projects
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-pink-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to discover the next unicorn?
          </h2>
          <p className="text-xl mb-8 text-purple-100">
            Join the world's leading investment matching platform and connect with the most promising startups and experienced investors globally
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="bg-white text-purple-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors"
            >
              Register Now
            </Link>
            <Link
              to="/market-data"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-purple-600 transition-colors"
            >
              View Market Data
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;

