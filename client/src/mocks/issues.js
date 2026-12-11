export const INITIAL_ISSUES = [
  // Aarav Sharma's reports (usr_citizen_01 / citizen@gmail.com)
  {
    id: 'FIX-2026-1082',
    title: 'Deep hazardous pothole near Model Town Main Market',
    description: 'A crater-like 8-inch deep pothole has formed right in the middle of the market road outside Gupta Sweets. Two two-wheelers have skidded here during the evening rush hour.',
    category: 'Road/Pothole',
    status: 'IN_PROGRESS',
    priority: 'CRITICAL',
    mandal: 'Ludhiana West',
    ward: 'Ward 12 - Model Town Market',
    address: 'Near Gupta Sweets, Main Road, Model Town Market, Ludhiana, Punjab 141002',
    lat: 30.8926,
    lng: 75.8362,
    reportedBy: {
      id: 'usr_citizen_01',
      name: 'Aarav Sharma',
      email: 'citizen@gmail.com',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'
    },
    photoUrl: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?w=800&auto=format&fit=crop&q=80',
    department: 'Public Works Department (PWD)',
    deptCode: 'PWD',
    assignedWorker: 'Surjit Kumar (+91 98765 11220)',
    reportedAt: '2026-11-02T09:30:00.000Z',
    updatedAt: '2026-11-03T14:15:00.000Z',
    confirmationsCount: 18,
    userConfirmed: true,
    aiAnalysis: {
      category: 'Road/Pothole',
      confidence: 0.96,
      severity: 'CRITICAL',
      priorityTier: 'CRITICAL',
      estimatedDepthCm: 18,
      riskAssessment: 'High probability of motorcycle falls and vehicle axle damage during peak traffic hours.',
      duplicateDetected: false
    },
    timeline: [
      {
        status: 'PENDING',
        title: 'Issue Reported by Citizen',
        description: 'Report filed with verified GPS metadata & photo proof.',
        timestamp: '2026-11-02T09:30:00.000Z',
        actor: 'Aarav Sharma (Citizen)'
      },
      {
        status: 'ASSIGNED',
        title: 'Auto-Triaged & Routed to PWD',
        description: 'Computer Vision classified pothole with 96% confidence. Assigned to Er. Rajesh Verma (PWD Zone 3).',
        timestamp: '2026-11-02T09:32:00.000Z',
        actor: 'Fixora AI Dispatch'
      },
      {
        status: 'IN_PROGRESS',
        title: 'Road Repair Crew Dispatched',
        description: 'Cold asphalt mix unit and compacting roller assigned to site inspection.',
        timestamp: '2026-11-03T11:00:00.000Z',
        actor: 'Er. Rajesh Verma (PWD)'
      }
    ]
  },
  {
    id: 'FIX-2026-1075',
    title: 'Overflowing municipal dumpster and scattered bio-waste near Sarabha Nagar',
    description: 'The green community garbage bin has not been cleared for 4 days. Waste is spilling across the pedestrian sidewalk and stray cattle are creating traffic snarls.',
    category: 'Garbage',
    status: 'RESOLVED',
    priority: 'HIGH',
    mandal: 'Ludhiana West',
    ward: 'Ward 7 - Sarabha Nagar',
    address: 'Corner of Block-C, Sarabha Nagar Main Market, Ludhiana, Punjab 141001',
    lat: 30.8872,
    lng: 75.8155,
    reportedBy: {
      id: 'usr_citizen_01',
      name: 'Aarav Sharma',
      email: 'citizen@gmail.com',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'
    },
    photoUrl: 'https://images.unsplash.com/photo-1605600659908-0ef719419d41?w=800&auto=format&fit=crop&q=80',
    department: 'Sanitation Department',
    deptCode: 'SWM',
    assignedWorker: 'Harpreet Singh (+91 98765 33442)',
    reportedAt: '2026-10-30T08:15:00.000Z',
    updatedAt: '2026-11-01T16:45:00.000Z',
    confirmationsCount: 24,
    userConfirmed: true,
    aiAnalysis: {
      category: 'Garbage',
      confidence: 0.94,
      severity: 'HIGH',
      priorityTier: 'HIGH',
      riskAssessment: 'Vector-borne pathogen risk and blocked pedestrian drainage channel.',
      duplicateDetected: false
    },
    resolutionProof: {
      photoUrl: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800&auto=format&fit=crop&q=80',
      completedAt: '2026-11-01T16:30:00.000Z',
      remarks: 'Dumpster cleared with hydraulic compactor vehicle #PB-10-CZ-4412. Area disinfected with bleaching powder.',
      officerName: 'Dr. Anita Desai (Chief Sanitary Inspector)'
    },
    timeline: [
      {
        status: 'PENDING',
        title: 'Report Logged',
        description: 'Photo and coordinates verified.',
        timestamp: '2026-10-30T08:15:00.000Z',
        actor: 'Citizen'
      },
      {
        status: 'IN_PROGRESS',
        title: 'Sanitation Crew on Location',
        description: 'Compactor vehicle deployed.',
        timestamp: '2026-11-01T10:00:00.000Z',
        actor: 'Sanitation Dept'
      },
      {
        status: 'RESOLVED',
        title: 'Resolved & Disinfected',
        description: 'Site cleared and geo-tagged resolution photo uploaded.',
        timestamp: '2026-11-01T16:30:00.000Z',
        actor: 'Dr. Anita Desai'
      }
    ]
  },
  {
    id: 'FIX-2026-1048',
    title: 'Severe rainwater flooding underpass blocking vehicular transit in Dugri',
    description: 'Choked underground storm drains caused 2 feet of standing water in the railway underpass after moderate rain. Low-chassis cars and auto-rickshaws are getting stranded.',
    category: 'Waterlogging',
    status: 'IN_PROGRESS',
    priority: 'HIGH',
    mandal: 'Ludhiana South',
    ward: 'Ward 15 - Dugri Phase 1 & 2',
    address: 'Railway Crossing Underpass, Dugri Phase 1, Ludhiana, Punjab 141013',
    lat: 30.8760,
    lng: 75.7950,
    reportedBy: {
      id: 'usr_citizen_01',
      name: 'Aarav Sharma',
      email: 'citizen@gmail.com',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'
    },
    photoUrl: 'https://images.unsplash.com/photo-1547683905-f686c993aae5?w=800&auto=format&fit=crop&q=80',
    department: 'Drainage Department',
    deptCode: 'DRAIN',
    assignedWorker: 'Raju Ram (+91 98765 44553)',
    reportedAt: '2026-11-02T16:00:00.000Z',
    updatedAt: '2026-11-03T08:30:00.000Z',
    confirmationsCount: 15,
    userConfirmed: true,
    aiAnalysis: {
      category: 'Waterlogging',
      confidence: 0.93,
      severity: 'HIGH',
      priorityTier: 'HIGH',
      riskAssessment: 'Underpass traffic paralysis and risk of submerged vehicle engine seizure.',
      duplicateDetected: false
    },
    timeline: [
      {
        status: 'PENDING',
        title: 'Report Logged',
        description: 'Reported with GPS location and photo.',
        timestamp: '2026-11-02T16:00:00.000Z',
        actor: 'Aarav Sharma'
      },
      {
        status: 'IN_PROGRESS',
        title: 'Dewatering Pumps Operating',
        description: 'Two 50 HP diesel suction pumps deployed on site.',
        timestamp: '2026-11-03T08:30:00.000Z',
        actor: 'Shri A. N. Verma (Drainage Dept)'
      }
    ]
  },
  {
    id: 'FIX-2026-1022',
    title: 'Damaged water supply pipe leaking onto Model Town Extension lane',
    description: 'Underground potable water line is leaking heavily into the gravel street. Water pressure in adjacent households has dropped to a trickle.',
    category: 'Water Supply',
    status: 'PENDING',
    priority: 'MEDIUM',
    mandal: 'Ludhiana West',
    ward: 'Ward 12 - Model Town Market',
    address: 'Lane 4, Model Town Extension, Ludhiana, Punjab 141002',
    lat: 30.8940,
    lng: 75.8340,
    reportedBy: {
      id: 'usr_citizen_01',
      name: 'Aarav Sharma',
      email: 'citizen@gmail.com',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'
    },
    photoUrl: 'https://images.unsplash.com/photo-1547683905-f686c993aae5?w=800&auto=format&fit=crop&q=80',
    department: 'Water Supply Department',
    deptCode: 'WSSB',
    reportedAt: '2026-11-03T07:15:00.000Z',
    updatedAt: '2026-11-03T07:15:00.000Z',
    confirmationsCount: 5,
    userConfirmed: true,
    aiAnalysis: {
      category: 'Water Supply',
      confidence: 0.92,
      severity: 'MEDIUM',
      priorityTier: 'MEDIUM',
      riskAssessment: 'Clean drinking water loss and localized road erosion.',
      duplicateDetected: false
    },
    timeline: [
      {
        status: 'PENDING',
        title: 'Complaint Registered',
        description: 'Logged by citizen via Fixora.',
        timestamp: '2026-11-03T07:15:00.000Z',
        actor: 'Aarav Sharma'
      }
    ]
  },

  // Issues reported by other citizens (visible to Local Officials and Super Admin, but NOT in Aarav Sharma's personal view)
  {
    id: 'FIX-2026-1064',
    title: 'Broken sodium streetlight pole causing pitch dark stretch near Civil Lines Club',
    description: 'Pole #SL-88 is damaged with dangling wires after a delivery truck brushed against it. Entire 200m stretch is completely dark at night.',
    category: 'Streetlight',
    status: 'ASSIGNED',
    priority: 'HIGH',
    mandal: 'Ludhiana East',
    ward: 'Ward 4 - Civil Lines',
    address: 'Near Old Session Courts Road, Civil Lines, Ludhiana, Punjab 141001',
    lat: 30.9085,
    lng: 75.8458,
    reportedBy: {
      id: 'usr_citizen_02',
      name: 'Sunita Rao',
      email: 'sunita.rao@example.com',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80'
    },
    photoUrl: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=800&auto=format&fit=crop&q=80',
    department: 'Electricity Board',
    deptCode: 'ELEC',
    assignedWorker: 'Deepak Sharma (+91 98765 55664)',
    reportedAt: '2026-11-01T19:40:00.000Z',
    updatedAt: '2026-11-02T10:00:00.000Z',
    confirmationsCount: 11,
    userConfirmed: false,
    aiAnalysis: {
      category: 'Streetlight',
      confidence: 0.91,
      severity: 'HIGH',
      priorityTier: 'HIGH',
      riskAssessment: 'Pedestrian security risk and live wire exposure possibility.',
      duplicateDetected: false
    },
    timeline: [
      {
        status: 'PENDING',
        title: 'Report Submitted',
        description: 'Citizen reported broken pole with image.',
        timestamp: '2026-11-01T19:40:00.000Z',
        actor: 'Sunita Rao'
      },
      {
        status: 'ASSIGNED',
        title: 'Assigned to Power Distribution Unit',
        description: 'Dispatched to Er. V. K. Gupta for crane-assisted pole replacement.',
        timestamp: '2026-11-02T10:00:00.000Z',
        actor: 'Electricity Board'
      }
    ]
  },
  {
    id: 'FIX-2026-1059',
    title: 'Open sewer manhole without lid near Primary School in Chaura Bazaar',
    description: 'Severe accident risk! The iron cover of this deep drainage manhole is missing. Located right opposite Govt Elementary School where small children walk daily.',
    category: 'Drainage',
    status: 'IN_PROGRESS',
    priority: 'CRITICAL',
    mandal: 'Ludhiana East',
    ward: 'Ward 1 - Chaura Bazaar',
    address: 'Opposite Govt Elementary School, Chaura Bazaar, Ludhiana, Punjab 141008',
    lat: 30.9160,
    lng: 75.8524,
    reportedBy: {
      id: 'usr_citizen_03',
      name: 'Karanjit Singh',
      email: 'karanjit.singh@example.com',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80'
    },
    photoUrl: 'https://images.unsplash.com/photo-1584467735871-8e85353a8413?w=800&auto=format&fit=crop&q=80',
    department: 'Drainage Department',
    deptCode: 'DRAIN',
    assignedWorker: 'Raju Ram (+91 98765 44553)',
    reportedAt: '2026-11-03T07:15:00.000Z',
    updatedAt: '2026-11-03T07:15:00.000Z',
    confirmationsCount: 37,
    userConfirmed: false,
    aiAnalysis: {
      category: 'Drainage',
      confidence: 0.98,
      severity: 'CRITICAL',
      priorityTier: 'CRITICAL',
      riskAssessment: 'Life-threatening falling hazard, especially for school students & night cyclists.',
      duplicateDetected: false
    },
    timeline: [
      {
        status: 'PENDING',
        title: 'Urgent Issue Raised',
        description: 'Auto-escalated to Level 1 Alert due to proximity to school zone.',
        timestamp: '2026-11-03T07:15:00.000Z',
        actor: 'Karanjit Singh'
      },
      {
        status: 'IN_PROGRESS',
        title: 'Emergency Barricading Placed',
        description: 'Warning flags and replacement reinforced concrete lid in transit.',
        timestamp: '2026-11-03T09:00:00.000Z',
        actor: 'Municipal Emergency Squad'
      }
    ]
  },
  {
    id: 'FIX-2026-1033',
    title: 'Heavy industrial chemical debris dumped on Focal Point Phase 5 green belt',
    description: 'Unidentified commercial trucks dumped plastic and metal slag on public green belt at midnight. Pungent chemical odor.',
    category: 'Garbage',
    status: 'ASSIGNED',
    priority: 'HIGH',
    mandal: 'Ludhiana East',
    ward: 'Ward 21 - Focal Point Extension',
    address: 'Near Phase 5 Industrial Junction, Focal Point, Ludhiana, Punjab 141010',
    lat: 30.8650,
    lng: 75.9120,
    reportedBy: {
      id: 'usr_citizen_04',
      name: 'Priya Iyer',
      email: 'priya.iyer@example.com',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80'
    },
    photoUrl: 'https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?w=800&auto=format&fit=crop&q=80',
    department: 'Sanitation Department',
    deptCode: 'SWM',
    assignedWorker: 'Harpreet Singh (+91 98765 33442)',
    reportedAt: '2026-11-01T12:00:00.000Z',
    updatedAt: '2026-11-02T09:00:00.000Z',
    confirmationsCount: 14,
    userConfirmed: false,
    aiAnalysis: {
      category: 'Garbage',
      confidence: 0.95,
      severity: 'HIGH',
      priorityTier: 'HIGH',
      riskAssessment: 'Industrial dumping violation and public health hazard.',
      duplicateDetected: false
    },
    timeline: [
      {
        status: 'PENDING',
        title: 'Complaint Registered',
        description: 'Logged with photo evidence.',
        timestamp: '2026-11-01T12:00:00.000Z',
        actor: 'Priya Iyer'
      },
      {
        status: 'ASSIGNED',
        title: 'Sanitation Squad Assigned',
        description: 'JCB earthmover requested for industrial scrap clearance.',
        timestamp: '2026-11-02T09:00:00.000Z',
        actor: 'Sanitation Dept'
      }
    ]
  }
];

export function getStoredIssues() {
  const local = localStorage.getItem('fixora_issues_sih');
  if (local) {
    try {
      return JSON.parse(local);
    } catch {
      return INITIAL_ISSUES;
    }
  }
  localStorage.setItem('fixora_issues_sih', JSON.stringify(INITIAL_ISSUES));
  return INITIAL_ISSUES;
}

export function saveStoredIssues(issues) {
  localStorage.setItem('fixora_issues_sih', JSON.stringify(issues));
}
