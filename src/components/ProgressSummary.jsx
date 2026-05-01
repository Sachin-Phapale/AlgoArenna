import React from 'react';

const ProgressSummary = ({ total, solved, partiallySolved, notSolved }) => {
  const solvedPercentage = total > 0 ? Math.round((solved / total) * 100) : 0;
  const partiallySolvedPercentage = total > 0 ? Math.round((partiallySolved / total) * 100) : 0;
  const notSolvedPercentage = total > 0 ? Math.round((notSolved / total) * 100) : 0;

  return (
    <div className="space-y-4 sm:space-y-0 sm:flex sm:items-center sm:space-x-4 sm:space-x-6">
      {/* Desktop Layout */}
      <div className="hidden sm:flex sm:items-center sm:space-x-6">
        {/* Total Problems */}
        <div className="text-center">
          <div className="text-xl sm:text-2xl font-bold text-gray-900">{total}</div>
          <div className="text-xs sm:text-sm text-gray-500">Total</div>
        </div>

        {/* Solved */}
        <div className="text-center">
          <div className="text-xl sm:text-2xl font-bold text-green-600">{solved}</div>
          <div className="text-xs sm:text-sm text-gray-500">Solved</div>
          <div className="text-xs text-green-500">{solvedPercentage}%</div>
        </div>

        {/* Partially Solved */}
        <div className="text-center">
          <div className="text-xl sm:text-2xl font-bold text-yellow-600">{partiallySolved}</div>
          <div className="text-xs sm:text-sm text-gray-500">Partial</div>
          <div className="text-xs text-yellow-500">{partiallySolvedPercentage}%</div>
        </div>

        {/* Not Solved */}
        <div className="text-center">
          <div className="text-xl sm:text-2xl font-bold text-red-600">{notSolved}</div>
          <div className="text-xs sm:text-sm text-gray-500">Unsolved</div>
          <div className="text-xs text-red-500">{notSolvedPercentage}%</div>
        </div>

        {/* Progress Bar */}
        <div className="flex-1 max-w-32">
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-green-500 h-2 rounded-l-full"
              style={{ width: `${solvedPercentage}%` }}
            ></div>
          </div>
          <div className="text-xs text-gray-500 mt-1">Progress</div>
        </div>
      </div>

      {/* Mobile Layout */}
      <div className="sm:hidden space-y-3">
        {/* Summary Cards */}
        <div className="grid grid-cols-2 gap-3">
          {/* Total */}
          <div className="bg-gray-50 rounded-lg p-3 text-center">
            <div className="text-lg font-bold text-gray-900">{total}</div>
            <div className="text-xs text-gray-500">Total</div>
          </div>

          {/* Solved */}
          <div className="bg-green-50 rounded-lg p-3 text-center">
            <div className="text-lg font-bold text-green-600">{solved}</div>
            <div className="text-xs text-gray-500">Solved</div>
          </div>

          {/* Partially Solved */}
          <div className="bg-yellow-50 rounded-lg p-3 text-center">
            <div className="text-lg font-bold text-yellow-600">{partiallySolved}</div>
            <div className="text-xs text-gray-500">Partial</div>
          </div>

          {/* Not Solved */}
          <div className="bg-red-50 rounded-lg p-3 text-center">
            <div className="text-lg font-bold text-red-600">{notSolved}</div>
            <div className="text-xs text-gray-500">Unsolved</div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="bg-white rounded-lg p-3 border border-gray-200">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-700">Overall Progress</span>
            <span className="text-sm font-bold text-green-600">{solvedPercentage}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-green-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${solvedPercentage}%` }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressSummary;
