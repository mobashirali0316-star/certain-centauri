import type { Roommate, FactorWeights, UtilityItem, SplitMethod } from './calculator';

export interface Preset {
  id: string;
  name: string;
  description: string;
  totalRent: number;
  method: SplitMethod;
  weights: FactorWeights;
  roommates: Roommate[];
  utilities: UtilityItem[];
}

export const PRESETS: Preset[] = [
  {
    id: '3-bed-standard',
    name: '3 Bedroom Apartment (Master + 2 Guest)',
    description: 'Master bedroom with private bath vs two guest bedrooms with shared bath.',
    totalRent: 3600,
    method: 'equal',
    weights: {
      sqftWeight: 40,
      bathroomWeight: 30,
      closetWeight: 15,
      outdoorWeight: 10,
      parkingWeight: 5,
    },
    roommates: [
      {
        id: 'r1',
        name: 'Alex',
        roomName: 'Master Suite',
        sqft: 240,
        hasPrivateBath: true,
        hasWalkInCloset: true,
        hasPrivateBalcony: true,
        hasGarageParking: true,
        customPerkName: 'Corner View',
        customPerkScore: 2,
      },
      {
        id: 'r2',
        name: 'Jordan',
        roomName: 'Bedroom 2',
        sqft: 160,
        hasPrivateBath: false,
        hasWalkInCloset: false,
        hasPrivateBalcony: false,
        hasGarageParking: false,
      },
      {
        id: 'r3',
        name: 'Taylor',
        roomName: 'Bedroom 3',
        sqft: 140,
        hasPrivateBath: false,
        hasWalkInCloset: false,
        hasPrivateBalcony: false,
        hasGarageParking: false,
      },
    ],
    utilities: [
      { id: 'u1', name: 'Electric & Gas', amount: 140, includedInRent: true },
      { id: 'u2', name: 'High-Speed Wi-Fi', amount: 80, includedInRent: true },
      { id: 'u3', name: 'Water & Trash', amount: 60, includedInRent: true },
    ]
  },
  {
    id: '2-bed-equal-sqft',
    name: '2 Bedroom Condo',
    description: 'Two bedrooms with distinct square footages.',
    totalRent: 2800,
    method: 'equal',
    weights: {
      sqftWeight: 60,
      bathroomWeight: 20,
      closetWeight: 10,
      outdoorWeight: 5,
      parkingWeight: 5,
    },
    roommates: [
      {
        id: 'r1',
        name: 'Chris',
        roomName: 'Main Room',
        sqft: 220,
        hasPrivateBath: true,
        hasWalkInCloset: true,
        hasGarageParking: true,
      },
      {
        id: 'r2',
        name: 'Sam',
        roomName: 'Second Room',
        sqft: 160,
        hasPrivateBath: false,
        hasWalkInCloset: false,
        hasGarageParking: false,
      },
    ],
    utilities: [
      { id: 'u1', name: 'Utilities Package', amount: 180, includedInRent: true },
    ]
  }
];
