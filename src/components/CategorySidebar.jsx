import React, { useState, useEffect, useMemo, useCallback } from 'react';

// --- SVG Icon Components ---
const MenuIcon = () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg>;
const CloseIcon = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>;
const CollapseIcon = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 19l-7-7 7-7m8 14l-7-7 7-7" /></svg>;
const ExpandIcon = () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 5l7 7-7 7M5 5l7 7-7 7" /></svg>;
const ChevronIcon = ({ isExpanded }) => (
  <svg className={`w-4 h-4 transition-transform duration-200 ${isExpanded ? 'rotate-90' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
  </svg>
);

const CategorySidebar = ({
  dataStructures = [],
  selectedTopic,
  onTopicSelect,
  problems = [],
  revisionCounts = {},
  onIncrementRevision,
  onResetRevision,
  onResetAllRevisions,
  isCollapsed: isExternallyCollapsed,
  onCollapseChange,
  // ... other props
}) => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [expandedCategories, setExpandedCategories] = useState(new Set());

  const isControlled = isExternallyCollapsed !== undefined;
  const isCollapsed = isControlled ? isExternallyCollapsed : false;

  const setCollapsed = (newState) => {
    if (onCollapseChange) {
      onCollapseChange(newState);
    }
  };

  useEffect(() => {
    const handleResize = () => { if (window.innerWidth >= 1024) setIsMobileOpen(false); };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleCategoryExpansion = (category) => {
    setExpandedCategories(prev => {
      const newSet = new Set(prev);
      newSet.has(category) ? newSet.delete(category) : newSet.add(category);
      return newSet;
    });
  };

  const getCategoryStats = useCallback((category) => {
    const categoryProblems = problems.filter(p => p.dataStructure === category);
    const total = categoryProblems.length;
    const solved = categoryProblems.filter(p => p.status === 'Solved').length;
    const percentage = total > 0 ? Math.round((solved / total) * 100) : 0;
    return {
      total,
      solved,
      starred: categoryProblems.filter(p => p.starred).length,
      percentage,
    };
  }, [problems]);

  const summaryStats = useMemo(() => ({
    totalProblems: problems.length,
    totalRevisions: Object.values(revisionCounts).reduce((sum, count) => sum + count, 0),
    overallProgress: problems.length > 0 ? Math.round((problems.filter(p => p.status === 'Solved').length / problems.length) * 100) : 0
  }), [problems, revisionCounts]);

  const handleTopicSelect = (topic) => {
    onTopicSelect(topic);
    setIsMobileOpen(false);
  };

  return (
    <>
      {!isMobileOpen && (
        <button onClick={() => setIsMobileOpen(true)} className="lg:hidden fixed top-4 left-4 z-[60] p-2 bg-white rounded-lg shadow-lg border" aria-label="Open sidebar">
          <MenuIcon />
        </button>
      )}
      {isMobileOpen && <div className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40" onClick={() => setIsMobileOpen(false)} />}

      <aside
        className={`
          fixed inset-y-0 left-0 z-50 flex flex-col bg-white shadow-lg border-r
          transform transition-all duration-300 ease-in-out
          w-72 -translate-x-full
          lg:relative lg:translate-x-0 
          ${isMobileOpen ? 'translate-x-0' : ''}
          ${isCollapsed ? 'lg:w-16' : 'lg:w-72'}
        `}
      >
        <div className={`flex items-center p-4 ${isCollapsed ? 'justify-center' : 'justify-between'} border-b shrink-0`}>
          {!isCollapsed && <h2 className="text-xl font-bold text-gray-900">Categories</h2>}
          <button onClick={() => setCollapsed(!isCollapsed)} className="hidden lg:block p-2 text-gray-600 hover:bg-gray-100 rounded-lg" title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}>
            {isCollapsed ? <ExpandIcon /> : <CollapseIcon />}
          </button>
          <button onClick={() => setIsMobileOpen(false)} className="lg:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg" aria-label="Close sidebar">
            <CloseIcon />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-4">
          <div className={`transition-opacity duration-200 ${isCollapsed ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
            <button
              onClick={() => handleTopicSelect('')}
              className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-200 flex items-center justify-between ${!selectedTopic ? 'bg-primary text-white shadow-md' : 'text-gray-700 hover:bg-gray-50 border'}`}
            >
              <span className="font-medium">All Problems</span>
              <span className={`text-sm px-2 py-1 rounded-full ${!selectedTopic ? 'bg-white bg-opacity-20' : 'bg-gray-100'}`}>{summaryStats.totalProblems}</span>
            </button>
            <div className="space-y-2 pt-4">
              {dataStructures.map((ds) => {
                const isExpanded = expandedCategories.has(ds);
                const isSelected = selectedTopic === ds;
                const stats = getCategoryStats(ds);
                return (
                  <div key={ds} className="border rounded-lg overflow-hidden transition-shadow hover:shadow-md">
                    <button
                      onClick={() => { toggleCategoryExpansion(ds); onTopicSelect(ds); }}
                      className={`w-full text-left px-4 py-3 transition-colors ${isSelected ? 'bg-primary text-white' : 'hover:bg-gray-50'}`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <ChevronIcon isExpanded={isExpanded} />
                          <span className="font-medium">{ds}</span>
                        </div>
                        <span className={`text-sm px-2 py-1 rounded-full ${isSelected ? 'bg-white bg-opacity-20' : 'bg-gray-200'}`}>{stats.total}</span>
                      </div>
                      <div className="mt-2 w-full bg-gray-200 rounded-full h-1.5">
                        <div className={`h-1.5 rounded-full ${isSelected ? 'bg-white' : 'bg-green-500'}`} style={{ width: `${stats.percentage}%` }} />
                      </div>
                    </button>
                    {isExpanded && (
                      <div className="px-4 py-3 bg-gray-50 border-t text-xs text-gray-600 space-y-1">
                        <div className="flex justify-between">
                          <span>Solved:</span>
                          <span className="font-medium text-green-600">{stats.solved}/{stats.total}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Starred:</span>
                          <span className="font-medium text-yellow-600">{stats.starred}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Revisions:</span>
                          <span className="font-medium text-blue-600">{revisionCounts[ds] || 0}</span>
                        </div>
                        <div className="mt-3 pt-2 border-t flex space-x-1">
                          <button
                            onClick={(e) => { e.stopPropagation(); onIncrementRevision(ds); }}
                            className="flex-1 px-2 py-1 text-xs bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
                          >
                            +1 Rev
                          </button>
                          <button
                            onClick={(e) => { e.stopPropagation(); onResetRevision(ds); }}
                            className="flex-1 px-2 py-1 text-xs bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors"
                          >
                            Reset
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            <div className="mt-8 pt-6 border-t text-sm text-gray-600 space-y-2">
              <div className="flex justify-between font-medium">
                <span>Total Problems:</span>
                <span className="text-primary-600">{summaryStats.totalProblems}</span>
              </div>
              <div className="flex justify-between font-medium">
                <span>Total Revisions:</span>
                <span className="text-blue-600">{summaryStats.totalRevisions}</span>
              </div>
              <div className="flex justify-between font-medium">
                <span>Overall Progress:</span>
                <span className="text-green-600">{summaryStats.overallProgress}%</span>
              </div>
              <div className="mt-4 pt-4 border-t">
                <button
                  onClick={() => { onResetAllRevisions(); setIsMobileOpen(false); }}
                  className="w-full py-2 text-xs bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
                >
                  Reset All Revisions
                </button>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default CategorySidebar;