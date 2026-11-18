// Household profiles for tailored low-emission routines and exposure safeguards
export const DEFAULT_PROFILES = [
  {
    id: 'joint-family-delhi',
    name: 'Multi-Gen Joint Family (High Vulnerability)',
    location: 'New Delhi, India',
    cityKey: 'New Delhi',
    householdMembers: [
      { role: 'Grandmother (68y)', condition: 'COPD / Mild Asthma', vulnerability: 'Critical' },
      { role: 'Toddler (2.5y)', condition: 'Developing Respiratory System', vulnerability: 'Critical' },
      { role: 'Father (38y)', commute: 'Daily 18km car commute', vulnerability: 'Moderate' },
      { role: 'Mother (36y)', commute: 'Hybrid work / School drop-off', vulnerability: 'Moderate' }
    ],
    housingType: '3BHK Urban Apartment (Balcony facing main road)',
    currentRoutine: [
      { time: '06:30 AM', activity: 'Grandfather terrace walk & tea', outdoor: true },
      { time: '07:30 AM', activity: 'School bus stop wait for toddler', outdoor: true },
      { time: '08:45 AM', activity: 'Drive to office in petrol sedan', outdoor: true },
      { time: '01:00 PM', activity: 'Balcony door opened for fresh air', outdoor: true },
      { time: '06:30 PM', activity: 'Evening grocery run & dry dusting', outdoor: true },
      { time: '08:30 PM', activity: 'High heat spice tempering (tarka) in unvented kitchen', outdoor: false }
    ],
    heatingCooking: 'LPG Gas Stove + Small ceramic room heater'
  },
  {
    id: 'urban-couple-asthma',
    name: 'Young Working Couple with Asthmatic Dog',
    location: 'Lahore, Pakistan',
    cityKey: 'Lahore',
    householdMembers: [
      { role: 'Husband (30y)', commute: 'Two-wheeler motorbike', vulnerability: 'High (Motorcycle exposure)' },
      { role: 'Wife (29y)', commute: 'Public transit bus', vulnerability: 'Moderate' },
      { role: 'Golden Retriever (4y)', condition: 'Sensitive to airborne particulate', vulnerability: 'High' }
    ],
    housingType: 'Ground Floor Townhouse with small courtyard',
    currentRoutine: [
      { time: '06:45 AM', activity: 'Dog walk in park during dense fog', outdoor: true },
      { time: '08:15 AM', activity: 'Motorcycle commute through heavy ring-road traffic', outdoor: true },
      { time: '05:30 PM', activity: 'Return bike commute in evening smog spike', outdoor: true },
      { time: '07:00 PM', activity: 'Courtyard wood charcoal braziers for evening warmth', outdoor: true }
    ],
    heatingCooking: 'Wood brazier for porch + Natural gas cooking'
  },
  {
    id: 'active-suburban-family',
    name: 'Active Family with Student Athletes',
    location: 'Salt Lake City, United States',
    cityKey: 'Salt Lake City',
    householdMembers: [
      { role: 'High School Runner (16y)', condition: 'Cross-Country Training', vulnerability: 'High' },
      { role: 'Middle Schooler (13y)', condition: 'Outdoor Soccer', vulnerability: 'Moderate' },
      { role: 'Parents (44y & 42y)', commute: 'Suburban SUV commute', vulnerability: 'Low' }
    ],
    housingType: 'Single Family Home with Attached Garage',
    currentRoutine: [
      { time: '06:00 AM', activity: 'Morning 6-mile cross country run in valley inversion', outdoor: true },
      { time: '07:45 AM', activity: 'Car idling in attached garage to warm up', outdoor: true },
      { time: '04:00 PM', activity: 'After-school soccer practice on open turf', outdoor: true },
      { time: '08:00 PM', activity: 'Wood-burning fireplace in living room for cozy ambiance', outdoor: false }
    ],
    heatingCooking: 'Natural Gas Furnace + Wood Fireplace'
  }
];
