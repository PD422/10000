import React, { useState, useEffect } from 'react';
import { aiService } from '../services/aiService';
import { authService } from '../services/authService';

const AIAnalysisModal = ({ isOpen, onClose, project }) => {
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    if (isOpen && project) {
      loadUserData();
      loadAnalysis();
    }
  }, [isOpen, project]);

  const loadUserData = async () => {
    try {
      const currentUser = await authService.getCurrentUser();
      setUser(currentUser);
    } catch (error) {
      console.error('Failed to load user data:', error);
    }
  };

  const loadAnalysis = async () => {
    if (!user) return; // Wait for user authentication
    
    setLoading(true);
    try {
      const analysisData = await aiService.analyzeProject(project.id);
      setAnalysis(analysisData);
    } catch (error) {
      console.error('AI analysis failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-600 bg-green-100';
    if (score >= 60) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  const getScoreIcon = (score) => {
    if (score >= 80) return '🟢';
    if (score >= 60) return '🟡';
    return '🔴';
  };

  if (!isOpen || !project) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Modal Header */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="text-2xl mr-3">🤖</div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900">
                  AI Analysis: {project.name}
                </h2>
                <p className="text-sm text-gray-600">
                  Comprehensive AI-powered investment analysis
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
              <span className="ml-3 text-gray-600">Analyzing project with AI...</span>
            </div>
          ) : analysis ? (
            <>
              {/* Overall Score */}
              <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg text-white p-6 mb-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Overall Investment Score</h3>
                    <p className="opacity-90">
                      Based on comprehensive AI analysis of {analysis.dataPoints} data points
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold">{analysis.overallScore}</div>
                    <div className="text-sm opacity-80">out of 100</div>
                    <div className="text-2xl mt-2">{getScoreIcon(analysis.overallScore)}</div>
                  </div>
                </div>
              </div>

              {/* Tabs */}
              <div className="border-b border-gray-200 mb-6">
                <nav className="flex space-x-8">
                  {[
                    { id: 'overview', name: 'Overview', icon: '📊' },
                    { id: 'scores', name: 'Detailed Scores', icon: '📈' },
                    { id: 'insights', name: 'AI Insights', icon: '💡' },
                    { id: 'risks', name: 'Risk Analysis', icon: '⚠️' }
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
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                      <h4 className="font-semibold text-green-900 mb-2">🎯 Investment Recommendation</h4>
                      <p className="text-green-800 text-sm">{analysis.recommendation}</p>
                    </div>
                    
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <h4 className="font-semibold text-blue-900 mb-2">💰 Suggested Investment</h4>
                      <p className="text-blue-800 text-sm">
                        ${analysis.suggestedInvestment?.toLocaleString()} - ${analysis.suggestedInvestmentMax?.toLocaleString()}
                      </p>
                    </div>
                    
                    <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                      <h4 className="font-semibold text-purple-900 mb-2">⏱️ Investment Timeline</h4>
                      <p className="text-purple-800 text-sm">{analysis.timeline}</p>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-6">
                    <h4 className="font-semibold text-gray-900 mb-4">📋 Executive Summary</h4>
                    <p className="text-gray-700 leading-relaxed">{analysis.executiveSummary}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">✅ Key Strengths</h4>
                      <ul className="space-y-2">
                        {analysis.strengths.map((strength, index) => (
                          <li key={index} className="flex items-start">
                            <span className="text-green-500 mr-2 mt-0.5">•</span>
                            <span className="text-gray-700 text-sm">{strength}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">⚠️ Areas of Concern</h4>
                      <ul className="space-y-2">
                        {analysis.concerns.map((concern, index) => (
                          <li key={index} className="flex items-start">
                            <span className="text-yellow-500 mr-2 mt-0.5">•</span>
                            <span className="text-gray-700 text-sm">{concern}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'scores' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {analysis.detailedScores.map((category) => (
                      <div key={category.name} className="bg-gray-50 rounded-lg p-6">
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="font-semibold text-gray-900">{category.name}</h4>
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${getScoreColor(category.score)}`}>
                            {category.score}/100
                          </span>
                        </div>
                        
                        <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
                          <div
                            className={`h-2 rounded-full ${
                              category.score >= 80 ? 'bg-green-500' :
                              category.score >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${category.score}%` }}
                          ></div>
                        </div>
                        
                        <p className="text-gray-600 text-sm mb-3">{category.description}</p>
                        
                        <div className="space-y-2">
                          {category.factors.map((factor, index) => (
                            <div key={index} className="flex justify-between text-sm">
                              <span className="text-gray-600">{factor.name}</span>
                              <span className={`font-medium ${
                                factor.score >= 80 ? 'text-green-600' :
                                factor.score >= 60 ? 'text-yellow-600' : 'text-red-600'
                              }`}>
                                {factor.score}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'insights' && (
                <div className="space-y-6">
                  {analysis.insights.map((insight, index) => (
                    <div key={index} className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                      <div className="flex items-start">
                        <div className="text-2xl mr-4">{insight.icon}</div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-blue-900 mb-2">{insight.title}</h4>
                          <p className="text-blue-800 mb-3">{insight.description}</p>
                          <div className="bg-white rounded-lg p-3">
                            <div className="text-sm text-gray-600 mb-1">Confidence Level:</div>
                            <div className="flex items-center">
                              <div className="w-full bg-gray-200 rounded-full h-2 mr-3">
                                <div
                                  className="bg-blue-500 h-2 rounded-full"
                                  style={{ width: `${insight.confidence}%` }}
                                ></div>
                              </div>
                              <span className="text-sm font-medium text-blue-600">{insight.confidence}%</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'risks' && (
                <div className="space-y-6">
                  <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                    <h4 className="font-semibold text-red-900 mb-4">🚨 High Priority Risks</h4>
                    <div className="space-y-3">
                      {analysis.risks.high.map((risk, index) => (
                        <div key={index} className="bg-white rounded-lg p-4">
                          <div className="flex items-start justify-between mb-2">
                            <h5 className="font-medium text-red-900">{risk.title}</h5>
                            <span className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-xs font-medium">
                              High Risk
                            </span>
                          </div>
                          <p className="text-red-800 text-sm mb-2">{risk.description}</p>
                          <div className="text-xs text-red-600">
                            <strong>Mitigation:</strong> {risk.mitigation}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                    <h4 className="font-semibold text-yellow-900 mb-4">⚠️ Medium Priority Risks</h4>
                    <div className="space-y-3">
                      {analysis.risks.medium.map((risk, index) => (
                        <div key={index} className="bg-white rounded-lg p-4">
                          <div className="flex items-start justify-between mb-2">
                            <h5 className="font-medium text-yellow-900">{risk.title}</h5>
                            <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs font-medium">
                              Medium Risk
                            </span>
                          </div>
                          <p className="text-yellow-800 text-sm">{risk.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                    <h4 className="font-semibold text-green-900 mb-4">✅ Risk Mitigation Factors</h4>
                    <ul className="space-y-2">
                      {analysis.riskMitigation.map((factor, index) => (
                        <li key={index} className="flex items-start">
                          <span className="text-green-500 mr-2 mt-0.5">•</span>
                          <span className="text-green-800 text-sm">{factor}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex justify-between items-center pt-6 border-t border-gray-200">
                <div className="text-sm text-gray-500">
                  Analysis generated on {new Date(analysis.generatedAt).toLocaleDateString()}
                </div>
                <div className="flex space-x-3">
                  <button
                    onClick={() => window.print()}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Export Report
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
              <div className="text-6xl mb-4">🤖</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">AI Analysis Unavailable</h3>
              <p className="text-gray-600 mb-4">
                Unable to generate AI analysis for this project at the moment.
              </p>
              <button
                onClick={loadAnalysis}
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

export default AIAnalysisModal;

