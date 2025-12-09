import React, { useState } from 'react';
import { MessageCircle, X, ChevronRight, User, Bot } from 'lucide-react';
import { ResourceType } from '../types';

interface ChatbotProps {
  onUpdateFilters: (type: ResourceType | 'All', childSupport: boolean) => void;
}

type ChatStage = 'greeting' | 'type_selection' | 'child_check' | 'finished';

export const Chatbot: React.FC<ChatbotProps> = ({ onUpdateFilters }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [stage, setStage] = useState<ChatStage>('greeting');
  
  // Temporary state to hold selections before applying
  const [selectedType, setSelectedType] = useState<ResourceType | 'All'>('All');

  const handleOpen = () => {
    setIsOpen(true);
    setStage('greeting');
    setSelectedType('All');
  };

  const handleTypeSelect = (type: ResourceType) => {
    setSelectedType(type);
    setStage('child_check');
  };

  const handleChildSupport = (hasChildren: boolean) => {
    // Apply filters immediately
    onUpdateFilters(selectedType, hasChildren);
    setStage('finished');
  };

  const resetChat = () => {
    setStage('greeting');
    setSelectedType('All');
    onUpdateFilters('All', false); // Optional: reset map or keep previous? Usually reset for new chat.
  };

  return (
    <>
      {/* Floating Action Button */}
      {!isOpen && (
        <button
          onClick={handleOpen}
          className="fixed bottom-6 right-6 z-[1000] flex h-14 w-14 items-center justify-center rounded-full bg-pink-600 text-white shadow-xl transition-transform hover:scale-105 hover:bg-pink-700 active:scale-95"
          aria-label="Open Help Assistant"
        >
          <MessageCircle size={28} />
        </button>
      )}

      {/* Chat Window Overlay */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-[1000] flex w-[90vw] max-w-sm flex-col overflow-hidden rounded-2xl bg-white shadow-2xl animate-in slide-in-from-bottom-10 fade-in duration-300 sm:w-80">
          
          {/* Header */}
          <div className="flex items-center justify-between bg-pink-600 px-4 py-3 text-white">
            <div className="flex items-center gap-2">
              <Bot size={20} />
              <span className="font-bold">Help Assistant</span>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="rounded-full p-1 hover:bg-pink-700 active:scale-90"
            >
              <X size={18} />
            </button>
          </div>

          {/* Chat Content */}
          <div className="flex-1 space-y-4 bg-gray-50 p-4">
            
            {/* Stage: Greeting & Type Selection */}
            {(stage === 'greeting' || stage === 'type_selection') && (
              <>
                <div className="flex gap-3">
                  <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-pink-100 text-pink-600">
                    <Bot size={16} />
                  </div>
                  <div className="rounded-2xl rounded-tl-none bg-white p-3 text-sm text-gray-800 shadow-sm border border-gray-100">
                    <p>Hello. I'm here to help you find what you need quickly.</p>
                    <p className="mt-2 font-medium">Are you looking for Food Support or Housing Services right now?</p>
                  </div>
                </div>

                <div className="pl-11 flex flex-col gap-2">
                  <button
                    onClick={() => handleTypeSelect('Food')}
                    className="w-full rounded-xl bg-white px-4 py-3 text-left text-sm font-semibold text-pink-600 shadow-sm ring-1 ring-inset ring-pink-100 transition-colors hover:bg-pink-50 text-center"
                  >
                    🍎 Food Support
                  </button>
                  <button
                    onClick={() => handleTypeSelect('Shelter')}
                    className="w-full rounded-xl bg-white px-4 py-3 text-left text-sm font-semibold text-blue-600 shadow-sm ring-1 ring-inset ring-blue-100 transition-colors hover:bg-blue-50 text-center"
                  >
                    🏠 Housing Services
                  </button>
                </div>
              </>
            )}

            {/* Stage: Child Support Check */}
            {stage === 'child_check' && (
              <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-300">
                {/* User Bubble (Previous Choice) */}
                <div className="flex justify-end">
                   <div className="rounded-2xl rounded-tr-none bg-pink-600 p-3 text-sm text-white shadow-sm">
                      I'm looking for {selectedType === 'Food' ? 'Food' : 'Housing'}.
                   </div>
                </div>

                {/* Bot Question */}
                <div className="flex gap-3">
                  <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-pink-100 text-pink-600">
                    <Bot size={16} />
                  </div>
                  <div className="rounded-2xl rounded-tl-none bg-white p-3 text-sm text-gray-800 shadow-sm border border-gray-100">
                    <p className="font-medium">Do you have young children with you?</p>
                  </div>
                </div>

                <div className="pl-11 flex gap-2">
                  <button
                    onClick={() => handleChildSupport(true)}
                    className="flex-1 rounded-xl bg-white px-4 py-3 text-sm font-bold text-gray-800 shadow-sm ring-1 ring-inset ring-gray-200 hover:bg-green-50 hover:text-green-700 hover:ring-green-200"
                  >
                    Yes
                  </button>
                  <button
                    onClick={() => handleChildSupport(false)}
                    className="flex-1 rounded-xl bg-white px-4 py-3 text-sm font-bold text-gray-800 shadow-sm ring-1 ring-inset ring-gray-200 hover:bg-gray-100"
                  >
                    No
                  </button>
                </div>
              </div>
            )}

            {/* Stage: Finished */}
            {stage === 'finished' && (
              <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-300">
                {/* Bot Conclusion */}
                <div className="flex gap-3">
                  <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-pink-100 text-pink-600">
                    <Bot size={16} />
                  </div>
                  <div className="rounded-2xl rounded-tl-none bg-white p-3 text-sm text-gray-800 shadow-sm border border-gray-100">
                    <p>I've updated the map for you.</p>
                    <p className="mt-1">Tap the markers on the map to see details and call them.</p>
                  </div>
                </div>

                <div className="pl-11">
                  <button
                    onClick={resetChat}
                    className="w-full rounded-xl bg-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-300"
                  >
                    Start Over
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      )}
    </>
  );
};