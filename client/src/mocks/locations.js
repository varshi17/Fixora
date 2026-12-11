export const MOCK_LOCATION_HIERARCHY = {
  state: 'Punjab',
  districts: [
    {
      id: 'dist_ldh',
      name: 'Ludhiana',
      headquarters: 'Ludhiana City',
      totalMandals: 5,
      mandals: [
        {
          id: 'mandal_west',
          name: 'Ludhiana West',
          tehsildar: 'Shri Navjot Singh',
          panchayatsWards: [
            { id: 'w12', name: 'Ward 12 - Model Town Market', population: 38400, councilor: 'Smt. Kavita Mittal', criticalLevel: 'Medium' },
            { id: 'w7', name: 'Ward 7 - Sarabha Nagar', population: 34100, councilor: 'Sardar Manjit Singh', criticalLevel: 'Low' },
            { id: 'w18', name: 'Ward 18 - Aggar Nagar West', population: 29500, councilor: 'Shri Rajinder Goyal', criticalLevel: 'Medium' }
          ]
        },
        {
          id: 'mandal_east',
          name: 'Ludhiana East',
          tehsildar: 'Smt. Jaswinder Kaur',
          panchayatsWards: [
            { id: 'w1', name: 'Ward 1 - Chaura Bazaar / Clock Tower', population: 44200, councilor: 'Shri Om Prakash', criticalLevel: 'High' },
            { id: 'w4', name: 'Ward 4 - Civil Lines', population: 28900, councilor: 'Dr. Ramesh Sood', criticalLevel: 'Low' },
            { id: 'w21', name: 'Ward 21 - Focal Point Extension', population: 41800, councilor: 'Er. Balwinder Billa', criticalLevel: 'High' }
          ]
        },
        {
          id: 'mandal_south',
          name: 'Ludhiana South / Dugri',
          tehsildar: 'Shri Hardeep Sandhu',
          panchayatsWards: [
            { id: 'w15', name: 'Ward 15 - Dugri Phase 1 & 2', population: 36700, councilor: 'Smt. Gurmeet Dhillon', criticalLevel: 'High' },
            { id: 'w24', name: 'Ward 24 - BRS Nagar Block C', population: 31200, councilor: 'Shri Ashok Aggarwal', criticalLevel: 'Low' }
          ]
        }
      ]
    }
  ]
};

export const MOCK_WARDS = [
  'Ward 12 - Model Town Market',
  'Ward 7 - Sarabha Nagar',
  'Ward 15 - Dugri Phase 1 & 2',
  'Ward 4 - Civil Lines',
  'Ward 21 - Focal Point Extension',
  'Ward 1 - Chaura Bazaar',
  'Ward 18 - Aggar Nagar West',
  'Ward 24 - BRS Nagar Block C'
];
