import React, { useState, useEffect } from 'react';
import { vcRadarService } from '../services/vcRadarService';
import { authService } from '../services/authService';

const VCMatchingModal = ({ isOpen, onClose, vc }) => {
  const [matchingData, setMatchingData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('compatibility');

  useEffect(() => {
    if (isOpen && vc) {
      loadUserData();
      loadMatchingData();
    }
  }, [isOpen, vc]);

  const loadUserData = async () => {
    try {
      const currentUser = await authService.getCurrentUser();
      setUser(currentUser);
    } catch (error) {
      console.error('Failed to load user data:', error);
    }
  };

  const loadMatchingData = async () => {
    setLoading(true);
    try {
      const data = await vcRadarService.getVCMatching(vc.id, user?.id);
      setMatchingData(data);
    } catch (error) {
      console.error('Failed to load matching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getCompatibilityColor = (score) => {
    if (score >= 80) return 'text-green-600 bg-green-100';
    if (score >= 60) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  const getCompatibilityIcon = (score) => {
    if (score >= 80) return '🎯';
    if (score >= 60) return '⚡';
    return '⚠️';
  };

  if (!isOpen || !vc) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Modal Header */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <img
                src={vc.logo}
                alt={vc.name}
                className="w-12 h-12 object-contain rounded-lg mr-4"
              />
              <div>
                <h2 className="text-xl font-semibold text-gray-900">
                  VC Matching: {vc.name}
                </h2>
                <p className="text-sm text-gray-600">
                  AI-powered compatibility analysis
                </p>
              </div>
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
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
              <span className="ml-3 text-gray-600">Analyzing compatibility...</span>
            </div>
          ) : matchingData ? (
            <>
              {/* Compatibility Score */}
              <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg text-white p-6 mb-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Compatibility Score</h3>
                    <p className="opacity-90">
                      Based on {matchingData.analysisFactors} matching factors
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold">{matchingData.compatibilityScore}%</div>
                    <div className="text-2xl mt-2">{getCompatibilityIcon(matchingData.compatibilityScore)}</div>
                    <div className="text-sm opacity-80 mt-1">
                      {matchingData.compatibilityScore >= 80 ? 'Excellent Match' :
                       matchingData.compatibilityScore >= 60 ? 'Good Match' : 'Moderate Match'}
                    </div>
                  </div>
                </div>
              </div>

              {/* Tabs */}
              <div className="border-b border-gray-200 mb-6">
                <nav className="flex space-x-8">
                  {[
                    { id: 'compatibility', name: 'Compatibility', icon: '🎯' },
                    { id: 'requirements', name: 'Requirements', icon: '📋' },
                    { id: 'strategy', name: 'Approach Strategy', icon: '🎪' },
                    { id: 'timeline', name: 'Timeline', icon: '⏰' }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`py-2 px-1 border-b-2 font-medium text-sm ${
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

              {/* Tab Content */}
              {activeTab === 'compatibility' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {matchingData.compatibilityFactors.map((factor) => (
                      <div key={factor.name} className="bg-gray-50 rounded-lg p-6">
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="font-semibold text-gray-900">{factor.name}</h4>
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${getCompatibilityColor(factor.score)}`}>
                            {factor.score}%
                          </span>
                        </div>
                        
                        <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
                          <div
                            className={`h-2 rounded-full ${
                              factor.score >= 80 ? 'bg-green-500' :
                              factor.score >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${factor.score}%` }}
                          ></div>
                        </div>
                        
                        <p className="text-gray-600 text-sm mb-3">{factor.description}</p>
                        
                        <div className="space-y-2">
                          <div className="text-xs text-gray-500 uppercase tracking-wide">Details</div>
                          {factor.details.map((detail, index) => (
                            <div key={index} className="flex items-center text-sm">
                              <span className={`mr-2 ${detail.match ? 'text-green-500' : 'text-red-500'}`}>
                                {detail.match ? '✓' : '✗'}
                              </span>
                              <span className="text-gray-700">{detail.text}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                    <h4 className="font-semibold text-blue-900 mb-3">💡 Key Insights</h4>
                    <ul className="space-y-2">
                      {matchingData.insights.map((insight, index) => (
                        <li key={index} className="flex items-start">
                          <span className="text-blue-500 mr-2 mt-0.5">•</span>
                          <span className="text-blue-800 text-sm">{insight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {activeTab === 'requirements' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                      <h4 className="font-semibold text-green-900 mb-4">✅ Requirements You Meet</h4>
                      <div className="space-y-3">
                        {matchingData.requirements.met.map((req, index) => (
                          <div key={index} className="flex items-start">
                            <span className="text-green-500 mr-2 mt-0.5">✓</span>
                            <div>
                              <div className="font-medium text-green-900">{req.title}</div>
                              <div className="text-sm text-green-700">{req.description}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                      <h4 className="font-semibold text-red-900 mb-4">❌ Requirements You Don't Meet</h4>
                      <div className="space-y-3">
                        {matchingData.requirements.notMet.map((req, index) => (
                          <div key={index} className="flex items-start">
                            <span className="text-red-500 mr-2 mt-0.5">✗</span>
                            <div>
                              <div className="font-medium text-red-900">{req.title}</div>
                              <div className="text-sm text-red-700">{req.description}</div>
                              {req.suggestion && (
                                <div className="text-xs text-red-600 mt-1">
                                  <strong>Suggestion:</strong> {req.suggestion}
                                </div>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                    <h4 className="font-semibold text-yellow-900 mb-4">⚠️ Areas for Improvement</h4>
                    <div className="space-y-3">
                      {matchingData.improvements.map((improvement, index) => (
                        <div key={index} className="bg-white rounded-lg p-4">
                          <div className="font-medium text-yellow-900 mb-2">{improvement.area}</div>
                          <div className="text-sm text-yellow-800 mb-2">{improvement.description}</div>
                          <div className="text-xs text-yellow-700">
                            <strong>Action:</strong> {improvement.action}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'strategy' && (
                <div className="space-y-6">
                  <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
                    <h4 className="font-semibold text-purple-900 mb-4">🎯 Recommended Approach</h4>
                    <p className="text-purple-800 mb-4">{matchingData.strategy.approach}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <h5 className="font-medium text-purple-900 mb-2">Best Contact Method</h5>
                        <p className="text-sm text-purple-800">{matchingData.strategy.contactMethod}</p>
                      </div>
                      <div>
                        <h5 className="font-medium text-purple-900 mb-2">Optimal Timing</h5>
                        <p className="text-sm text-purple-800">{matchingData.strategy.timing}</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-gray-50 rounded-lg p-6">
                      <h4 className="font-semibold text-gray-900 mb-4">📝 Key Points to Emphasize</h4>
                      <ul className="space-y-2">
                        {matchingData.strategy.keyPoints.map((point, index) => (
                          <li key={index} className="flex items-start">
                            <span className="text-purple-500 mr-2 mt-0.5">•</span>
                            <span className="text-gray-700 text-sm">{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-gray-50 rounded-lg p-6">
                      <h4 className="font-semibold text-gray-900 mb-4">🚫 Things to Avoid</h4>
                      <ul className="space-y-2">
                        {matchingData.strategy.avoid.map((item, index) => (
                          <li key={index} className="flex items-start">
                            <span className="text-red-500 mr-2 mt-0.5">•</span>
                            <span className="text-gray-700 text-sm">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                    <h4 className="font-semibold text-blue-900 mb-4">📧 Sample Introduction Email</h4>
                    <div className="bg-white rounded-lg p-4 font-mono text-sm text-gray-700 whitespace-pre-line">
                      {matchingData.strategy.sampleEmail}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'timeline' && (
                <div className="space-y-6">
                  <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg p-6">
                    <h4 className="font-semibold text-gray-900 mb-4">⏰ Recommended Timeline</h4>
                    <div className="space-y-4">
                      {matchingData.timeline.phases.map((phase, index) => (
                        <div key={index} className="flex items-start">
                          <div className="flex-shrink-0 w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center text-sm font-medium mr-4">
                            {index + 1}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <h5 className="font-medium text-gray-900">{phase.title}</h5>
                              <span className="text-sm text-gray-500">{phase.duration}</span>
                            </div>
                            <p className="text-sm text-gray-600 mb-2">{phase.description}</p>
                            <div className="text-xs text-purple-600">
                              <strong>Actions:</strong> {phase.actions.join(', ')}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
                      <div className="text-2xl font-bold text-green-600 mb-1">
                        {matchingData.timeline.estimatedResponse}
                      </div>
                      <div className="text-sm text-green-800">Expected Response Time</div>
                    </div>
                    
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
                      <div className="text-2xl font-bold text-blue-600 mb-1">
                        {matchingData.timeline.meetingProbability}%
                      </div>
                      <div className="text-sm text-blue-800">Meeting Probability</div>
                    </div>
                    
                    <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 text-center">
                      <div className="text-2xl font-bold text-purple-600 mb-1">
                        {matchingData.timeline.decisionTimeframe}
                      </div>
                      <div className="text-sm text-purple-800">Decision Timeframe</div>
                    </div>
                  </div>

                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                    <h4 className="font-semibold text-yellow-900 mb-3">💡 Timeline Tips</h4>
                    <ul className="space-y-2">
                      {matchingData.timeline.tips.map((tip, index) => (
                        <li key={index} className="flex items-start">
                          <span className="text-yellow-500 mr-2 mt-0.5">•</span>
                          <span className="text-yellow-800 text-sm">{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex justify-between items-center pt-6 border-t border-gray-200">
                <div className="text-sm text-gray-500">
                  Analysis updated {new Date(matchingData.lastUpdated).toLocaleDateString()}
                </div>
                <div className="flex space-x-3">
                  <button
                    onClick={() => window.open(`mailto:${vc.email}`, '_blank')}
                    className="px-4 py-2 border border-purple-600 text-purple-600 rounded-lg hover:bg-purple-50 transition-colors"
                  >
                    Send Email
                  </button>
                  <button
                    onClick={onClose}
                    className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                  >
                    Close Analysis
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🎯</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Matching Analysis Unavailable</h3>
              <p className="text-gray-600 mb-4">
                Unable to generate matching analysis at the moment.
              </p>
              <button
                onClick={loadMatchingData}
                className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors"
              >
                Retry Analysis
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VCMatchingModal;

