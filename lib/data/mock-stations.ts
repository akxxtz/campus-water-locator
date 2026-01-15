import { WaterStation } from '../types';

// Mock data representing water refill stations across campus
// Using coordinates around a sample university campus (adjust for your specific location)
export const mockStations: WaterStation[] = [
  {
    id: '1',
    name: 'Main Library Station',
    building: 'Central Library',
    location: {
      lat: 1.2966,
      lng: 103.7764,
      floor: 'Level 2',
      description: 'Near the study lounge, next to the elevators'
    },
    status: 'operational',
    locationType: 'faculty',
    waterTemp: ['cold', 'room'],
    lastVerified: '2026-01-14T10:30:00Z'
  },
  {
    id: '2',
    name: 'Engineering Block A',
    building: 'Engineering Faculty',
    location: {
      lat: 1.2970,
      lng: 103.7770,
      floor: 'Level 1',
      description: 'Near the main entrance, beside restrooms'
    },
    status: 'operational',
    locationType: 'faculty',
    waterTemp: ['cold', 'room'],
    lastVerified: '2026-01-14T09:15:00Z'
  },
  {
    id: '3',
    name: 'Science Complex Station',
    building: 'Science Building',
    location: {
      lat: 1.2972,
      lng: 103.7758,
      floor: 'Level 3',
      description: 'Outside Lab Room 3-12'
    },
    status: 'maintenance',
    locationType: 'faculty',
    waterTemp: ['cold'],
    lastVerified: '2026-01-12T14:20:00Z'
  },
  {
    id: '4',
    name: 'Student Union',
    building: 'Student Center',
    location: {
      lat: 1.2968,
      lng: 103.7762,
      floor: 'Level 1',
      description: 'Near the cafeteria entrance'
    },
    status: 'operational',
    locationType: 'faculty',
    waterTemp: ['hot', 'cold', 'room'],
    lastVerified: '2026-01-14T11:00:00Z'
  },
  {
    id: '5',
    name: 'East Residential College',
    building: 'East Hall',
    location: {
      lat: 1.2975,
      lng: 103.7780,
      floor: 'Level 2',
      description: 'Common room area'
    },
    status: 'operational',
    locationType: 'residential',
    waterTemp: ['hot', 'cold', 'room'],
    lastVerified: '2026-01-13T16:45:00Z'
  },
  {
    id: '6',
    name: 'West Residential Block B',
    building: 'West Hall B',
    location: {
      lat: 1.2960,
      lng: 103.7750,
      floor: 'Level 1',
      description: 'Near the laundry room'
    },
    status: 'operational',
    locationType: 'residential',
    waterTemp: ['cold', 'room'],
    lastVerified: '2026-01-14T08:30:00Z'
  },
  {
    id: '7',
    name: 'Sports Complex',
    building: 'Recreation Center',
    location: {
      lat: 1.2980,
      lng: 103.7755,
      floor: 'Level 1',
      description: 'Near the gymnasium entrance'
    },
    status: 'operational',
    locationType: 'faculty',
    waterTemp: ['cold'],
    lastVerified: '2026-01-14T07:00:00Z'
  },
  {
    id: '8',
    name: 'Business School',
    building: 'Business Building',
    location: {
      lat: 1.2964,
      lng: 103.7772,
      floor: 'Level 2',
      description: 'Outside Lecture Theatre 2-1'
    },
    status: 'operational',
    locationType: 'faculty',
    waterTemp: ['cold', 'room'],
    lastVerified: '2026-01-13T13:20:00Z'
  },
  {
    id: '9',
    name: 'Medical Faculty',
    building: 'Medical School',
    location: {
      lat: 1.2958,
      lng: 103.7768,
      floor: 'Level 1',
      description: 'Near the administration office'
    },
    status: 'empty',
    locationType: 'faculty',
    waterTemp: ['cold'],
    lastVerified: '2026-01-11T15:00:00Z'
  },
  {
    id: '10',
    name: 'North Residential',
    building: 'North Hall',
    location: {
      lat: 1.2985,
      lng: 103.7765,
      floor: 'Ground Floor',
      description: 'Lobby area'
    },
    status: 'operational',
    locationType: 'residential',
    waterTemp: ['hot', 'cold', 'room'],
    lastVerified: '2026-01-14T12:00:00Z'
  },
  {
    id: '11',
    name: 'Arts & Humanities',
    building: 'Arts Building',
    location: {
      lat: 1.2962,
      lng: 103.7760,
      floor: 'Level 3',
      description: 'Next to the music practice rooms'
    },
    status: 'operational',
    locationType: 'faculty',
    waterTemp: ['cold', 'room'],
    lastVerified: '2026-01-13T10:30:00Z'
  },
  {
    id: '12',
    name: 'Computing Lab',
    building: 'Computer Science Building',
    location: {
      lat: 1.2976,
      lng: 103.7774,
      floor: 'Level 2',
      description: 'Outside Lab COM2-01'
    },
    status: 'operational',
    locationType: 'faculty',
    waterTemp: ['cold', 'room'],
    lastVerified: '2026-01-14T09:00:00Z'
  },
  {
    id: '13',
    name: 'South Residential',
    building: 'South Hall',
    location: {
      lat: 1.2955,
      lng: 103.7762,
      floor: 'Level 3',
      description: 'Near the study room'
    },
    status: 'maintenance',
    locationType: 'residential',
    waterTemp: ['cold'],
    lastVerified: '2026-01-10T14:00:00Z'
  },
  {
    id: '14',
    name: 'Law Faculty',
    building: 'Law Building',
    location: {
      lat: 1.2966,
      lng: 103.7778,
      floor: 'Level 1',
      description: 'Near the moot court'
    },
    status: 'operational',
    locationType: 'faculty',
    waterTemp: ['cold', 'room'],
    lastVerified: '2026-01-13T11:15:00Z'
  },
  {
    id: '15',
    name: 'Campus Clinic',
    building: 'Health Center',
    location: {
      lat: 1.2959,
      lng: 103.7756,
      floor: 'Ground Floor',
      description: 'Waiting area'
    },
    status: 'operational',
    locationType: 'faculty',
    waterTemp: ['cold', 'room'],
    lastVerified: '2026-01-14T08:00:00Z'
  },
  {
    id: '16',
    name: 'Graduate Commons',
    building: 'Graduate Student Center',
    location: {
      lat: 1.2978,
      lng: 103.7768,
      floor: 'Level 2',
      description: 'Lounge area'
    },
    status: 'operational',
    locationType: 'faculty',
    waterTemp: ['hot', 'cold', 'room'],
    lastVerified: '2026-01-13T15:30:00Z'
  },
  {
    id: '17',
    name: 'Central Residential',
    building: 'Central Hall',
    location: {
      lat: 1.2970,
      lng: 103.7766,
      floor: 'Level 1',
      description: 'Common kitchen area'
    },
    status: 'operational',
    locationType: 'residential',
    waterTemp: ['hot', 'cold', 'room'],
    lastVerified: '2026-01-14T07:30:00Z'
  },
  {
    id: '18',
    name: 'Architecture Studio',
    building: 'Architecture Building',
    location: {
      lat: 1.2973,
      lng: 103.7753,
      floor: 'Level 4',
      description: 'Near the design studio'
    },
    status: 'operational',
    locationType: 'faculty',
    waterTemp: ['cold', 'room'],
    lastVerified: '2026-01-13T12:00:00Z'
  },
  // Universiti Malaya - Eighth College (KK8) Stations
  {
    id: '19',
    name: 'KK8 Block A - Unit 1',
    building: 'Eighth College (KK8) - Block A',
    location: {
      lat: 3.1195,
      lng: 101.6548,
      floor: 'Level 1',
      description: 'Near the entrance lobby'
    },
    status: 'operational',
    locationType: 'residential',
    waterTemp: ['hot', 'cold', 'room'],
    lastVerified: '2026-01-14T08:00:00Z'
  },
  {
    id: '20',
    name: 'KK8 Block A - Unit 2',
    building: 'Eighth College (KK8) - Block A',
    location: {
      lat: 3.1196,
      lng: 101.6549,
      floor: 'Level 3',
      description: 'Common area near study room'
    },
    status: 'operational',
    locationType: 'residential',
    waterTemp: ['cold', 'room'],
    lastVerified: '2026-01-14T08:00:00Z'
  },
  {
    id: '21',
    name: 'KK8 Block B - Unit 1',
    building: 'Eighth College (KK8) - Block B',
    location: {
      lat: 3.1193,
      lng: 101.6551,
      floor: 'Level 1',
      description: 'Near the cafeteria'
    },
    status: 'operational',
    locationType: 'residential',
    waterTemp: ['hot', 'cold', 'room'],
    lastVerified: '2026-01-14T08:00:00Z'
  },
  {
    id: '22',
    name: 'KK8 Block B - Unit 2',
    building: 'Eighth College (KK8) - Block B',
    location: {
      lat: 3.1194,
      lng: 101.6552,
      floor: 'Level 2',
      description: 'Corridor near rooms 201-210'
    },
    status: 'operational',
    locationType: 'residential',
    waterTemp: ['cold', 'room'],
    lastVerified: '2026-01-14T08:00:00Z'
  },
  {
    id: '23',
    name: 'KK8 Block C',
    building: 'Eighth College (KK8) - Block C',
    location: {
      lat: 3.1191,
      lng: 101.6548,
      floor: 'Level 1',
      description: 'Main corridor'
    },
    status: 'operational',
    locationType: 'residential',
    waterTemp: ['cold', 'room'],
    lastVerified: '2026-01-14T08:00:00Z'
  },
  {
    id: '24',
    name: 'KK8 Block D - Unit 1',
    building: 'Eighth College (KK8) - Block D',
    location: {
      lat: 3.1189,
      lng: 101.6550,
      floor: 'Level 1',
      description: 'Near the entrance'
    },
    status: 'operational',
    locationType: 'residential',
    waterTemp: ['hot', 'cold', 'room'],
    lastVerified: '2026-01-14T08:00:00Z'
  },
  {
    id: '25',
    name: 'KK8 Block D - Unit 2',
    building: 'Eighth College (KK8) - Block D',
    location: {
      lat: 3.1190,
      lng: 101.6551,
      floor: 'Level 2',
      description: 'Near the lounge area'
    },
    status: 'operational',
    locationType: 'residential',
    waterTemp: ['cold', 'room'],
    lastVerified: '2026-01-14T08:00:00Z'
  },
  {
    id: '26',
    name: 'KK8 Block E - Unit 1',
    building: 'Eighth College (KK8) - Block E',
    location: {
      lat: 3.1187,
      lng: 101.6548,
      floor: 'Ground Floor',
      description: 'Main lobby area'
    },
    status: 'operational',
    locationType: 'residential',
    waterTemp: ['hot', 'cold', 'room'],
    lastVerified: '2026-01-14T08:00:00Z'
  },
  {
    id: '27',
    name: 'KK8 Block E - Unit 2',
    building: 'Eighth College (KK8) - Block E',
    location: {
      lat: 3.1188,
      lng: 101.6549,
      floor: 'Level 2',
      description: 'Near the study area'
    },
    status: 'operational',
    locationType: 'residential',
    waterTemp: ['cold', 'room'],
    lastVerified: '2026-01-14T08:00:00Z'
  },
  {
    id: '28',
    name: 'KK8 Block F - Unit 1',
    building: 'Eighth College (KK8) - Block F',
    location: {
      lat: 3.1185,
      lng: 101.6550,
      floor: 'Level 1',
      description: 'Near the common room'
    },
    status: 'operational',
    locationType: 'residential',
    waterTemp: ['hot', 'cold', 'room'],
    lastVerified: '2026-01-14T08:00:00Z'
  },
  {
    id: '29',
    name: 'KK8 Block F - Unit 2',
    building: 'Eighth College (KK8) - Block F',
    location: {
      lat: 3.1186,
      lng: 101.6551,
      floor: 'Level 3',
      description: 'Corridor area'
    },
    status: 'operational',
    locationType: 'residential',
    waterTemp: ['cold', 'room'],
    lastVerified: '2026-01-14T08:00:00Z'
  },
  // Universiti Malaya - Tenth College (KK10) Stations
  {
    id: '30',
    name: 'KK10 Block A - Unit 1',
    building: 'Tenth College (KK10) - Block A',
    location: {
      lat: 3.1205,
      lng: 101.6555,
      floor: 'Level 1',
      description: 'Main entrance area'
    },
    status: 'operational',
    locationType: 'residential',
    waterTemp: ['hot', 'cold', 'room'],
    lastVerified: '2026-01-14T08:00:00Z'
  },
  {
    id: '31',
    name: 'KK10 Block A - Unit 2',
    building: 'Tenth College (KK10) - Block A',
    location: {
      lat: 3.1206,
      lng: 101.6556,
      floor: 'Level 2',
      description: 'Near the recreational area'
    },
    status: 'operational',
    locationType: 'residential',
    waterTemp: ['cold', 'room'],
    lastVerified: '2026-01-14T08:00:00Z'
  },
  {
    id: '32',
    name: 'KK10 Block B - Unit 1',
    building: 'Tenth College (KK10) - Block B',
    location: {
      lat: 3.1203,
      lng: 101.6558,
      floor: 'Ground Floor',
      description: 'Near the cafeteria'
    },
    status: 'operational',
    locationType: 'residential',
    waterTemp: ['hot', 'cold', 'room'],
    lastVerified: '2026-01-14T08:00:00Z'
  },
  {
    id: '33',
    name: 'KK10 Block B - Unit 2',
    building: 'Tenth College (KK10) - Block B',
    location: {
      lat: 3.1204,
      lng: 101.6559,
      floor: 'Level 2',
      description: 'Study lounge area'
    },
    status: 'operational',
    locationType: 'residential',
    waterTemp: ['cold', 'room'],
    lastVerified: '2026-01-14T08:00:00Z'
  },
  {
    id: '34',
    name: 'KK10 Block C - Unit 1',
    building: 'Tenth College (KK10) - Block C',
    location: {
      lat: 3.1201,
      lng: 101.6555,
      floor: 'Level 1',
      description: 'Lobby area'
    },
    status: 'operational',
    locationType: 'residential',
    waterTemp: ['hot', 'cold', 'room'],
    lastVerified: '2026-01-14T08:00:00Z'
  },
  {
    id: '35',
    name: 'KK10 Block C - Unit 2',
    building: 'Tenth College (KK10) - Block C',
    location: {
      lat: 3.1202,
      lng: 101.6556,
      floor: 'Level 3',
      description: 'Common corridor'
    },
    status: 'operational',
    locationType: 'residential',
    waterTemp: ['cold', 'room'],
    lastVerified: '2026-01-14T08:00:00Z'
  },
  {
    id: '36',
    name: 'KK10 Block D - Unit 1',
    building: 'Tenth College (KK10) - Block D',
    location: {
      lat: 3.1199,
      lng: 101.6557,
      floor: 'Ground Floor',
      description: 'Near the entrance'
    },
    status: 'operational',
    locationType: 'residential',
    waterTemp: ['hot', 'cold', 'room'],
    lastVerified: '2026-01-14T08:00:00Z'
  },
  {
    id: '37',
    name: 'KK10 Block D - Unit 2',
    building: 'Tenth College (KK10) - Block D',
    location: {
      lat: 3.1200,
      lng: 101.6558,
      floor: 'Level 2',
      description: 'Near the lounge'
    },
    status: 'operational',
    locationType: 'residential',
    waterTemp: ['cold', 'room'],
    lastVerified: '2026-01-14T08:00:00Z'
  },
  // Universiti Malaya - FCSIT (Faculty of Computer Science) Stations
  {
    id: '38',
    name: 'FCSIT Block A - Unit 1',
    building: 'Faculty of Computer Science (FCSIT) - Block A',
    location: {
      lat: 3.1173,
      lng: 101.6540,
      floor: 'Level 2',
      description: 'Near Lab 1'
    },
    status: 'operational',
    locationType: 'faculty',
    waterTemp: ['cold', 'room'],
    lastVerified: '2026-01-14T08:00:00Z'
  },
  {
    id: '39',
    name: 'FCSIT Block A - Unit 2',
    building: 'Faculty of Computer Science (FCSIT) - Block A',
    location: {
      lat: 3.1174,
      lng: 101.6541,
      floor: 'Level 3',
      description: 'Outside Lecture Theatre'
    },
    status: 'operational',
    locationType: 'faculty',
    waterTemp: ['cold', 'room'],
    lastVerified: '2026-01-14T08:00:00Z'
  },
  {
    id: '40',
    name: 'FCSIT Block B - Unit 1',
    building: 'Faculty of Computer Science (FCSIT) - Block B',
    location: {
      lat: 3.1171,
      lng: 101.6542,
      floor: 'Level 1',
      description: 'Near the main entrance'
    },
    status: 'operational',
    locationType: 'faculty',
    waterTemp: ['cold', 'room'],
    lastVerified: '2026-01-14T08:00:00Z'
  },
  {
    id: '41',
    name: 'FCSIT Block B - Unit 2',
    building: 'Faculty of Computer Science (FCSIT) - Block B',
    location: {
      lat: 3.1172,
      lng: 101.6543,
      floor: 'Level 2',
      description: 'Student lounge area'
    },
    status: 'operational',
    locationType: 'faculty',
    waterTemp: ['cold', 'room'],
    lastVerified: '2026-01-14T08:00:00Z'
  }
];

// Campus center coordinates for map initialization (Universiti Malaya)
export const CAMPUS_CENTER = {
  lat: 3.1192,
  lng: 101.6550
};

export const DEFAULT_ZOOM = 15;
