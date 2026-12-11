export const MOCK_USERS = [
  {
    id: 'usr_citizen_01',
    name: 'Aarav Sharma',
    email: 'citizen@gmail.com', // Requested demo credential
    password: 'citizen123',
    role: 'citizen',
    phone: '+91 98765 43210',
    ward: 'Ward 12 - Model Town Market',
    mandal: 'Ludhiana West',
    district: 'Ludhiana',
    city: 'Ludhiana',
    status: 'ACTIVE',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    stats: {
      totalReports: 4,
      pending: 1,
      inProgress: 2,
      resolved: 1,
      civicPoints: 850,
      impactCount: 450
    },
    badges: [
      { id: 'first_report', name: 'First Report', icon: 'Award', date: '2026-08-10', desc: 'Submitted your first verified civic issue' },
      { id: 'verified_reporter', name: 'Verified Reporter', icon: 'CheckCircle', date: '2026-09-04', desc: '10+ accurate reports with AI verification' },
      { id: 'neighbourhood_hero', name: 'Neighbourhood Hero', icon: 'Shield', date: '2026-10-18', desc: 'Helped resolve 5+ critical community hazards' }
    ]
  },
  {
    id: 'usr_local_01',
    name: 'Er. Rajesh Verma',
    email: 'local@gmail.com', // Requested demo credential
    password: 'local123',
    role: 'local',
    department: 'Public Works Department (PWD)',
    deptCode: 'PWD',
    designation: 'Sub-Divisional Engineer (Zone 3)',
    phone: '+91 98111 22334',
    ward: 'Ward 12 - Model Town Market',
    mandal: 'Ludhiana West',
    district: 'Ludhiana',
    city: 'Ludhiana',
    status: 'ACTIVE',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'usr_admin_01',
    name: 'Dr. Pooja Malhotra, IAS',
    email: 'admin@gmail.com', // Requested demo credential
    password: 'admin123',
    role: 'admin',
    department: 'Municipal Administration',
    designation: 'Municipal Commissioner & Smart City Nodal Officer',
    phone: '+91 94170 99887',
    district: 'Ludhiana',
    city: 'Ludhiana',
    status: 'ACTIVE',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80'
  }
];

export const MOCK_CITIZENS_LIST = [
  { id: 'c1', name: 'Aarav Sharma', email: 'citizen@gmail.com', phone: '+91 98765 43210', ward: 'Ward 12 - Model Town', reportsCount: 4, points: 850, status: 'ACTIVE', joinedDate: '2026-01-15' },
  { id: 'c2', name: 'Sunita Rao', email: 'sunita.rao@example.com', phone: '+91 98221 44556', ward: 'Ward 4 - Civil Lines', reportsCount: 22, points: 1420, status: 'ACTIVE', joinedDate: '2026-02-10' },
  { id: 'c3', name: 'Karanjit Singh', email: 'karanjit.singh@example.com', phone: '+91 99140 88776', ward: 'Ward 7 - Sarabha Nagar', reportsCount: 11, points: 810, status: 'ACTIVE', joinedDate: '2026-03-01' },
  { id: 'c4', name: 'Priya Iyer', email: 'priya.iyer@example.com', phone: '+91 98880 33221', ward: 'Ward 18 - Aggar Nagar', reportsCount: 7, points: 640, status: 'ACTIVE', joinedDate: '2026-04-12' },
  { id: 'c5', name: 'Manish Gupta', email: 'manish.g@example.com', phone: '+91 97790 55443', ward: 'Ward 1 - Chaura Bazaar', reportsCount: 6, points: 520, status: 'INACTIVE', joinedDate: '2026-05-20' }
];

export const MOCK_OFFICIALS_LIST = [
  { id: 'o1', name: 'Er. Rajesh Verma', email: 'local@gmail.com', phone: '+91 98111 22334', department: 'Public Works Department (PWD)', designation: 'Sub-Divisional Engineer', ward: 'Ward 12 - Model Town', status: 'ACTIVE' },
  { id: 'o2', name: 'Dr. Anita Desai', email: 'anita.desai@swm.gov.in', phone: '+91 98440 99881', department: 'Sanitation Department', designation: 'Chief Sanitary Inspector', ward: 'Ward 7 - Sarabha Nagar', status: 'ACTIVE' },
  { id: 'o3', name: 'Er. V. K. Gupta', email: 'vk.gupta@elec.gov.in', phone: '+91 98770 11223', department: 'Electricity Board', designation: 'Senior Power Engineer', ward: 'Ward 4 - Civil Lines', status: 'ACTIVE' },
  { id: 'o4', name: 'Er. Gurpreet Singh', email: 'gurpreet.wssb@gov.in', phone: '+91 94172 33445', department: 'Water Supply Department', designation: 'Executive Water Engineer', ward: 'Ward 15 - Dugri', status: 'ACTIVE' },
  { id: 'o5', name: 'Shri A. N. Verma', email: 'an.verma@drainage.gov.in', phone: '+91 98140 66778', department: 'Drainage Department', designation: 'Town Drainage Officer', ward: 'Ward 1 - Chaura Bazaar', status: 'ACTIVE' }
];

export const MOCK_WORKERS_LIST = [
  { id: 'w1', name: 'Surjit Kumar', phone: '+91 98765 11220', department: 'Public Works Department (PWD)', skills: 'Asphalt paving, road patching', activeTasks: 2, status: 'AVAILABLE' },
  { id: 'w2', name: 'Mohan Lal', phone: '+91 98765 22331', department: 'Public Works Department (PWD)', skills: 'Compactor roller operator', activeTasks: 1, status: 'ON_DUTY' },
  { id: 'w3', name: 'Harpreet Singh', phone: '+91 98765 33442', department: 'Sanitation Department', skills: 'Hydraulic waste compactor driver', activeTasks: 3, status: 'ON_DUTY' },
  { id: 'w4', name: 'Raju Ram', phone: '+91 98765 44553', department: 'Water Supply Department', skills: 'Underground pipeline plumbing', activeTasks: 1, status: 'AVAILABLE' },
  { id: 'w5', name: 'Deepak Sharma', phone: '+91 98765 55664', department: 'Electricity Board', skills: 'High-voltage line electrician', activeTasks: 0, status: 'AVAILABLE' }
];

export const MOCK_LEADERBOARD = [
  { rank: 1, name: 'Sunita Rao', ward: 'Ward 4 - Civil Lines', points: 1420, resolvedCount: 22, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80' },
  { rank: 2, name: 'Aarav Sharma (You)', ward: 'Ward 12 - Model Town Market', points: 850, resolvedCount: 1, isCurrentUser: true, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80' },
  { rank: 3, name: 'Karanjit Singh', ward: 'Ward 7 - Sarabha Nagar', points: 810, resolvedCount: 11, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80' },
  { rank: 4, name: 'Priya Iyer', ward: 'Ward 18 - Aggar Nagar', points: 640, resolvedCount: 7, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80' },
  { rank: 5, name: 'Manish Gupta', ward: 'Ward 1 - Chaura Bazaar', points: 520, resolvedCount: 6, avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&auto=format&fit=crop&q=80' }
];
