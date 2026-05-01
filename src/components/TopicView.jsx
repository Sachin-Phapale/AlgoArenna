import React, { useState } from 'react';
import ProblemCard from './ProblemCard';

const TopicView = ({
  problems,
  onStarToggle,
  onStatusUpdate,
  onNotesOpen,
  selectedTopic,
  onTopicSelect
}) => {
  const [expandedTopics, setExpandedTopics] = useState(new Set());
  const [expandedPatterns, setExpandedPatterns] = useState(new Set());

  // Group problems by topic (dataStructure)
  const problemsByTopic = problems.reduce((acc, problem) => {
    const topic = problem.dataStructure;
    if (!acc[topic]) {
      acc[topic] = [];
    }
    acc[topic].push(problem);
    return acc;
  }, {});

  // Get topics in original order (as they appear in the data)
  const sortedTopics = Object.keys(problemsByTopic);

  const toggleTopicExpansion = (topic) => {
    const newExpanded = new Set(expandedTopics);
    if (newExpanded.has(topic)) {
      newExpanded.delete(topic);
    } else {
      newExpanded.add(topic);
    }
    setExpandedTopics(newExpanded);
  };

  const togglePatternExpansion = (patternKey) => {
    const newExpanded = new Set(expandedPatterns);
    if (newExpanded.has(patternKey)) {
      newExpanded.delete(patternKey);
    } else {
      newExpanded.add(patternKey);
    }
    setExpandedPatterns(newExpanded);
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty.toLowerCase()) {
      case 'easy':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'hard':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getProgressStats = (topicProblems) => {
    const total = topicProblems.length;
    const solved = topicProblems.filter(p => p.status === 'Solved').length;
    const partiallySolved = topicProblems.filter(p => p.status === 'Partially Solved').length;
    const percentage = total > 0 ? Math.round((solved / total) * 100) : 0;
    return { total, solved, partiallySolved, percentage };
  };

  const getPatternKey = (topic, pattern) => `${topic}-${pattern}`;

  return (
    <div className="space-y-4">
      {sortedTopics.map((topic) => {
        const topicProblems = problemsByTopic[topic];
        const isExpanded = expandedTopics.has(topic);
        const isSelected = selectedTopic === topic;
        const { total, solved, partiallySolved, percentage } = getProgressStats(topicProblems);

        // Group problems by pattern within this topic and maintain original order
        const problemsByPattern = topicProblems.reduce((acc, problem) => {
          const pattern = problem.pattern;
          if (!acc[pattern]) {
            acc[pattern] = [];
          }
          acc[pattern].push(problem);
          return acc;
        }, {});

        // Get patterns in original order (as they appear in the data)
        const sortedPatterns = Object.keys(problemsByPattern);

        return (
          <div key={topic} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            {/* Topic Header */}
            <div
              className={`px-6 py-4 cursor-pointer transition-colors ${
                isSelected
                  ? 'bg-primary bg-opacity-10 border-primary border-b'
                  : 'bg-gray-50 hover:bg-gray-100'
              }`}
              onClick={() => {
                toggleTopicExpansion(topic);
                onTopicSelect(topic);
              }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <button
                    className="text-gray-500 hover:text-gray-700 transition-transform"
                    style={{
                      transform: isExpanded ? 'rotate(90deg)' : 'rotate(0deg)'
                    }}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                  <h3 className={`text-lg font-semibold ${isSelected ? 'text-primary' : 'text-gray-900'}`}>
                    {topic}
                  </h3>
                  <span className="text-sm text-gray-500 bg-gray-200 px-2 py-1 rounded-full">
                    {total} problems
                  </span>
                </div>

                <div className="flex items-center space-x-3">
                  {/* Progress Bar */}
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center space-x-1 text-sm text-gray-600">
                      <span>{solved}/{total}</span>
                      <span>({percentage}%)</span>
                    </div>
                    <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-green-500 transition-all duration-300"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>

                  {isSelected && (
                    <div className="text-primary">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Topic Problems by Pattern */}
            {isExpanded && (
              <div className="px-6 py-4 space-y-4">
                {sortedPatterns.map((pattern) => {
                  const patternProblems = problemsByPattern[pattern];
                  const patternKey = getPatternKey(topic, pattern);
                  const patternIsExpanded = expandedPatterns.has(patternKey);
                  const patternStats = getProgressStats(patternProblems);

                  return (
                    <div key={patternKey} className="border border-gray-200 rounded-lg overflow-hidden">
                      {/* Pattern Header */}
                      <div
                        className="px-4 py-3 bg-gray-50 border-b border-gray-200 cursor-pointer hover:bg-gray-100 transition-colors"
                        onClick={() => togglePatternExpansion(patternKey)}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <button
                              className="text-gray-500 hover:text-gray-700 transition-transform"
                              style={{
                                transform: patternIsExpanded ? 'rotate(90deg)' : 'rotate(0deg)'
                              }}
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                              </svg>
                            </button>
                            <span className="font-medium text-gray-900">{pattern}</span>
                            <span className="text-sm text-gray-500 bg-white px-2 py-0.5 rounded border">
                              {patternProblems.length} problems
                            </span>
                          </div>

                          {/* Pattern Progress */}
                          <div className="flex items-center space-x-2">
                            <div className="text-sm text-gray-600">
                              {patternStats.solved}/{patternStats.total}
                            </div>
                            <div className="w-16 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-green-500 transition-all duration-300"
                                style={{ width: `${patternStats.percentage}%` }}
                              />
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Pattern Problems */}
                      {patternIsExpanded && (
                        <div className="p-4 space-y-3">
                          {patternProblems.map((problem) => (
                            <ProblemCard
                              key={problem.id}
                              problem={problem}
                              onStarToggle={onStarToggle}
                              onStatusUpdate={onStatusUpdate}
                              onNotesOpen={onNotesOpen}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default TopicView;
