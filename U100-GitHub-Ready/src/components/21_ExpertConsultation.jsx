import React, { useState, useEffect } from 'react';
import { authService } from '../services/authService';

const ExpertConsultation = ({ className = '' }) => {
  const [experts, setExperts] = useState([]);
  const [selectedExpert, setSelectedExpert] = useState(null);
  const [consultationType, setConsultationType] = useState('strategy');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(false);
  const [showBookingForm, setShowBookingForm] = useState(false);

  // Consultation types with descriptions
  const consultationTypes = [
    {
      id: 'strategy',
      name: 'Investment Strategy',
      description: 'Portfolio strategy and investment planning',
      duration: '60 min',
      price: 299,
      icon: '🎯'
    },
    {
      id: 'due_diligence',
      name: 'Due Diligence',
      description: 'Project evaluation and risk assessment',
      duration: '90 min',
      price: 499,
      icon: '🔍'
    },
    {
      id: 'market_analysis',
      name: 'Market Analysis',
      description: 'Market trends and opportunity analysis',
      duration: '45 min',
      price: 249,
      icon: '📊'
    },
    {
      id: 'fundraising',
      name: 'Fundraising Guidance',
      description: 'Fundraising strategy and investor relations',
      duration: '75 min',
      price: 399,
      icon: '💰'
    }
  ];

  useEffect(() => {
    loadExperts();
  }, []);

  const loadExperts = async () => {
    setLoading(true);
    try {
      // Simulate loading expert data
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockExperts = [
        {
          id: 1,
          name: 'Sarah Chen',
          title: 'Senior Partner at Sequoia Capital',
          avatar: '/api/placeholder/64/64',
          rating: 4.9,
          reviewCount: 127,
          expertise: ['AI/ML', 'Enterprise SaaS', 'B2B'],
          experience: '15+ years',
          investments: 45,
          exits: 12,
          bio: 'Former entrepreneur turned investor with deep expertise in AI and enterprise software. Led investments in 3 unicorns.',
          availability: 'Available this week',
          responseTime: '< 2 hours',
          languages: ['English', 'Mandarin'],
          timezone: 'PST',
          isOnline: true,
          nextAvailable: '2024-01-15T10:00:00Z',
          hourlyRate: 500,
          specialties: [
            'AI/ML Strategy',
            'Product-Market Fit',
            'Scaling Operations',
            'Fundraising Strategy'
          ]
        },
        {
          id: 2,
          name: 'Michael Rodriguez',
          title: 'Managing Director at Andreessen Horowitz',
          avatar: '/api/placeholder/64/64',
          rating: 4.8,
          reviewCount: 89,
          expertise: ['FinTech', 'Crypto', 'DeFi'],
          experience: '12+ years',
          investments: 38,
          exits: 8,
          bio: 'Fintech specialist with extensive experience in crypto and DeFi investments. Former Goldman Sachs VP.',
          availability: 'Available next week',
          responseTime: '< 4 hours',
          languages: ['English', 'Spanish'],
          timezone: 'EST',
          isOnline: false,
          nextAvailable: '2024-01-18T14:00:00Z',
          hourlyRate: 450,
          specialties: [
            'FinTech Strategy',
            'Regulatory Compliance',
            'Token Economics',
            'Market Entry'
          ]
        },
        {
          id: 3,
          name: 'Dr. Emily Watson',
          title: 'Principal at GV (Google Ventures)',
          avatar: '/api/placeholder/64/64',
          rating: 4.9,
          reviewCount: 156,
          expertise: ['HealthTech', 'BioTech', 'Digital Health'],
          experience: '18+ years',
          investments: 52,
          exits: 15,
          bio: 'Former physician and researcher with deep healthcare industry knowledge. Expert in digital health and biotech.',
          availability: 'Available today',
          responseTime: '< 1 hour',
          languages: ['English'],
          timezone: 'PST',
          isOnline: true,
          nextAvailable: '2024-01-12T16:00:00Z',
          hourlyRate: 550,
          specialties: [
            'Healthcare Innovation',
            'Regulatory Strategy',
            'Clinical Trials',
            'Medical Devices'
          ]
        },
        {
          id: 4,
          name: 'James Kim',
          title: 'Partner at Bessemer Venture Partners',
          avatar: '/api/placeholder/64/64',
          rating: 4.7,
          reviewCount: 94,
          expertise: ['Enterprise Software', 'Cloud Infrastructure', 'DevTools'],
          experience: '10+ years',
          investments: 31,
          exits: 7,
          bio: 'Enterprise software expert with focus on cloud infrastructure and developer tools. Former CTO at multiple startups.',
          availability: 'Available this week',
          responseTime: '< 3 hours',
          languages: ['English', 'Korean'],
          timezone: 'PST',
          isOnline: false,
          nextAvailable: '2024-01-16T11:00:00Z',
          hourlyRate: 400,
          specialties: [
            'Enterprise Sales',
            'Cloud Architecture',
            'Developer Experience',
            'Technical Due Diligence'
          ]
        }
      ];
      
      setExperts(mockExperts);
    } catch (error) {
      console.error('Failed to load experts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBookConsultation = async () => {
    if (!selectedExpert || !consultationType || !selectedDate || !selectedTime) {
      alert('Please fill in all required fields.');
      return;
    }

    setBooking(true);
    try {
      const user = await authService.getCurrentUser();
      if (!user) {
        alert('Please log in to book a consultation.');
        return;
      }

      const consultationData = {
        expertId: selectedExpert.id,
        userId: user.id,
        type: consultationType,
        date: selectedDate,
        time: selectedTime,
        message: message.trim(),
        duration: consultationTypes.find(t => t.id === consultationType)?.duration,
        price: consultationTypes.find(t => t.id === consultationType)?.price
      };

      // Simulate booking API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      alert('Consultation booked successfully! You will receive a confirmation email shortly.');
      
      // Reset form
      setShowBookingForm(false);
      setSelectedExpert(null);
      setSelectedDate('');
      setSelectedTime('');
      setMessage('');
      
    } catch (error) {
      console.error('Failed to book consultation:', error);
      alert('Failed to book consultation. Please try again.');
    } finally {
      setBooking(false);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(price);
  };

  const getAvailabilityColor = (availability) => {
    if (availability.includes('today') || availability.includes('Available')) {
      return 'text-green-600';
    }
    return 'text-yellow-600';
  };

  if (loading) {
    return (
      <div className={`bg-white rounded-lg border border-gray-200 p-6 ${className}`}>
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-1/3 mb-6"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
                  <div className="flex-1">
                    <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="h-3 bg-gray-200 rounded"></div>
                  <div className="h-3 bg-gray-200 rounded w-5/6"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-white rounded-lg border border-gray-200 ${className}`}>
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Expert Consultation</h2>
            <p className="text-sm text-gray-600 mt-1">
              Get personalized advice from top investment professionals
            </p>
          </div>
          
          {/* Consultation Type Filter */}
          <select
            value={consultationType}
            onChange={(e) => setConsultationType(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
          >
            {consultationTypes.map((type) => (
              <option key={type.id} value={type.id}>
                {type.icon} {type.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Consultation Types */}
      <div className="p-6 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Consultation Types</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {consultationTypes.map((type) => (
            <div
              key={type.id}
              className={`border rounded-lg p-4 cursor-pointer transition-all ${
                consultationType === type.id
                  ? 'border-purple-500 bg-purple-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => setConsultationType(type.id)}
            >
              <div className="text-2xl mb-2">{type.icon}</div>
              <div className="font-semibold text-gray-900 text-sm mb-1">{type.name}</div>
              <div className="text-xs text-gray-600 mb-2">{type.description}</div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-500">{type.duration}</span>
                <span className="text-sm font-bold text-purple-600">{formatPrice(type.price)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Expert List */}
      <div className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Available Experts</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {experts.map((expert) => (
            <div
              key={expert.id}
              className={`border rounded-lg p-6 cursor-pointer transition-all ${
                selectedExpert?.id === expert.id
                  ? 'border-purple-500 bg-purple-50'
                  : 'border-gray-200 hover:border-gray-300 hover:shadow-md'
              }`}
              onClick={() => setSelectedExpert(expert)}
            >
              {/* Expert Header */}
              <div className="flex items-start space-x-4 mb-4">
                <div className="relative">
                  <img
                    src={expert.avatar}
                    alt={expert.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  {expert.isOnline && (
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 border-2 border-white rounded-full"></div>
                  )}
                </div>
                
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-gray-900 text-lg">{expert.name}</h4>
                  <p className="text-sm text-gray-600 mb-2">{expert.title}</p>
                  
                  <div className="flex items-center space-x-4 text-xs text-gray-500">
                    <div className="flex items-center">
                      <span className="text-yellow-400 mr-1">⭐</span>
                      <span>{expert.rating}</span>
                      <span className="ml-1">({expert.reviewCount})</span>
                    </div>
                    <div>{expert.experience}</div>
                    <div className={getAvailabilityColor(expert.availability)}>
                      {expert.availability}
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="text-lg font-bold text-purple-600">
                    {formatPrice(expert.hourlyRate)}/hr
                  </div>
                  <div className="text-xs text-gray-500">
                    {expert.responseTime}
                  </div>
                </div>
              </div>

              {/* Expert Stats */}
              <div className="grid grid-cols-3 gap-4 mb-4 py-3 bg-gray-50 rounded-lg">
                <div className="text-center">
                  <div className="text-lg font-bold text-gray-900">{expert.investments}</div>
                  <div className="text-xs text-gray-600">Investments</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-gray-900">{expert.exits}</div>
                  <div className="text-xs text-gray-600">Exits</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-gray-900">{expert.rating}</div>
                  <div className="text-xs text-gray-600">Rating</div>
                </div>
              </div>

              {/* Expertise Tags */}
              <div className="mb-4">
                <div className="text-sm font-medium text-gray-700 mb-2">Expertise</div>
                <div className="flex flex-wrap gap-2">
                  {expert.expertise.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Specialties */}
              <div className="mb-4">
                <div className="text-sm font-medium text-gray-700 mb-2">Specialties</div>
                <div className="grid grid-cols-2 gap-1 text-xs text-gray-600">
                  {expert.specialties.map((specialty) => (
                    <div key={specialty} className="flex items-center">
                      <span className="text-purple-500 mr-1">•</span>
                      {specialty}
                    </div>
                  ))}
                </div>
              </div>

              {/* Bio */}
              <div className="mb-4">
                <p className="text-sm text-gray-600 line-clamp-2">{expert.bio}</p>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedExpert(expert);
                    setShowBookingForm(true);
                  }}
                  className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm font-medium"
                >
                  Book Consultation
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    // Open expert profile
                  }}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm"
                >
                  View Profile
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Booking Form Modal */}
      {showBookingForm && selectedExpert && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">
                  Book Consultation
                </h3>
                <button
                  onClick={() => setShowBookingForm(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6">
              {/* Expert Info */}
              <div className="flex items-center space-x-3 mb-6 p-3 bg-gray-50 rounded-lg">
                <img
                  src={selectedExpert.avatar}
                  alt={selectedExpert.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-semibold text-gray-900">{selectedExpert.name}</div>
                  <div className="text-sm text-gray-600">{selectedExpert.title}</div>
                  <div className="text-xs text-gray-500">
                    {formatPrice(selectedExpert.hourlyRate)}/hr • {selectedExpert.responseTime}
                  </div>
                </div>
              </div>

              {/* Consultation Type */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Consultation Type
                </label>
                <select
                  value={consultationType}
                  onChange={(e) => setConsultationType(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  {consultationTypes.map((type) => (
                    <option key={type.id} value={type.id}>
                      {type.icon} {type.name} - {type.duration} - {formatPrice(type.price)}
                    </option>
                  ))}
                </select>
              </div>

              {/* Date Selection */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Preferred Date
                </label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              {/* Time Selection */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Preferred Time ({selectedExpert.timezone})
                </label>
                <select
                  value={selectedTime}
                  onChange={(e) => setSelectedTime(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="">Select time</option>
                  {[
                    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
                    '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
                    '15:00', '15:30', '16:00', '16:30', '17:00', '17:30'
                  ].map((time) => (
                    <option key={time} value={time}>{time}</option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Message (Optional)
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Briefly describe what you'd like to discuss..."
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                />
              </div>

              {/* Booking Summary */}
              <div className="bg-purple-50 rounded-lg p-4 mb-6">
                <div className="text-sm font-medium text-purple-900 mb-2">Booking Summary</div>
                <div className="space-y-1 text-sm text-purple-800">
                  <div className="flex justify-between">
                    <span>Expert:</span>
                    <span>{selectedExpert.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Type:</span>
                    <span>{consultationTypes.find(t => t.id === consultationType)?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Duration:</span>
                    <span>{consultationTypes.find(t => t.id === consultationType)?.duration}</span>
                  </div>
                  <div className="flex justify-between font-semibold">
                    <span>Total:</span>
                    <span>{formatPrice(consultationTypes.find(t => t.id === consultationType)?.price || 0)}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowBookingForm(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleBookConsultation}
                  disabled={booking || !selectedDate || !selectedTime}
                  className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
                >
                  {booking ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Booking...
                    </>
                  ) : (
                    'Confirm Booking'
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExpertConsultation;

