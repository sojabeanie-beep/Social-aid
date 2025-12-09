import { ResourceCenter } from './types';

export const INITIAL_CENTER_BRUSSELS: [number, number] = [50.8466, 4.3528]; // Centered roughly between the points
export const INITIAL_ZOOM = 13;

export const BRUSSELS_RESOURCES: ResourceCenter[] = [
  {
    "id": "FC001",
    "name": "Community Kitchen",
    "type": "Food",
    "address": "Rue Capitaine Crespel 29, 1050 Brussels",
    "latitude": 50.8359,
    "longitude": 4.3599,
    "hours_open": "Call first for daily meal service times (often evenings).",
    "availability_capacity": "High Capacity (Meal Service)",
    "last_updated_ts": "2025-12-09T14:00:00Z",
    "phone_number": "+3225124237",
    "website_url": "https://communitykitchen.be/",
    "description_brief": "Nourishing food for vulnerable people, distributed through partner NGOs.",
    "child_support": false
  },
  {
    "id": "SC001",
    "name": "Samusocial Brussels",
    "type": "Shelter",
    "address": "Central Brussels Area (Call Hotline First)",
    "latitude": 50.8465,
    "longitude": 4.3571,
    "hours_open": "24/7 Hotline. Call first to be referred to a center.",
    "availability_capacity": "Limited Shelter Beds, Call Hotline Immediately.",
    "last_updated_ts": "2025-12-09T14:00:00Z",
    "phone_number": "+3280099340",
    "website_url": "https://samusocial.be/missions/",
    "description_brief": "Main emergency accommodation service, explicitly serves families with children.",
    "child_support": true
  },
  {
    "id": "SC002",
    "name": "CAW Brussels Crisis Shelter",
    "type": "Shelter",
    "address": "Confidential Location (Call Hotline First)",
    "latitude": 50.8500,
    "longitude": 4.3400,
    "hours_open": "24/7 Crisis Intervention Hotline.",
    "availability_capacity": "Crisis Intervention - Call First.",
    "last_updated_ts": "2025-12-09T14:00:00Z",
    "phone_number": "+3278150300",
    "website_url": "https://www.caw.be/",
    "description_brief": "Safe accommodation for women and children fleeing violence. Confidential service.",
    "child_support": true
  },
  {
    "id": "SC003",
    "name": "Home du Pré",
    "type": "Shelter",
    "address": "Rue des Charpentiers, 5, 1000 Brussels",
    "latitude": 50.8520,
    "longitude": 4.3505,
    "hours_open": "Call first for specific check-in hours.",
    "availability_capacity": "Check-in Required.",
    "last_updated_ts": "2025-12-09T14:00:00Z",
    "phone_number": "+3225124237",
    "website_url": "https://www.brussels.be/homeless",
    "description_brief": "Shelter for women with or without children in the Brussels center.",
    "child_support": true
  }
];