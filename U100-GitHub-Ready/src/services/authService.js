// Mock authentication service
// In a real application, this would handle actual authentication

export const authService = {
  async login(credentials) {
    // Mock login - always succeeds for demo
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const mockUser = {
      id: 1,
      name: credentials.email.split('@')[0],
      email: credentials.email,
      avatar: `https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100`
    };
    
    localStorage.setItem('user', JSON.stringify(mockUser));
    return { success: true, user: mockUser };
  },

  async logout() {
    localStorage.removeItem('user');
    return { success: true };
  },

  async getCurrentUser() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  async register(userData) {
    // Mock registration
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const mockUser = {
      id: Date.now(),
      name: userData.name,
      email: userData.email,
      avatar: `https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100`
    };
    
    localStorage.setItem('user', JSON.stringify(mockUser));
    return { success: true, user: mockUser };
  },

  async updateProfile(userData) {
    const currentUser = await this.getCurrentUser();
    if (!currentUser) {
      throw new Error('Not authenticated');
    }

    const updatedUser = { ...currentUser, ...userData };
    localStorage.setItem('user', JSON.stringify(updatedUser));
    return { success: true, user: updatedUser };
  }
};
