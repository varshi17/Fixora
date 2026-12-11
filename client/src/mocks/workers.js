export const INITIAL_WORKERS = [
  {
    id: 'w_01',
    name: 'Surjit Kumar',
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&auto=format&fit=crop&q=80',
    mobile: '+91 98765 11220',
    designation: 'Road Maintenance Gang Lead',
    department: 'Public Works Department (PWD)',
    deptCode: 'PWD',
    assignedArea: 'Ward 12 - Model Town Market',
    currentWorkload: 2,
    taskCompletionCount: 48,
    status: 'Busy', // 'Available' | 'Busy' | 'On Leave'
    rating: 4.8,
    joinedDate: '2023-04-15'
  },
  {
    id: 'w_02',
    name: 'Harpreet Singh',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80',
    mobile: '+91 98765 33442',
    designation: 'Sanitation Chief Inspector',
    department: 'Sanitation Department',
    deptCode: 'SWM',
    assignedArea: 'Ward 7 - Sarabha Nagar',
    currentWorkload: 0,
    taskCompletionCount: 74,
    status: 'Available',
    rating: 4.9,
    joinedDate: '2022-08-20'
  },
  {
    id: 'w_03',
    name: 'Gurmeet Singh',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80',
    mobile: '+91 98765 44551',
    designation: 'Senior Lineman / Electrician',
    department: 'Electricity Board',
    deptCode: 'ELEC',
    assignedArea: 'Ward 15 - Dugri Phase 1 & 2',
    currentWorkload: 1,
    taskCompletionCount: 39,
    status: 'Busy',
    rating: 4.7,
    joinedDate: '2024-01-10'
  },
  {
    id: 'w_04',
    name: 'Rakesh Sharma',
    photo: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=120&auto=format&fit=crop&q=80',
    mobile: '+91 98765 66778',
    designation: 'Drainage Crew Supervisor',
    department: 'Drainage Department',
    deptCode: 'DRAIN',
    assignedArea: 'Ward 1 - Chaura Bazaar / Clock Tower',
    currentWorkload: 1,
    taskCompletionCount: 52,
    status: 'Busy',
    rating: 4.6,
    joinedDate: '2023-11-05'
  },
  {
    id: 'w_05',
    name: 'Balwinder Ram',
    photo: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=120&auto=format&fit=crop&q=80',
    mobile: '+91 98111 88990',
    designation: 'Water Pipeline Fitter',
    department: 'Water Supply & Sewage Board (WSSB)',
    deptCode: 'WSSB',
    assignedArea: 'Ward 12 - Model Town Market',
    currentWorkload: 0,
    taskCompletionCount: 31,
    status: 'Available',
    rating: 4.8,
    joinedDate: '2024-03-12'
  },
  {
    id: 'w_06',
    name: 'Mohan Lal',
    photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&auto=format&fit=crop&q=80',
    mobile: '+91 98722 33119',
    designation: 'Civil Mason / Concrete Specialist',
    department: 'Public Works Department (PWD)',
    deptCode: 'PWD',
    assignedArea: 'Ward 4 - Civil Lines',
    currentWorkload: 0,
    taskCompletionCount: 26,
    status: 'On Leave',
    rating: 4.5,
    joinedDate: '2023-09-01'
  }
];

export function getStoredWorkers() {
  const data = localStorage.getItem('fixora_dept_workers');
  if (data) {
    try {
      return JSON.parse(data);
    } catch {
      localStorage.setItem('fixora_dept_workers', JSON.stringify(INITIAL_WORKERS));
      return INITIAL_WORKERS;
    }
  }
  localStorage.setItem('fixora_dept_workers', JSON.stringify(INITIAL_WORKERS));
  return INITIAL_WORKERS;
}

export function saveStoredWorkers(workers) {
  localStorage.setItem('fixora_dept_workers', JSON.stringify(workers));
}
