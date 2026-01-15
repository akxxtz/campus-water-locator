export type StationStatus = 'operational' | 'maintenance' | 'empty';
export type LocationType = 'residential' | 'faculty';
export type WaterTemp = 'hot' | 'cold' | 'room';

export interface WaterStation {
  id: string;
  name: string;
  building: string;
  location: {
    lat: number;
    lng: number;
    floor: string;
    description: string;
  };
  status: StationStatus;
  locationType: LocationType;
  waterTemp: WaterTemp[];
  lastVerified: string; // ISO date string
}

export interface FilterState {
  search: string;
  locationType: LocationType | 'all';
  status: StationStatus | 'all';
  waterTemp: WaterTemp | 'all';
}
