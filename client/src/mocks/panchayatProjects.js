// Initial Panchayat Development Projects for Grama Panchayat Portal
export const INITIAL_PROJECTS = [
  {
    id: 'PRJ-2026-01',
    title: 'Solar Streetlight Installation along Main Canal Road',
    category: 'STREETLIGHT',
    ward: 'Ward 4 - Canal Road & Agriculture Belt',
    budgetLakhs: 8.5,
    department: 'Rural Electrification & Energy',
    status: 'IN_PROGRESS',
    progressPercentage: 65,
    startDate: '2026-09-10',
    expectedCompletionDate: '2026-11-30',
    inCharge: 'Er. Rajesh Verma',
    contractor: 'Punjab Solar Systems Ltd.',
    description: 'Erection of 45 high-lumen solar LED street poles with dusk-to-dawn sensors to improve nighttime pedestrian & tractor safety along the 2.4 km canal stretch.',
    photo: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?w=600',
    lat: 30.8690,
    lng: 75.7590
  },
  {
    id: 'PRJ-2026-02',
    title: 'Underground Storm Drainage Network Phase II',
    category: 'DRAINAGE',
    ward: 'Ward 2 - Market Chowk & Bus Stand',
    budgetLakhs: 24.0,
    department: 'Public Works Department (PWD)',
    status: 'IN_PROGRESS',
    progressPercentage: 40,
    startDate: '2026-08-15',
    expectedCompletionDate: '2026-12-31',
    inCharge: 'Gurjit Singh (JE PWD)',
    contractor: 'Apex Infra Projects',
    description: 'Laying 1.8 km reinforced concrete pipe drainage with catch basins to permanently eradicate monsoon water-logging in the commercial market area.',
    photo: 'https://images.unsplash.com/photo-1541888946425-d0fbb186c5f8?w=600',
    lat: 30.8640,
    lng: 75.7660
  },
  {
    id: 'PRJ-2026-03',
    title: 'Community Reverse Osmosis (RO) Drinking Water Plant',
    category: 'WATER_SUPPLY',
    ward: 'Ward 5 - Health Sub-Center & Model Basti',
    budgetLakhs: 12.5,
    department: 'Rural Water Supply & Sanitation (RWSS)',
    status: 'COMPLETED',
    progressPercentage: 100,
    startDate: '2026-05-01',
    expectedCompletionDate: '2026-09-15',
    inCharge: 'Sh. Harpreet Singh (VDO)',
    contractor: 'PureAqua Technologies',
    description: '1000 Litres/Hour commercial RO purification system with automated smart card dispensing, serving 900+ rural households with pure tested drinking water.',
    photo: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600',
    lat: 30.8625,
    lng: 75.7705
  },
  {
    id: 'PRJ-2026-04',
    title: 'Interlocking Concrete Paver Road & Footpaths',
    category: 'ROADS',
    ward: 'Ward 1 - Gurdwara Sahib & North Basti',
    budgetLakhs: 16.0,
    department: 'Grama Panchayat & PWD',
    status: 'APPROVED',
    progressPercentage: 15,
    startDate: '2026-10-20',
    expectedCompletionDate: '2026-12-25',
    inCharge: 'Surjit Kumar (Field Officer)',
    contractor: 'Baddowal Nirman Sahkari Sabha',
    description: 'Constructing 80mm heavy-duty interlocking paver block road around the village community center and Gurdwara complex with designated pedestrian walks.',
    photo: 'https://images.unsplash.com/photo-1517646287270-a5a9ca602e5c?w=600',
    lat: 30.8670,
    lng: 75.7610
  },
  {
    id: 'PRJ-2026-05',
    title: 'Solid Waste Material Recovery & Composting Yard',
    category: 'SANITATION',
    ward: 'Ward 7 - South Basti & Weavers Colony',
    budgetLakhs: 6.8,
    department: 'Swachh Bharat Mission (Gramin)',
    status: 'PROPOSED',
    progressPercentage: 0,
    startDate: '2026-12-01',
    expectedCompletionDate: '2027-02-28',
    inCharge: 'Panchayat Health Committee',
    contractor: 'Tender floated',
    description: 'Covered concrete shed with 4 bio-composting pits and dry waste segregation bays to transform organic village waste into rich agricultural manure.',
    photo: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=600',
    lat: 30.8575,
    lng: 75.7735
  },
  {
    id: 'PRJ-2026-06',
    title: 'Primary Health Sub-Center Boundary Wall & Solar Rooftop',
    category: 'COMMUNITY_INFRA',
    ward: 'Ward 5 - Health Sub-Center & Model Basti',
    budgetLakhs: 9.2,
    department: 'Health & Family Welfare',
    status: 'IN_PROGRESS',
    progressPercentage: 80,
    startDate: '2026-09-01',
    expectedCompletionDate: '2026-11-20',
    inCharge: 'Er. Rajesh Verma',
    contractor: 'Punjab Civil Works Corp',
    description: 'Erection of secure perimeter boundary wall with iron gates, rainwater harvesting pit, and 5 kW rooftop solar PV installation for uninterrupted vaccine refrigeration.',
    photo: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600',
    lat: 30.8618,
    lng: 75.7715
  }
];

const LOCAL_STORAGE_KEY = 'fixora_panchayat_projects';

export function getStoredProjects() {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(INITIAL_PROJECTS));
      return [...INITIAL_PROJECTS];
    }
    return JSON.parse(raw);
  } catch (err) {
    console.error('Failed to read panchayat projects from localStorage', err);
    return [...INITIAL_PROJECTS];
  }
}

export function saveStoredProjects(projects) {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(projects));
  } catch (err) {
    console.error('Failed to save panchayat projects to localStorage', err);
  }
}
