// Mock investment service
import { mockProjects } from '../utils/mockData';

export const investmentService = {
  async makeInvestment(projectId, amount, investorData) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const project = mockProjects.find(p => p.id === projectId);
    if (!project) {
      throw new Error('Project not found');
    }
    
    // Mock successful investment
    const investment = {
      id: Date.now(),
      projectId,
      projectName: project.name,
      amount,
      investorData,
      timestamp: new Date().toISOString(),
      status: 'confirmed',
      transactionId: `TXN${Date.now()}`,
      shares: (amount / project.valuation) * 100, // Simple share calculation
      expectedReturn: amount * 1.5 // Mock 50% expected return
    };
    
    return {
      success: true,
      investment,
      message: 'Investment processed successfully!'
    };
  },

  async getInvestmentHistory(userId) {
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Mock investment history
    return [
      {
        id: 1,
        projectName: 'EcoTech Solutions',
        amount: 25000,
        date: '2024-01-15',
        status: 'active',
        currentValue: 32000,
        roi: 28
      },
      {
        id: 2,
        projectName: 'HealthAI Diagnostics',
        amount: 50000,
        date: '2023-11-20',
        status: 'active',
        currentValue: 75000,
        roi: 50
      }
    ];
  },

  async validateInvestment(projectId, amount) {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const project = mockProjects.find(p => p.id === projectId);
    if (!project) {
      return { valid: false, error: 'Project not found' };
    }
    
    if (amount < 1000) {
      return { valid: false, error: 'Minimum investment amount is $1,000' };
    }
    
    if (amount > (project.fundingGoal - project.currentFunding)) {
      return { valid: false, error: 'Investment amount exceeds remaining funding goal' };
    }
    
    return { valid: true };
  },

  async getProjectFinancials(projectId) {
    await new Promise(resolve => setTimeout(resolve, 600));
    
    const project = mockProjects.find(p => p.id === projectId);
    if (!project) {
      throw new Error('Project not found');
    }
    
    return {
      ...project.financials,
      projectedGrowth: [
        { year: 2024, revenue: project.financials.revenue * 1.5 },
        { year: 2025, revenue: project.financials.revenue * 2.2 },
        { year: 2026, revenue: project.financials.revenue * 3.5 }
      ],
      riskFactors: project.risks,
      marketSize: '$50B+',
      competitiveAdvantage: project.highlights
    };
  }
};
