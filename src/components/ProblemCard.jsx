import React from 'react';

const ProblemCard = ({ problem, onStarToggle, onStatusUpdate, onNotesOpen }) => {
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

  const getStatusColor = (status) => {
    switch (status) {
      case 'Solved':
        return 'bg-green-100 text-green-800';
      case 'Partially Solved':
        return 'bg-yellow-100 text-yellow-800';
      case 'Not Solved':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          {/* Problem Header */}
          <div className="flex items-center space-x-3 mb-2">
            {/* Star Button */}
            <button
              onClick={() => onStarToggle(problem.id)}
              className={`p-1 rounded-full transition-colors ${
                problem.starred
                  ? 'text-yellow-500 hover:text-yellow-600'
                  : 'text-gray-300 hover:text-yellow-400'
              }`}
            >
              <svg className="h-4 w-4" fill={problem.starred ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
              </svg>
            </button>

            {/* Problem Name and Link */}
            <div className="flex-1">
              <a
                href={problem.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800 font-medium hover:underline"
              >
                {problem.name}
              </a>
              {problem.starred && (
                <span className="ml-2 inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium bg-yellow-100 text-yellow-800">
                  ⭐
                </span>
              )}
            </div>
          </div>

          {/* Problem Details */}
          <div className="text-sm text-gray-500 mb-3 space-y-1">
            <div className="flex items-center space-x-4">
              <span>Pattern: {problem.pattern}</span>
              <span>#{problem.problemNo}</span>
            </div>
          </div>

          {/* Problem Meta */}
          <div className="flex items-center space-x-3">
            {/* Platform */}
            <span className="text-sm text-gray-600 px-2 py-1 bg-gray-100 rounded">
              {problem.platform}
            </span>

            {/* Difficulty */}
            <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getDifficultyColor(problem.difficulty)}`}>
              {problem.difficulty}
            </span>

            {/* Status */}
            <select
              value={problem.status}
              onChange={(e) => onStatusUpdate(problem.id, e.target.value)}
              className={`text-sm rounded px-2 py-1 border-0 focus:ring-2 focus:ring-primary ${getStatusColor(problem.status)}`}
            >
              <option value="Not Solved">Not Solved</option>
              <option value="Partially Solved">Partially Solved</option>
              <option value="Solved">Solved</option>
            </select>
          </div>
        </div>

        {/* Notes Button */}
        <button
          onClick={() => onNotesOpen(problem)}
          className="ml-4 p-2 text-primary hover:text-primary-dark hover:bg-primary hover:bg-opacity-10 rounded-full transition-colors"
          title="Add/Edit Notes"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default ProblemCard;
