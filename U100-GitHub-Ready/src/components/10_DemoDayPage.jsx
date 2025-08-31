import React, { useState, useEffect } from 'react';
import DemoDayRegistrationModal from './14_DemoDayRegistrationModal';
import { useApp } from '../contexts/AppContext';
import { mockDemoEvents } from '../utils/mockData';

const DemoDayPage = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isRegistrationModalOpen, setIsRegistrationModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('upcoming');

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setEvents(mockDemoEvents);
    } catch (error) {
      console.error('Failed to load demo day events:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterClick = (event) => {
    setSelectedEvent(event);
    setIsRegistrationModalOpen(true);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (timeString) => {
    return new Date(`2024-01-01T${timeString}`).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  const upcomingEvents = events.filter(event => new Date(event.date) >= new Date());
  const pastEvents = events.filter(event => new Date(event.date) < new Date());

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              🎪 Demo Day Events
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Showcase your startup to investors, get feedback, and connect with the entrepreneurial community
            </p>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl text-white p-8 mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-4">Ready to Present Your Startup?</h2>
              <p className="text-lg mb-6 opacity-90">
                Join our Demo Day events to pitch your startup to a curated audience of investors, 
                mentors, and fellow entrepreneurs. Get valuable feedback and make meaningful connections.
              </p>
              <button
                onClick={() => handleRegisterClick(upcomingEvents[0])}
                className="bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Register for Next Event
              </button>
            </div>
            <div className="text-center">
              <div className="text-6xl mb-4">🚀</div>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold">150+</div>
                  <div className="text-sm opacity-80">Startups Presented</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">$50M+</div>
                  <div className="text-sm opacity-80">Funding Raised</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">200+</div>
                  <div className="text-sm opacity-80">Investors Attended</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-sm mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {[
                { id: 'upcoming', name: 'Upcoming Events', icon: '📅' },
                { id: 'past', name: 'Past Events', icon: '📚' },
                { id: 'how-it-works', name: 'How It Works', icon: '❓' }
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
            {activeTab === 'upcoming' && (
              <div>
                {loading ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[1, 2].map((i) => (
                      <div key={i} className="bg-gray-50 rounded-lg p-6 animate-pulse">
                        <div className="h-6 bg-gray-200 rounded mb-4"></div>
                        <div className="h-4 bg-gray-200 rounded mb-2"></div>
                        <div className="h-4 bg-gray-200 rounded mb-4 w-3/4"></div>
                        <div className="h-10 bg-gray-200 rounded"></div>
                      </div>
                    ))}
                  </div>
                ) : upcomingEvents.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="text-6xl mb-4">📅</div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">No upcoming events</h3>
                    <p className="text-gray-600">Check back soon for new Demo Day events!</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {upcomingEvents.map((event) => (
                      <div key={event.id} className="bg-gray-50 rounded-lg p-6 hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between mb-4">
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                            event.type === 'Virtual' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
                          }`}>
                            {event.type}
                          </span>
                          <span className="text-sm text-gray-500">{event.registeredCount}/{event.maxCapacity} registered</span>
                        </div>
                        
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">{event.title}</h3>
                        <p className="text-gray-600 mb-4">{event.description}</p>
                        
                        <div className="space-y-2 mb-4">
                          <div className="flex items-center text-sm text-gray-600">
                            <span className="mr-2">📅</span>
                            {formatDate(event.date)}
                          </div>
                          <div className="flex items-center text-sm text-gray-600">
                            <span className="mr-2">🕒</span>
                            {formatTime(event.startTime)} - {formatTime(event.endTime)}
                          </div>
                          <div className="flex items-center text-sm text-gray-600">
                            <span className="mr-2">📍</span>
                            {event.location}
                          </div>
                          <div className="flex items-center text-sm text-gray-600">
                            <span className="mr-2">👥</span>
                            {event.expectedAttendees} expected attendees
                          </div>
                        </div>
                        
                        <div className="mb-4">
                          <div className="text-sm text-gray-500 mb-2">Event Highlights</div>
                          <div className="flex flex-wrap gap-2">
                            {event.highlights.map((highlight, index) => (
                              <span key={index} className="bg-purple-100 text-purple-800 px-2 py-1 rounded-full text-xs">
                                {highlight}
                              </span>
                            ))}
                          </div>
                        </div>
                        
                        <div className="flex space-x-3">
                          <button
                            onClick={() => handleRegisterClick(event)}
                            className="flex-1 bg-purple-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-purple-700 transition-colors"
                          >
                            Register to Present
                          </button>
                          <button className="flex-1 border border-purple-600 text-purple-600 px-4 py-2 rounded-lg font-medium hover:bg-purple-50 transition-colors">
                            Attend as Investor
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'past' && (
              <div>
                {pastEvents.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="text-6xl mb-4">📚</div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">No past events</h3>
                    <p className="text-gray-600">Past Demo Day events will appear here.</p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {pastEvents.map((event) => (
                      <div key={event.id} className="bg-gray-50 rounded-lg p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <h3 className="text-xl font-semibold text-gray-900">{event.title}</h3>
                            <p className="text-gray-600">{formatDate(event.date)} • {event.location}</p>
                          </div>
                          <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm font-medium">
                            Completed
                          </span>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                          <div className="text-center">
                            <div className="text-2xl font-bold text-purple-600">{event.stats?.presenters || 0}</div>
                            <div className="text-sm text-gray-600">Presenters</div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-blue-600">{event.stats?.attendees || 0}</div>
                            <div className="text-sm text-gray-600">Attendees</div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-green-600">{event.stats?.investors || 0}</div>
                            <div className="text-sm text-gray-600">Investors</div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-yellow-600">{event.stats?.connections || 0}</div>
                            <div className="text-sm text-gray-600">Connections</div>
                          </div>
                        </div>
                        
                        <button className="bg-purple-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-purple-700 transition-colors">
                          View Event Recap
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'how-it-works' && (
              <div className="space-y-8">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">How Demo Day Works</h3>
                  <p className="text-gray-600 max-w-2xl mx-auto">
                    Our Demo Day events are designed to give startups maximum exposure to investors and valuable feedback from the community.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl">📝</span>
                    </div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">1. Apply to Present</h4>
                    <p className="text-gray-600">
                      Submit your application with your pitch deck and company information. Our team reviews all applications.
                    </p>
                  </div>

                  <div className="text-center">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl">🎤</span>
                    </div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">2. Present Your Startup</h4>
                    <p className="text-gray-600">
                      Selected startups get 5 minutes to pitch followed by 3 minutes of Q&A from investors and audience.
                    </p>
                  </div>

                  <div className="text-center">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl">🤝</span>
                    </div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">3. Network & Connect</h4>
                    <p className="text-gray-600">
                      After presentations, enjoy networking time to connect with investors, mentors, and fellow entrepreneurs.
                    </p>
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                  <h4 className="font-semibold text-blue-900 mb-3">💡 Tips for Success</h4>
                  <ul className="space-y-2 text-blue-800">
                    <li className="flex items-start">
                      <span className="mr-2">•</span>
                      Keep your pitch concise and focus on the problem, solution, and traction
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2">•</span>
                      Practice your presentation multiple times before the event
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2">•</span>
                      Prepare for common investor questions about your business model and market
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2">•</span>
                      Bring business cards and be ready to follow up with interested investors
                    </li>
                  </ul>
                </div>

                <div className="bg-gray-50 rounded-lg p-6">
                  <h4 className="font-semibold text-gray-900 mb-3">📋 Application Requirements</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h5 className="font-medium text-gray-900 mb-2">For Startups:</h5>
                      <ul className="space-y-1 text-sm text-gray-600">
                        <li>• Company pitch deck (max 10 slides)</li>
                        <li>• Executive summary</li>
                        <li>• Financial projections</li>
                        <li>• Team bios</li>
                      </ul>
                    </div>
                    <div>
                      <h5 className="font-medium text-gray-900 mb-2">For Investors:</h5>
                      <ul className="space-y-1 text-sm text-gray-600">
                        <li>• Investment thesis</li>
                        <li>• Portfolio companies</li>
                        <li>• Check size range</li>
                        <li>• Industry focus</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Registration Modal */}
      <DemoDayRegistrationModal
        isOpen={isRegistrationModalOpen}
        onClose={() => setIsRegistrationModalOpen(false)}
        event={selectedEvent}
      />
    </div>
  );
};

export default DemoDayPage;

