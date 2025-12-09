import React, { useState, useMemo, useEffect } from 'react';
import { MapView } from './components/MapView';
import { IntroModal } from './components/IntroModal';
import { Chatbot } from './components/Chatbot';
import { BRUSSELS_RESOURCES } from './constants';
import { ResourceType, FilterState } from './types';
import { Baby, Info } from 'lucide-react';

const App: React.FC = () => {
  // State for filters
  const [filters, setFilters] = useState<FilterState>({
    type: 'All',
    childSupportOnly: false,
  });

  // State for Intro/Emergency Modal
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Check for first visit
  useEffect(() => {
    const hasSeen = localStorage.getItem('trusted_finder_seen');
    if (!hasSeen) {
      setIsModalOpen(true);
    }
  }, []);

  const handleDismissModal = () => {
    localStorage.setItem('trusted_finder_seen', 'true');
    setIsModalOpen(false);
  };

  const handleShowInfo = () => {
    setIsModalOpen(true);
  };

  // Chatbot handler
  const handleChatbotUpdate = (type: ResourceType | 'All', childSupport: boolean) => {
    setFilters({
      type,
      childSupportOnly: childSupport,
    });
  };

  // Filter Logic
  const filteredResources = useMemo(() => {
    return BRUSSELS_RESOURCES.filter((resource) => {
      // 1. Filter by Type
      if (filters.type !== 'All' && resource.type !== filters.type) {
        return false;
      }
      // 2. Filter by Child Support
      if (filters.childSupportOnly && !resource.child_support) {
        return false;
      }
      return true;
    });
  }, [filters]);

  const toggleTypeFilter = (type: ResourceType | 'All') => {
    setFilters((prev) => ({ ...prev, type }));
  };

  const toggleChildFilter = () => {
    setFilters((prev) => ({ ...prev, childSupportOnly: !prev.childSupportOnly }));
  };

  return (
    <div className="flex h-screen w-full flex-col bg-gray-100 overflow-hidden">
      {/* Intro & Emergency Modal */}
      <IntroModal isOpen={isModalOpen} onDismiss={handleDismissModal} />

      {/* Header Bar */}
      <header className="z-20 flex flex-col bg-pink-600 text-white shadow-md">
        <div className="flex items-center justify-between px-4 py-3">
          <div>
            <h1 className="text-xl font-bold tracking-tight">Trusted Resource Finder</h1>
            <p className="text-xs text-pink-200">Brussels, Belgium</p>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="relative flex-1 w-full overflow-hidden">
        
        {/* Top Controls Container */}
        <div className="absolute top-4 left-4 right-4 z-[1000] flex justify-between pointer-events-none">
          
          {/* Left Side: Filter Chips */}
          <div className="flex flex-col gap-2 pointer-events-auto max-w-[75%]">
            {/* Row 1: Type Filters */}
            <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
              <button
                onClick={() => toggleTypeFilter('All')}
                className={`flex-shrink-0 rounded-full px-4 py-2 text-sm font-bold shadow-md transition-all ${
                  filters.type === 'All'
                    ? 'bg-gray-800 text-white ring-2 ring-gray-600'
                    : 'bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                All
              </button>
              <button
                onClick={() => toggleTypeFilter('Food')}
                className={`flex-shrink-0 rounded-full px-4 py-2 text-sm font-bold shadow-md transition-all ${
                  filters.type === 'Food'
                    ? 'bg-red-500 text-white ring-2 ring-red-300'
                    : 'bg-white text-red-600 hover:bg-red-50'
                }`}
              >
                Food
              </button>
              <button
                onClick={() => toggleTypeFilter('Shelter')}
                className={`flex-shrink-0 rounded-full px-4 py-2 text-sm font-bold shadow-md transition-all ${
                  filters.type === 'Shelter'
                    ? 'bg-blue-600 text-white ring-2 ring-blue-300'
                    : 'bg-white text-blue-600 hover:bg-blue-50'
                }`}
              >
                Shelter
              </button>
            </div>

            {/* Row 2: Child Filter */}
            <div className="flex">
              <button
                onClick={toggleChildFilter}
                className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold shadow-md transition-all ${
                  filters.childSupportOnly
                    ? 'bg-pink-100 text-pink-700 ring-2 ring-pink-500'
                    : 'bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Baby size={16} />
                {filters.childSupportOnly ? 'Child Support Only' : 'Filter Child Support'}
              </button>
            </div>
          </div>

          {/* Right Side: Emergency / Info Button (Fixed to Upper Right of Map View) */}
          <div className="pointer-events-auto">
            <button 
              onClick={handleShowInfo}
              className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-pink-600 shadow-xl ring-1 ring-gray-200 hover:bg-gray-50 active:scale-95 transition-all"
              aria-label="Emergency Info"
            >
              <Info size={24} strokeWidth={2.5} />
            </button>
          </div>
        </div>

        {/* Chatbot Assistant (Bottom Right) */}
        <Chatbot onUpdateFilters={handleChatbotUpdate} />

        {/* Map View */}
        <MapView resources={filteredResources} />

      </main>
    </div>
  );
};

export default App;