import React from 'react';
import { MapPin, Heart, ShieldCheck, Phone } from 'lucide-react';

interface IntroModalProps {
  isOpen: boolean;
  onDismiss: () => void;
}

export const IntroModal: React.FC<IntroModalProps> = ({ isOpen, onDismiss }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="flex w-full max-w-md flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
        
        {/* Header */}
        <div className="bg-pink-600 p-6 text-center text-white">
          <h2 className="text-2xl font-bold">Quick Start: Find Help Now</h2>
          <p className="mt-2 text-pink-100">Safe. Simple. Free.</p>
        </div>

        {/* Content Scroll Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 max-h-[60vh]">
          
          {/* Emergency Call Button (New Mandate) */}
          <a
            href="tel:080035243"
            className="flex w-full items-center justify-center gap-3 rounded-xl bg-red-600 px-4 py-4 text-lg font-bold text-white shadow-md transition-transform active:scale-95 hover:bg-red-700"
          >
            <Phone className="h-6 w-6 animate-pulse" />
            Call Social Emergency: 0800 35 243
          </a>

          {/* Purpose */}
          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-pink-100 text-pink-600">
                <ShieldCheck size={20} />
              </div>
            </div>
            <div>
              <h3 className="font-bold text-gray-900">Your Safety First</h3>
              <p className="text-sm text-gray-600 mt-1">
                This map is a safe and free way to find nearby Food and Housing. We <strong>never</strong> ask for your name or sign-up.
              </p>
            </div>
          </div>

          {/* Map Usage */}
          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                <MapPin size={20} />
              </div>
            </div>
            <div>
              <h3 className="font-bold text-gray-900">How the Map Works</h3>
              <div className="text-sm text-gray-600 mt-1 space-y-1">
                <p>Tap <span className="font-bold text-red-500">Red Markers</span> for Food Support.</p>
                <p>Tap <span className="font-bold text-blue-600">Blue Markers</span> for Housing Services.</p>
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-600">
                <Heart size={20} />
              </div>
            </div>
            <div>
              <h3 className="font-bold text-gray-900">Child Support</h3>
              <p className="text-sm text-gray-600 mt-1">
                Use filters to quickly show places that offer diapers, formula, or other child-specific help.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 p-4 border-t border-gray-100">
          <button
            onClick={onDismiss}
            className="w-full rounded-xl bg-pink-600 py-3.5 text-center font-bold text-white shadow-lg transition-transform active:scale-95 hover:bg-pink-700"
          >
            Got It, Start Map
          </button>
        </div>
      </div>
    </div>
  );
};