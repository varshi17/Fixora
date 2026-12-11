// Baddowal Grama Panchayat demo data (Ludhiana West Mandal, Punjab)
export const MOCK_VILLAGE_DATA = {
  villageName: 'Baddowal',
  panchayatName: 'Baddowal Grama Panchayat',
  mandal: 'Ludhiana West',
  district: 'Ludhiana',
  state: 'Punjab',
  pinCode: '142021',
  demographics: {
    totalPopulation: 14250,
    malePopulation: 7420,
    femalePopulation: 6830,
    households: 2840,
    registeredCitizens: 3840,
    totalWards: 8,
    activeOfficials: 14,
    areaSqKm: 18.5,
  },
  officials: [
    {
      name: 'Smt. Gurpreet Kaur Dhillon',
      designation: 'Sarpanch (Panchayat President)',
      phone: '+91 98765 43210',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120',
      term: '2023 - 2028'
    },
    {
      name: 'Er. Rajesh Verma',
      designation: 'Panchayat Secretary (Sachiv / PDO)',
      phone: '+91 98140 22345',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120',
      term: 'Permanent Cadre'
    },
    {
      name: 'Sh. Harpreet Singh Sandhu',
      designation: 'Village Development Officer (VDO)',
      phone: '+91 98721 88990',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120',
      term: 'Zone Officer'
    }
  ],
  infrastructure: {
    waterSupply: {
      status: 'GOOD',
      functionalPercentage: 92,
      overheadTanks: 2,
      tapConnections: 2410,
      activeComplaints: 2,
      roCenters: 4,
      waterTestingPassed: true,
      lastInspected: '2026-11-01'
    },
    roads: {
      status: 'MODERATE',
      functionalPercentage: 84,
      totalLengthKm: 28.5,
      pavedLengthKm: 23.9,
      activePotholes: 3,
      underRepairKm: 1.8,
      lastInspected: '2026-10-28'
    },
    sanitation: {
      status: 'EXCELLENT',
      functionalPercentage: 96,
      doorToDoorCoverage: 94,
      communityToilets: 6,
      activeGarbageComplaints: 1,
      compostingYard: 'Operational',
      lastInspected: '2026-11-02'
    },
    streetlights: {
      status: 'GOOD',
      functionalPercentage: 89,
      totalPoles: 340,
      operationalLamps: 303,
      solarPoles: 55,
      activeFaults: 4,
      lastInspected: '2026-10-30'
    },
    drainage: {
      status: 'ATTENTION',
      functionalPercentage: 76,
      coveredDrainsKm: 16.4,
      openDrainsKm: 9.8,
      activeBlockages: 3,
      floodRiskLevel: 'Low',
      lastInspected: '2026-11-03'
    }
  },
  wards: [
    {
      wardNumber: 1,
      name: 'Ward 1 - Gurdwara Sahib & North Basti',
      representative: 'S. Balwinder Singh',
      population: 1850,
      households: 360,
      totalComplaints: 12,
      activeComplaints: 1,
      resolvedComplaints: 11,
      resolutionRate: 91.6,
      infrastructureScore: 88,
      keyFacility: 'Historic Gurdwara Sahib, Community Well'
    },
    {
      wardNumber: 2,
      name: 'Ward 2 - Market Chowk & Bus Stand',
      representative: 'Sh. Mohan Lal Gupta',
      population: 2200,
      households: 410,
      totalComplaints: 24,
      activeComplaints: 4,
      resolvedComplaints: 20,
      resolutionRate: 83.3,
      infrastructureScore: 79,
      keyFacility: 'Panchayat Commercial Complex, Main Bus Stop'
    },
    {
      wardNumber: 3,
      name: 'Ward 3 - Govt Senior Secondary School Area',
      representative: 'Smt. Jaswinder Kaur',
      population: 1950,
      households: 390,
      totalComplaints: 16,
      activeComplaints: 2,
      resolvedComplaints: 14,
      resolutionRate: 87.5,
      infrastructureScore: 85,
      keyFacility: 'Govt Senior Sec School, Playground'
    },
    {
      wardNumber: 4,
      name: 'Ward 4 - Canal Road & Agriculture Belt',
      representative: 'S. Sukhdev Singh Grewal',
      population: 1600,
      households: 310,
      totalComplaints: 9,
      activeComplaints: 1,
      resolvedComplaints: 8,
      resolutionRate: 88.8,
      infrastructureScore: 92,
      keyFacility: 'Irrigation Canal Sluice, Farmer Center'
    },
    {
      wardNumber: 5,
      name: 'Ward 5 - Health Sub-Center & Model Basti',
      representative: 'Dr. Amrik Singh',
      population: 2100,
      households: 430,
      totalComplaints: 18,
      activeComplaints: 2,
      resolvedComplaints: 16,
      resolutionRate: 88.9,
      infrastructureScore: 86,
      keyFacility: 'Primary Health Center (PHC), RO Water Plant'
    },
    {
      wardNumber: 6,
      name: 'Ward 6 - Veterinary Hospital & Dairy Cluster',
      representative: 'S. Manjit Singh',
      population: 1450,
      households: 280,
      totalComplaints: 11,
      activeComplaints: 1,
      resolvedComplaints: 10,
      resolutionRate: 90.9,
      infrastructureScore: 84,
      keyFacility: 'Veterinary Clinic, Milk Chilling Center'
    },
    {
      wardNumber: 7,
      name: 'Ward 7 - South Basti & Weavers Colony',
      representative: 'Smt. Manpreet Kaur',
      population: 1550,
      households: 320,
      totalComplaints: 14,
      activeComplaints: 2,
      resolvedComplaints: 12,
      resolutionRate: 85.7,
      infrastructureScore: 81,
      keyFacility: 'Anganwadi Center 1, Skill Training Room'
    },
    {
      wardNumber: 8,
      name: 'Ward 8 - Panchayat Bhawan & Central Park',
      representative: 'S. Jagdish Singh',
      population: 1550,
      households: 340,
      totalComplaints: 8,
      activeComplaints: 0,
      resolvedComplaints: 8,
      resolutionRate: 100.0,
      infrastructureScore: 95,
      keyFacility: 'Panchayat Bhawan, Seva Kendra, Central Park'
    }
  ],
  publicAssets: [
    {
      id: 'ast_01',
      name: 'Baddowal Grama Panchayat Bhawan & E-Seva Kendra',
      type: 'GOVERNMENT',
      ward: 8,
      lat: 30.8655,
      lng: 75.7680,
      status: 'OPERATIONAL',
      contact: '0161-2891234'
    },
    {
      id: 'ast_02',
      name: 'Government Senior Secondary School',
      type: 'EDUCATION',
      ward: 3,
      lat: 30.8682,
      lng: 75.7625,
      status: 'OPERATIONAL',
      contact: 'Principal: 98150-11223'
    },
    {
      id: 'ast_03',
      name: 'Primary Health Sub-Center (PHC)',
      type: 'HEALTH',
      ward: 5,
      lat: 30.8620,
      lng: 75.7710,
      status: 'OPERATIONAL',
      contact: 'Medical Officer: 98765-99887'
    },
    {
      id: 'ast_04',
      name: 'Overhead Drinking Water Tank & Pumping Station',
      type: 'WATER',
      ward: 5,
      lat: 30.8635,
      lng: 75.7695,
      status: 'OPERATIONAL',
      contact: 'Operator: Surjit'
    },
    {
      id: 'ast_05',
      name: 'Civil Veterinary Hospital',
      type: 'VETERINARY',
      ward: 6,
      lat: 30.8605,
      lng: 75.7640,
      status: 'OPERATIONAL',
      contact: 'Doctor: 98888-23456'
    },
    {
      id: 'ast_06',
      name: 'Solid Waste Material Recovery Facility (MRF)',
      type: 'SANITATION',
      ward: 7,
      lat: 30.8580,
      lng: 75.7745,
      status: 'OPERATIONAL',
      contact: 'Supervisor: Sukhdev'
    }
  ]
};
