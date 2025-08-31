import React, { useState, useEffect } from 'react';
import { demoDayService } from '../services/demoDayService';
import { authService } from '../services/authService';

const DemoDayRegistrationModal = ({ isOpen, onClose, event }) => {
  const [registrationType, setRegistrationType] = useState('presenter');
  const [formData, setFormData] = useState({
    companyName: '',
    companyDescription: '',
    industry: '',
    stage: '',
    fundingGoal: '',
    pitchDeck: null,
    founderName: '',
    founderEmail: '',
    founderPhone: '',
    linkedinUrl: '',
    websiteUrl: '',
    specialRequests: ''
  });
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isOpen) {
      loadUserData();
    }
  }, [isOpen]);

  const loadUserData = async () => {
    try {
      const currentUser = await authService.getCurrentUser();
      setUser(currentUser);
      if (currentUser) {
        setFormData(prev => ({
          ...prev,
          founderName: currentUser.name || '',
          founderEmail: currentUser.email || ''
        }));
      }
    } catch (error) {
      console.error('Failed to load user data:', error);
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (registrationType === 'presenter') {
      if (!formData.companyName.trim()) {
        newErrors.companyName = 'Company name is required';
      }
      
      if (!formData.companyDescription.trim()) {
        newErrors.companyDescription = 'Company description is required';
      }
      
      if (!formData.industry) {
        newErrors.industry = 'Industry selection is required';
      }
      
      if (!formData.stage) {
        newErrors.stage = 'Company stage is required';
      }
      
      if (!formData.fundingGoal) {
        newErrors.fundingGoal = 'Funding goal is required';
      }
    }
    
    if (!formData.founderName.trim()) {
      newErrors.founderName = 'Name is required';
    }
    
    if (!formData.founderEmail.trim()) {
      newErrors.founderEmail = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.founderEmail)) {
      newErrors.founderEmail = 'Please enter a valid email address';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    try {
      const registrationData = {
        eventId: event.id,
        type: registrationType,
        ...formData,
        userId: user?.id
      };

      await demoDayService.registerForEvent(registrationData);
      
      onClose();
      // Show success message
    } catch (error) {
      console.error('Registration failed:', error);
      setErrors({ submit: 'Registration failed. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) { // 10MB limit
        setErrors(prev => ({
          ...prev,
          pitchDeck: 'File size must be less than 10MB'
        }));
        return;
      }
      
      if (!file.type.includes('pdf') && !file.type.includes('powerpoint') && !file.type.includes('presentation')) {
        setErrors(prev => ({
          ...prev,
          pitchDeck: 'Please upload a PDF or PowerPoint file'
        }));
        return;
      }
      
      setFormData(prev => ({
        ...prev,
        pitchDeck: file
      }));
      
      setErrors(prev => ({
        ...prev,
        pitchDeck: ''
      }));
    }
  };

  if (!isOpen || !event) return null;

  const industries = [
    'AI/ML', 'FinTech', 'HealthTech', 'EdTech', 'CleanTech', 'SpaceTech',
    'E-commerce', 'SaaS', 'Biotech', 'Cybersecurity', 'Gaming', 'Other'
  ];

  const stages = [
    'Idea Stage', 'Pre-Seed', 'Seed', 'Series A', 'Series B', 'Series C+'
  ];

  const fundingGoals = [
    'Under $100K', '$100K - $500K', '$500K - $1M', '$1M - $5M', '$5M - $10M', '$10M+'
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Modal Header */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-gray-900">
                Register for {event.title}
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                {new Date(event.date).toLocaleDateString()} • {event.location}
              </p>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Modal Content */}
        <div className="p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Registration Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Registration Type
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRegistrationType('presenter')}
                  className={`p-4 rounded-lg border-2 text-left transition-colors ${
                    registrationType === 'presenter'
                      ? 'border-purple-500 bg-purple-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="font-medium text-gray-900">🎤 Present Startup</div>
                  <div className="text-sm text-gray-600 mt-1">
                    Pitch your startup to investors
                  </div>
                </button>
                
                <button
                  type="button"
                  onClick={() => setRegistrationType('attendee')}
                  className={`p-4 rounded-lg border-2 text-left transition-colors ${
                    registrationType === 'attendee'
                      ? 'border-purple-500 bg-purple-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="font-medium text-gray-900">👥 Attend Event</div>
                  <div className="text-sm text-gray-600 mt-1">
                    Watch presentations and network
                  </div>
                </button>
              </div>
            </div>

            {/* Company Information (for presenters) */}
            {registrationType === 'presenter' && (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="companyName" className="block text-sm font-medium text-gray-700 mb-2">
                      Company Name *
                    </label>
                    <input
                      type="text"
                      id="companyName"
                      value={formData.companyName}
                      onChange={(e) => handleInputChange('companyName', e.target.value)}
                      className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                        errors.companyName ? 'border-red-300' : 'border-gray-300'
                      }`}
                      placeholder="Enter company name"
                    />
                    {errors.companyName && (
                      <p className="mt-1 text-sm text-red-600">{errors.companyName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="industry" className="block text-sm font-medium text-gray-700 mb-2">
                      Industry *
                    </label>
                    <select
                      id="industry"
                      value={formData.industry}
                      onChange={(e) => handleInputChange('industry', e.target.value)}
                      className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                        errors.industry ? 'border-red-300' : 'border-gray-300'
                      }`}
                    >
                      <option value="">Select industry</option>
                      {industries.map(industry => (
                        <option key={industry} value={industry}>{industry}</option>
                      ))}
                    </select>
                    {errors.industry && (
                      <p className="mt-1 text-sm text-red-600">{errors.industry}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="companyDescription" className="block text-sm font-medium text-gray-700 mb-2">
                    Company Description *
                  </label>
                  <textarea
                    id="companyDescription"
                    value={formData.companyDescription}
                    onChange={(e) => handleInputChange('companyDescription', e.target.value)}
                    rows={3}
                    className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                      errors.companyDescription ? 'border-red-300' : 'border-gray-300'
                    }`}
                    placeholder="Briefly describe your company and what it does"
                  />
                  {errors.companyDescription && (
                    <p className="mt-1 text-sm text-red-600">{errors.companyDescription}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="stage" className="block text-sm font-medium text-gray-700 mb-2">
                      Company Stage *
                    </label>
                    <select
                      id="stage"
                      value={formData.stage}
                      onChange={(e) => handleInputChange('stage', e.target.value)}
                      className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                        errors.stage ? 'border-red-300' : 'border-gray-300'
                      }`}
                    >
                      <option value="">Select stage</option>
                      {stages.map(stage => (
                        <option key={stage} value={stage}>{stage}</option>
                      ))}
                    </select>
                    {errors.stage && (
                      <p className="mt-1 text-sm text-red-600">{errors.stage}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="fundingGoal" className="block text-sm font-medium text-gray-700 mb-2">
                      Funding Goal *
                    </label>
                    <select
                      id="fundingGoal"
                      value={formData.fundingGoal}
                      onChange={(e) => handleInputChange('fundingGoal', e.target.value)}
                      className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                        errors.fundingGoal ? 'border-red-300' : 'border-gray-300'
                      }`}
                    >
                      <option value="">Select funding goal</option>
                      {fundingGoals.map(goal => (
                        <option key={goal} value={goal}>{goal}</option>
                      ))}
                    </select>
                    {errors.fundingGoal && (
                      <p className="mt-1 text-sm text-red-600">{errors.fundingGoal}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="pitchDeck" className="block text-sm font-medium text-gray-700 mb-2">
                    Pitch Deck (Optional)
                  </label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <input
                      type="file"
                      id="pitchDeck"
                      onChange={handleFileUpload}
                      accept=".pdf,.ppt,.pptx"
                      className="hidden"
                    />
                    <label htmlFor="pitchDeck" className="cursor-pointer">
                      <div className="text-gray-400 mb-2">
                        <svg className="mx-auto h-12 w-12" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                          <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </div>
                      <div className="text-sm text-gray-600">
                        {formData.pitchDeck ? formData.pitchDeck.name : 'Click to upload pitch deck'}
                      </div>
                      <div className="text-xs text-gray-500 mt-1">
                        PDF or PowerPoint files up to 10MB
                      </div>
                    </label>
                  </div>
                  {errors.pitchDeck && (
                    <p className="mt-1 text-sm text-red-600">{errors.pitchDeck}</p>
                  )}
                </div>
              </>
            )}

            {/* Personal Information */}
            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Contact Information</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="founderName" className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="founderName"
                    value={formData.founderName}
                    onChange={(e) => handleInputChange('founderName', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                      errors.founderName ? 'border-red-300' : 'border-gray-300'
                    }`}
                    placeholder="Enter your full name"
                  />
                  {errors.founderName && (
                    <p className="mt-1 text-sm text-red-600">{errors.founderName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="founderEmail" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="founderEmail"
                    value={formData.founderEmail}
                    onChange={(e) => handleInputChange('founderEmail', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                      errors.founderEmail ? 'border-red-300' : 'border-gray-300'
                    }`}
                    placeholder="Enter your email"
                  />
                  {errors.founderEmail && (
                    <p className="mt-1 text-sm text-red-600">{errors.founderEmail}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div>
                  <label htmlFor="founderPhone" className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="founderPhone"
                    value={formData.founderPhone}
                    onChange={(e) => handleInputChange('founderPhone', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="Enter your phone number"
                  />
                </div>

                <div>
                  <label htmlFor="linkedinUrl" className="block text-sm font-medium text-gray-700 mb-2">
                    LinkedIn Profile
                  </label>
                  <input
                    type="url"
                    id="linkedinUrl"
                    value={formData.linkedinUrl}
                    onChange={(e) => handleInputChange('linkedinUrl', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="https://linkedin.com/in/yourprofile"
                  />
                </div>
              </div>

              {registrationType === 'presenter' && (
                <div className="mt-4">
                  <label htmlFor="websiteUrl" className="block text-sm font-medium text-gray-700 mb-2">
                    Company Website
                  </label>
                  <input
                    type="url"
                    id="websiteUrl"
                    value={formData.websiteUrl}
                    onChange={(e) => handleInputChange('websiteUrl', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="https://yourcompany.com"
                  />
                </div>
              )}

              <div className="mt-4">
                <label htmlFor="specialRequests" className="block text-sm font-medium text-gray-700 mb-2">
                  Special Requests or Notes
                </label>
                <textarea
                  id="specialRequests"
                  value={formData.specialRequests}
                  onChange={(e) => handleInputChange('specialRequests', e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="Any special requirements or additional information"
                />
              </div>
            </div>

            {/* Terms and Conditions */}
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-start">
                <input
                  type="checkbox"
                  id="terms"
                  required
                  className="mt-1 mr-3 h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                />
                <label htmlFor="terms" className="text-sm text-gray-700">
                  I agree to the{' '}
                  <a href="#" className="text-purple-600 hover:text-purple-700">
                    Terms and Conditions
                  </a>{' '}
                  and{' '}
                  <a href="#" className="text-purple-600 hover:text-purple-700">
                    Privacy Policy
                  </a>
                  . I understand that my information may be shared with event sponsors and investors.
                </label>
              </div>
            </div>

            {/* Error Message */}
            {errors.submit && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <p className="text-sm text-red-600">{errors.submit}</p>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex space-x-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {loading ? 'Registering...' : `Register as ${registrationType === 'presenter' ? 'Presenter' : 'Attendee'}`}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default DemoDayRegistrationModal;

