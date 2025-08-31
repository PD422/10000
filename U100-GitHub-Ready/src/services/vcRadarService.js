// Mock VC Radar service
import { mockVCFirms } from '../utils/mockData';

export const vcRadarService = {
  async getVCs(filters = {}) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    let filteredVCs = [...mockVCFirms];
    
    // Apply filters if provided
    if (filters.focus && filters.focus.length > 0) {
      filteredVCs = filteredVCs.filter(vc => 
        vc.focus.some(area => filters.focus.includes(area))
      );
    }
    
    if (filters.stage && filters.stage.length > 0) {
      filteredVCs = filteredVCs.filter(vc => 
        vc.stage.some(stage => filters.stage.includes(stage))
      );
    }
    
    if (filters.minCheckSize) {
      // Simple filter based on check size (would need more complex parsing in real app)
      filteredVCs = filteredVCs.filter(vc => 
        parseInt(vc.checkSize.replace(/[^0-9]/g, '')) >= filters.minCheckSize
      );
    }
    
    return filteredVCs;
  },

  async getVCDetails(vcId) {
    await new Promise(resolve => setTimeout(resolve, 500));
    return mockVCFirms.find(vc => vc.id === vcId);
  },

  async submitMatch(vcId, startupData) {
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Mock successful match submission
    return {
      success: true,
      matchId: Date.now(),
      message: 'Match request submitted successfully',
      estimatedResponseTime: '3-5 business days'
    };
  }
};
