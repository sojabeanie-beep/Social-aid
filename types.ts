export type ResourceType = 'Food' | 'Shelter';

export interface ResourceCenter {
  id: string;
  name: string;
  type: ResourceType;
  address: string;
  latitude: number;
  longitude: number;
  hours_open: string;
  availability_capacity: string;
  last_updated_ts: string;
  phone_number: string;
  website_url?: string;
  description_brief: string;
  child_support: boolean;
}

export interface FilterState {
  type: ResourceType | 'All';
  childSupportOnly: boolean;
}