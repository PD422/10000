// Mock Demo Day service
import { mockDemoEvents } from '../utils/mockData';

export const demoDayService = {
  async getEvents() {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));
    return mockDemoEvents;
  },

  async getEventDetails(eventId) {
    await new Promise(resolve => setTimeout(resolve, 500));
    return mockDemoEvents.find(event => event.id === eventId);
  },

  async registerForEvent(eventId, registrationData) {
    await new Promise(resolve => setTimeout(resolve, 1200));
    
    // Mock successful registration
    return {
      success: true,
      registrationId: Date.now(),
      message: 'Successfully registered for the event',
      confirmationEmail: registrationData.email,
      eventDetails: mockDemoEvents.find(event => event.id === eventId)
    };
  },

  async submitPresentation(eventId, presentationData) {
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Mock successful submission
    return {
      success: true,
      submissionId: Date.now(),
      message: 'Presentation submitted successfully',
      reviewTime: '5-7 business days'
    };
  },

  async getUpcomingEvents() {
    await new Promise(resolve => setTimeout(resolve, 600));
    
    const today = new Date();
    return mockDemoEvents.filter(event => new Date(event.date) > today);
  }
};
