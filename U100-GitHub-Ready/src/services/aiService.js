// Mock AI analysis service
import { mockProjects } from '../utils/mockData';

export const aiService = {
  async analyzeProject(projectId) {
    // Simulate AI processing time
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const project = mockProjects.find(p => p.id === projectId);
    if (!project) {
      throw new Error('Project not found');
    }
    
    // Mock AI analysis results
    const analysis = {
      overallScore: Math.floor(Math.random() * 30) + 70, // 70-100 score
      marketPotential: {
        score: Math.floor(Math.random() * 20) + 80,
        insights: [
          'Large addressable market with high growth potential',
          'Strong market demand indicators',
          'Favorable competitive landscape'
        ]
      },
      teamStrength: {
        score: Math.floor(Math.random() * 25) + 75,
        insights: [
          'Experienced founding team with relevant background',
          'Strong technical expertise',
          'Previous successful exits'
        ]
      },
      financialHealth: {
        score: Math.floor(Math.random() * 20) + 70,
        insights: [
          'Healthy burn rate and runway',
          'Strong revenue growth trajectory',
          'Efficient capital utilization'
        ]
      },
      technologyAssessment: {
        score: Math.floor(Math.random() * 25) + 75,
        insights: [
          'Innovative technology with clear differentiation',
          'Strong intellectual property portfolio',
          'Scalable technical architecture'
        ]
      },
      riskFactors: [
        {
          type: 'Market Risk',
          level: 'Medium',
          description: 'Competitive market with established players'
        },
        {
          type: 'Execution Risk',
          level: 'Low',
          description: 'Strong team with proven track record'
        },
        {
          type: 'Technology Risk',
          level: 'Low',
          description: 'Mature technology with proven scalability'
        }
      ],
      recommendations: [
        'Strong investment opportunity with high growth potential',
        'Consider strategic partnership opportunities',
        'Monitor competitive landscape developments'
      ],
      comparableCompanies: [
        {
          name: 'Similar Startup A',
          valuation: '$45M',
          stage: 'Series B',
          similarity: 85
        },
        {
          name: 'Similar Startup B',
          valuation: '$32M',
          stage: 'Series A',
          similarity: 78
        }
      ],
      projectedValuation: {
        conservative: project.valuation * 1.5,
        optimistic: project.valuation * 3.2,
        timeframe: '18-24 months'
      }
    };
    
    return analysis;
  },

  async getMarketInsights(industry) {
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const insights = {
      'HealthTech': {
        marketSize: '$350B',
        growthRate: '15.8%',
        keyTrends: ['AI-powered diagnostics', 'Telemedicine growth', 'Personalized medicine'],
        investmentActivity: 'High'
      },
      'FinTech': {
        marketSize: '$127B',
        growthRate: '23.4%',
        keyTrends: ['Digital payments', 'Blockchain adoption', 'Embedded finance'],
        investmentActivity: 'Very High'
      },
      'CleanTech': {
        marketSize: '$280B',
        growthRate: '18.2%',
        keyTrends: ['Renewable energy', 'Energy storage', 'Carbon capture'],
        investmentActivity: 'High'
      }
    };
    
    return insights[industry] || {
      marketSize: '$50B+',
      growthRate: '12%',
      keyTrends: ['Digital transformation', 'Automation', 'Sustainability'],
      investmentActivity: 'Medium'
    };
  },

  async predictROI(projectId, investmentAmount, timeframe) {
    await new Promise(resolve => setTimeout(resolve, 1200));
    
    const baseROI = Math.random() * 200 + 50; // 50-250% base ROI
    const timeMultiplier = timeframe === '1year' ? 0.3 : timeframe === '3years' ? 1 : 1.5;
    
    return {
      conservative: Math.floor(baseROI * 0.6 * timeMultiplier),
      realistic: Math.floor(baseROI * timeMultiplier),
      optimistic: Math.floor(baseROI * 1.4 * timeMultiplier),
      confidence: Math.floor(Math.random() * 30) + 70,
      factors: [
        'Market growth trajectory',
        'Team execution capability',
        'Competitive positioning',
        'Technology scalability'
      ]
    };
  }
};
