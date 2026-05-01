import React from 'react';

const SearchFilter = ({
  searchTerm,
  onSearchChange,
  selectedDifficulty,
  onDifficultyChange,
  difficulties,
  selectedPlatform,
  onPlatformChange,
  platforms,
  selectedStatus,
  onStatusChange,
  selectedStarred,
  onStarredChange,
  filteredProblemsCount,
}) => {
  const handleClearFilters = () => {
    onSearchChange('');
    onDifficultyChange('');
    onPlatformChange('');
    onStatusChange('');
    onStarredChange('');
  };

  const hasActiveFilters = searchTerm || selectedDifficulty || selectedPlatform || selectedStatus || selectedStarred;

  return (
    <div className="space-y-4 sm:space-y-0 sm:flex sm:flex-wrap sm:items-center sm:gap-3 sm:gap-4">
      {/* Search Input */}
      <div className="flex-1 min-w-0 sm:min-w-64">
        <div className="relative">
          <input
            type="text"
            placeholder="Search problems, platforms, or patterns..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-sm sm:text-base"
          />
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Filters Row - Desktop */}
      <div className="hidden sm:flex sm:flex-wrap sm:items-center sm:gap-3">
        {/* Difficulty Filter */}
        <div className="min-w-32">
          <select
            value={selectedDifficulty}
            onChange={(e) => onDifficultyChange(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
          >
            <option value="">All Difficulties</option>
            {difficulties.map((difficulty) => (
              <option key={difficulty} value={difficulty}>
                {difficulty}
              </option>
            ))}
          </select>
        </div>

        {/* Platform Filter */}
        <div className="min-w-32">
          <select
            value={selectedPlatform}
            onChange={(e) => onPlatformChange(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
          >
            <option value="">All Platforms</option>
            {platforms.map((platform) => (
              <option key={platform} value={platform}>
                {platform}
              </option>
            ))}
          </select>
        </div>

        {/* Status Filter */}
        <div className="min-w-32">
          <select
            value={selectedStatus}
            onChange={(e) => onStatusChange(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
          >
            <option value="">All Status</option>
            <option value="Not Solved">Not Solved</option>
            <option value="Partially Solved">Partially Solved</option>
            <option value="Solved">Solved</option>
          </select>
        </div>

        {/* Starred Filter */}
        <div className="min-w-32">
          <select
            value={selectedStarred}
            onChange={(e) => onStarredChange(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
          >
            <option value="">All Problems</option>
            <option value="starred">⭐ Starred Only</option>
            <option value="unstarred">Not Starred</option>
          </select>
        </div>

        {/* Clear Filters Button */}
        {hasActiveFilters && (
          <button
            onClick={handleClearFilters}
            className="px-3 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-2 text-sm"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
            <span>Clear</span>
          </button>
        )}

        {/* Filter Summary */}
        {hasActiveFilters && (
          <div className="text-sm text-gray-600 ml-auto">
            {filteredProblemsCount || 0} problems found
          </div>
        )}
      </div>

      {/* Mobile Filter Buttons */}
      <div className="sm:hidden flex flex-wrap gap-2">
        {/* Difficulty Filter */}
        <select
          value={selectedDifficulty}
          onChange={(e) => onDifficultyChange(e.target.value)}
          className="flex-1 min-w-0 px-2 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
        >
          <option value="">Difficulty</option>
          {difficulties.map((difficulty) => (
            <option key={difficulty} value={difficulty}>
              {difficulty}
            </option>
          ))}
        </select>

        {/* Platform Filter */}
        <select
          value={selectedPlatform}
          onChange={(e) => onPlatformChange(e.target.value)}
          className="flex-1 min-w-0 px-2 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
        >
          <option value="">Platform</option>
          {platforms.map((platform) => (
            <option key={platform} value={platform}>
              {platform}
            </option>
          ))}
        </select>

        {/* Status Filter */}
        <select
          value={selectedStatus}
          onChange={(e) => onStatusChange(e.target.value)}
          className="flex-1 min-w-0 px-2 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
        >
          <option value="">Status</option>
          <option value="Not Solved">Not Solved</option>
          <option value="Partially Solved">Partially Solved</option>
          <option value="Solved">Solved</option>
        </select>

        {/* Starred Filter */}
        <select
          value={selectedStarred}
          onChange={(e) => onStarredChange(e.target.value)}
          className="flex-1 min-w-0 px-2 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
        >
          <option value="">All</option>
          <option value="starred">⭐ Starred</option>
          <option value="unstarred">Not Starred</option>
        </select>

        {/* Clear Filters Button */}
        {hasActiveFilters && (
          <button
            onClick={handleClearFilters}
            className="px-2 py-2 text-gray-600 border border-gray-300 rounded hover:bg-gray-50 transition-colors flex items-center justify-center"
            title="Clear Filters"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* Mobile Filter Summary */}
      <div className="sm:hidden text-sm text-gray-600 text-center">
        {filteredProblemsCount || 0} problems found
      </div>
    </div>
  );
};

export default SearchFilter;
