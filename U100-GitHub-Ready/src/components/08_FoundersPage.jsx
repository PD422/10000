import React, { useState, useEffect } from 'react';
import { useApp } from '../contexts/AppContext';
import CommunityFeed from './31_CommunityFeed';
import { mockFounders } from '../utils/mockData';
import { authService } from '../services/authService';

const FoundersPage = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('feed');

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      const currentUser = await authService.getCurrentUser();
      setUser(currentUser);
    } catch (error) {
      console.error('Failed to load user data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <div className="text-6xl mb-6">🚀</div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Founders Community</h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Connect with fellow entrepreneurs, share insights, and build the future together. 
              Join our exclusive community of innovative founders and startup leaders.
            </p>
            
            <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Join the Community</h2>
              <p className="text-gray-600 mb-6">
                Please log in to access the founders community and connect with other entrepreneurs.
              </p>
              <button className="bg-purple-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-purple-700 transition-colors">
                Log In to Continue
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-lg shadow-sm p-6">
                <div className="text-3xl mb-3">💬</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Connect & Network</h3>
                <p className="text-gray-600 text-sm">
                  Build meaningful relationships with fellow founders and industry experts
                </p>
              </div>
              
              <div className="bg-white rounded-lg shadow-sm p-6">
                <div className="text-3xl mb-3">📚</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Share Knowledge</h3>
                <p className="text-gray-600 text-sm">
                  Exchange insights, lessons learned, and best practices with the community
                </p>
              </div>
              
              <div className="bg-white rounded-lg shadow-sm p-6">
                <div className="text-3xl mb-3">🎯</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Find Opportunities</h3>
                <p className="text-gray-600 text-sm">
                  Discover partnerships, collaborations, and investment opportunities
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              🚀 Founders Community
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Connect, collaborate, and grow with fellow entrepreneurs and startup founders
            </p>
          </div>
        </div>
      </div>

      {/* Community Stats */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6 text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">2,847</div>
            <div className="text-sm text-gray-600">Active Founders</div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6 text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">1,234</div>
            <div className="text-sm text-gray-600">Startups</div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6 text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">$2.1B</div>
            <div className="text-sm text-gray-600">Total Funding</div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6 text-center">
            <div className="text-3xl font-bold text-yellow-600 mb-2">156</div>
            <div className="text-sm text-gray-600">Success Stories</div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-sm mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {[
                { id: 'feed', name: 'Community Feed', icon: '📰' },
                { id: 'events', name: 'Events', icon: '📅' },
                { id: 'resources', name: 'Resources', icon: '📚' },
                { id: 'mentorship', name: 'Mentorship', icon: '🎯' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-purple-500 text-purple-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <span className="mr-2">{tab.icon}</span>
                  {tab.name}
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'feed' && (
              <CommunityFeed />
            )}

            {activeTab === 'events' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold text-gray-900">Upcoming Events</h3>
                  <button className="bg-purple-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors">
                    Create Event
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                    {
                      title: 'Startup Pitch Night',
                      date: '2024-04-15',
                      time: '6:00 PM PST',
                      location: 'San Francisco, CA',
                      attendees: 45,
                      type: 'In-Person'
                    },
                    {
                      title: 'AI in Startups Webinar',
                      date: '2024-04-18',
                      time: '2:00 PM EST',
                      location: 'Virtual',
                      attendees: 128,
                      type: 'Virtual'
                    },
                    {
                      title: 'Founder Networking Mixer',
                      date: '2024-04-22',
                      time: '7:00 PM EST',
                      location: 'New York, NY',
                      attendees: 67,
                      type: 'In-Person'
                    }
                  ].map((event, index) => (
                    <div key={index} className="bg-gray-50 rounded-lg p-6">
                      <div className="flex items-center justify-between mb-3">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          event.type === 'Virtual' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
                        }`}>
                          {event.type}
                        </span>
                        <span className="text-sm text-gray-500">{event.attendees} attending</span>
                      </div>
                      <h4 className="font-semibold text-gray-900 mb-2">{event.title}</h4>
                      <div className="space-y-1 text-sm text-gray-600 mb-4">
                        <div className="flex items-center">
                          <span className="mr-2">📅</span>
                          {new Date(event.date).toLocaleDateString()} at {event.time}
                        </div>
                        <div className="flex items-center">
                          <span className="mr-2">📍</span>
                          {event.location}
                        </div>
                      </div>
                      <button className="w-full bg-purple-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors">
                        Join Event
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'resources' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-gray-900">Founder Resources</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h4 className="font-semibold text-gray-900 mb-4">📖 Essential Reading</h4>
                    <div className="space-y-3">
                      {[
                        'The Lean Startup by Eric Ries',
                        'Zero to One by Peter Thiel',
                        'The Hard Thing About Hard Things by Ben Horowitz',
                        'Crossing the Chasm by Geoffrey Moore'
                      ].map((book, index) => (
                        <div key={index} className="flex items-center justify-between">
                          <span className="text-sm text-gray-700">{book}</span>
                          <button className="text-purple-600 hover:text-purple-700 text-sm font-medium">
                            View
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-6">
                    <h4 className="font-semibold text-gray-900 mb-4">🛠️ Tools & Templates</h4>
                    <div className="space-y-3">
                      {[
                        'Business Plan Template',
                        'Pitch Deck Template',
                        'Financial Model Template',
                        'Legal Document Templates'
                      ].map((tool, index) => (
                        <div key={index} className="flex items-center justify-between">
                          <span className="text-sm text-gray-700">{tool}</span>
                          <button className="text-purple-600 hover:text-purple-700 text-sm font-medium">
                            Download
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-6">
                    <h4 className="font-semibold text-gray-900 mb-4">🎓 Learning Paths</h4>
                    <div className="space-y-3">
                      {[
                        'Startup Fundamentals',
                        'Product Development',
                        'Marketing & Growth',
                        'Fundraising Essentials'
                      ].map((path, index) => (
                        <div key={index} className="flex items-center justify-between">
                          <span className="text-sm text-gray-700">{path}</span>
                          <button className="text-purple-600 hover:text-purple-700 text-sm font-medium">
                            Start
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-6">
                    <h4 className="font-semibold text-gray-900 mb-4">💡 Expert Insights</h4>
                    <div className="space-y-3">
                      {[
                        'Building Your MVP',
                        'Finding Product-Market Fit',
                        'Scaling Your Team',
                        'Preparing for Series A'
                      ].map((insight, index) => (
                        <div key={index} className="flex items-center justify-between">
                          <span className="text-sm text-gray-700">{insight}</span>
                          <button className="text-purple-600 hover:text-purple-700 text-sm font-medium">
                            Read
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'mentorship' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold text-gray-900">Mentorship Program</h3>
                  <button className="bg-purple-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors">
                    Apply as Mentor
                  </button>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
                  <h4 className="font-semibold text-blue-900 mb-2">🎯 Find Your Mentor</h4>
                  <p className="text-blue-800 mb-4">
                    Connect with experienced entrepreneurs and industry experts who can guide your startup journey.
                  </p>
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                    Find a Mentor
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                    {
                      name: 'Sarah Chen',
                      title: 'Former VP of Product at Stripe',
                      expertise: ['Product Strategy', 'Team Building', 'Scaling'],
                      experience: '15+ years',
                      mentees: 23,
                      rating: 4.9
                    },
                    {
                      name: 'Michael Rodriguez',
                      title: 'Serial Entrepreneur & Angel Investor',
                      expertise: ['Fundraising', 'Go-to-Market', 'Operations'],
                      experience: '12+ years',
                      mentees: 31,
                      rating: 4.8
                    },
                    {
                      name: 'Emily Johnson',
                      title: 'Former CTO at Airbnb',
                      expertise: ['Technology', 'Engineering', 'Architecture'],
                      experience: '18+ years',
                      mentees: 19,
                      rating: 5.0
                    }
                  ].map((mentor, index) => (
                    <div key={index} className="bg-white border border-gray-200 rounded-lg p-6">
                      <div className="flex items-center mb-4">
                        <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mr-3">
                          <span className="text-purple-600 font-semibold">
                            {mentor.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900">{mentor.name}</h4>
                          <p className="text-sm text-gray-600">{mentor.title}</p>
                        </div>
                      </div>
                      
                      <div className="mb-4">
                        <div className="flex flex-wrap gap-1 mb-2">
                          {mentor.expertise.map((skill, skillIndex) => (
                            <span key={skillIndex} className="bg-purple-100 text-purple-800 px-2 py-1 rounded-full text-xs">
                              {skill}
                            </span>
                          ))}
                        </div>
                        <div className="text-sm text-gray-600">
                          <div>{mentor.experience} experience</div>
                          <div>{mentor.mentees} mentees • ⭐ {mentor.rating}</div>
                        </div>
                      </div>
                      
                      <button className="w-full bg-purple-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors">
                        Request Mentorship
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoundersPage;

