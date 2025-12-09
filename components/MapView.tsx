import React, { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { ResourceCenter, ResourceType } from '../types';
import { Phone, ExternalLink, Navigation, Clock, Info, CheckCircle, AlertCircle } from 'lucide-react';
import { INITIAL_CENTER_BRUSSELS, INITIAL_ZOOM } from '../constants';

// --- Custom Icon Generation ---
// Using DivIcon to render Tailwind-styled HTML markers instead of static images
const createCustomIcon = (type: ResourceType) => {
  const colorClass = type === 'Food' ? 'bg-red-500' : 'bg-blue-600';
  
  return L.divIcon({
    className: 'custom-icon-marker',
    html: `<div class="w-8 h-8 rounded-full border-2 border-white shadow-lg ${colorClass} flex items-center justify-center">
             <div class="w-2 h-2 bg-white rounded-full"></div>
           </div>`,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -34],
  });
};

const foodIcon = createCustomIcon('Food');
const shelterIcon = createCustomIcon('Shelter');

interface MapViewProps {
  resources: ResourceCenter[];
}

// Component to handle map invalidation (grey tile fix)
const MapInvalidator = () => {
  const map = useMap();
  useEffect(() => {
    // Timeout ensures container has sized before invalidating
    const timer = setTimeout(() => {
      map.invalidateSize();
    }, 100);
    return () => clearTimeout(timer);
  }, [map]);
  return null;
};

export const MapView: React.FC<MapViewProps> = ({ resources }) => {
  
  return (
    // Explicit height and width ensures map renders correctly on mobile
    <div className="h-full w-full relative z-0">
      <MapContainer
        center={INITIAL_CENTER_BRUSSELS}
        zoom={INITIAL_ZOOM}
        scrollWheelZoom={true}
        style={{ height: '100%', width: '100%' }}
        zoomControl={false} // We can add custom controls if needed, but keeping it clean for mobile
      >
        <MapInvalidator />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {resources.map((resource) => (
          <Marker
            key={resource.id}
            position={[resource.latitude, resource.longitude]}
            icon={resource.type === 'Food' ? foodIcon : shelterIcon}
          >
            <Popup>
              <div className="flex flex-col text-gray-800 font-sans">
                {/* Header: Name & Type */}
                <div className={`p-3 text-white rounded-t-lg -mx-0 -mt-0 mb-3 flex justify-between items-start ${
                  resource.type === 'Food' ? 'bg-red-500' : 'bg-blue-600'
                }`}>
                  <div>
                    <h3 className="font-bold text-lg leading-tight">{resource.name}</h3>
                    <span className="text-xs uppercase tracking-wider font-semibold opacity-90 inline-block mt-1">
                      {resource.type} Support
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="px-3 pb-3 space-y-3">
                  
                  {/* Status & Hours */}
                  <div className="flex items-start gap-2 text-sm">
                    <Clock className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-700">Open Hours</p>
                      <p className="text-gray-600">{resource.hours_open}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2 text-sm">
                     {resource.availability_capacity.toLowerCase().includes('high') || resource.availability_capacity.toLowerCase().includes('moderate') ? (
                       <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                     ) : (
                       <AlertCircle className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
                     )}
                    <div>
                      <p className="font-semibold text-gray-700">Availability</p>
                      <p className="text-gray-600">{resource.availability_capacity}</p>
                    </div>
                  </div>

                  {resource.child_support && (
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-pink-100 px-2.5 py-1 text-xs font-medium text-pink-700">
                      <HeartIcon size={12} />
                      Child Support Available
                    </div>
                  )}

                  <p className="text-sm text-gray-600 border-t pt-2 mt-1 italic">
                    {resource.description_brief}
                  </p>

                  <div className="text-xs text-gray-400">
                    Updated: {new Date(resource.last_updated_ts).toLocaleDateString()}
                  </div>
                </div>

                {/* ANCR Drivers (Action Buttons) */}
                <div className="grid grid-cols-3 gap-2 px-3 pb-3 pt-1">
                  <a
                    href={`tel:${resource.phone_number}`}
                    className="flex flex-col items-center justify-center rounded-lg bg-green-50 p-2 text-green-700 hover:bg-green-100 transition-colors"
                    aria-label={`Call ${resource.name}`}
                  >
                    <Phone className="w-5 h-5 mb-1" />
                    <span className="text-[10px] font-bold uppercase">Call</span>
                  </a>

                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${resource.latitude},${resource.longitude}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center rounded-lg bg-blue-50 p-2 text-blue-700 hover:bg-blue-100 transition-colors"
                    aria-label={`Directions to ${resource.name}`}
                  >
                    <Navigation className="w-5 h-5 mb-1" />
                    <span className="text-[10px] font-bold uppercase">Route</span>
                  </a>

                  {resource.website_url ? (
                    <a
                      href={resource.website_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-col items-center justify-center rounded-lg bg-gray-100 p-2 text-gray-700 hover:bg-gray-200 transition-colors"
                      aria-label="Visit Website"
                    >
                      <ExternalLink className="w-5 h-5 mb-1" />
                      <span className="text-[10px] font-bold uppercase">Web</span>
                    </a>
                  ) : (
                    <div className="flex flex-col items-center justify-center rounded-lg bg-gray-50 p-2 text-gray-300">
                      <ExternalLink className="w-5 h-5 mb-1" />
                      <span className="text-[10px] font-bold uppercase">N/A</span>
                    </div>
                  )}
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

// Small helper for the popup icon to avoid full lucide import inside the map loop if possible,
// but since we imported specific icons above, we can just create a small SVG wrapper or reuse Lucide.
const HeartIcon = ({ size }: { size: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
  </svg>
);