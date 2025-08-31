// Mock market data service
import { mockMarketData, generateChartData } from '../utils/mockData';

export const marketDataService = {
  async getMarketOverview() {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));
    return mockMarketData;
  },

  async getMarketData() {
    return this.getMarketOverview();
  },

  async getChartData(symbol, timeframe = '1D') {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const dataPoints = timeframe === '1D' ? 24 : timeframe === '1W' ? 7 : 30;
    return generateChartData('line', dataPoints);
  },

  async getCryptoData() {
    await new Promise(resolve => setTimeout(resolve, 600));
    return mockMarketData.crypto;
  },

  async getIndicesData() {
    await new Promise(resolve => setTimeout(resolve, 400));
    return mockMarketData.indices;
  },

  async getCommoditiesData() {
    await new Promise(resolve => setTimeout(resolve, 500));
    return mockMarketData.commodities;
  }
};
