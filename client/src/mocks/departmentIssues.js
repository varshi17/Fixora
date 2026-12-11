// Initial rich dataset of civic complaints for Local Government Officials
// Geographically centered around Ludhiana municipal divisions & Grama Panchayats (Ward 12, Ward 7, Ward 15, Ward 4, Ward 21, Ward 1)

export const INITIAL_DEPARTMENT_ISSUES = [
  {
    id: 'FIX-2026-1082',
    title: 'Deep hazardous pothole near Model Town Main Market',
    description: 'A crater-like 8-inch deep pothole has formed right in the middle of the market road outside Gupta Sweets. Two two-wheelers have skidded here during the evening rush hour.',
    category: 'Potholes',
    status: 'IN_PROGRESS',
    priority: 'CRITICAL',
    aiScore: 94,
    confidence: 96,
    severity: 'CRITICAL',
    mandal: 'Ludhiana West',
    ward: 'Ward 12 - Model Town Market',
    panchayat: 'Model Town Sub-Division',
    address: 'Near Gupta Sweets, Main Road, Model Town Market, Ludhiana, Punjab 141002',
    lat: 30.8926,
    lng: 75.8362,
    reportedBy: {
      id: 'usr_citizen_01',
      name: 'Aarav Sharma',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
      phone: '+91 98765 *****'
    },
    photoUrl: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?w=800&auto=format&fit=crop&q=80',
    department: 'Public Works Department (PWD)',
    deptCode: 'PWD',
    assignedWorker: {
      id: 'w_01',
      name: 'Surjit Kumar',
      phone: '+91 98765 11220',
      designation: 'Road Maintenance Gang Lead'
    },
    reportedAt: '2026-11-02T09:30:00.000Z',
    updatedAt: '2026-11-03T14:15:00.000Z',
    confirmationsCount: 18,
    affectedCitizensEstimated: 2400,
    publicSafetyImpact: 'High risk of vehicular skidding and serious two-wheeler accidents during peak shopping hours.',
    duplicateReportsCount: 2,
    aiRecommendation: 'Immediate cold-mix bitumen patching + surface roller compaction required within 4-hour emergency SLA.',
    timeline: [
      {
        status: 'SUBMITTED',
        title: 'Complaint Submitted by Citizen',
        remarks: 'Report filed with verified GPS metadata & photo proof.',
        timestamp: '2026-11-02T09:30:00.000Z',
        actor: 'Aarav Sharma (Resident)'
      },
      {
        status: 'UNDER_REVIEW',
        title: 'AI Triage & Review Completed',
        remarks: 'Classified as Critical Road Hazard. Assigned AI Priority Score of 94/100.',
        timestamp: '2026-11-02T09:32:00.000Z',
        actor: 'Fixora AI Engine'
      },
      {
        status: 'ASSIGNED',
        title: 'Assigned to Field Crew',
        remarks: 'Dispatched to Surjit Kumar (PWD Zone 3 Road Gang).',
        timestamp: '2026-11-02T10:15:00.000Z',
        actor: 'Er. Rajesh Verma (Executive Engineer)'
      },
      {
        status: 'IN_PROGRESS',
        title: 'Work in Progress On-Site',
        remarks: 'Cold mix asphalt supply truck and compacting roller reached location.',
        timestamp: '2026-11-03T11:00:00.000Z',
        actor: 'Surjit Kumar (Field Worker)'
      }
    ]
  },
  {
    id: 'FIX-2026-1075',
    title: 'Overflowing municipal dumpster and bio-waste near Sarabha Nagar',
    description: 'The green community garbage bin has not been cleared for 4 days. Waste is spilling across the pedestrian sidewalk and stray cattle are creating traffic snarls.',
    category: 'Garbage',
    status: 'RESOLVED',
    priority: 'HIGH',
    aiScore: 88,
    confidence: 94,
    severity: 'HIGH',
    mandal: 'Ludhiana West',
    ward: 'Ward 7 - Sarabha Nagar',
    panchayat: 'Sarabha Nagar Municipal Zone',
    address: 'Corner of Block-C, Sarabha Nagar Main Market, Ludhiana, Punjab 141001',
    lat: 30.8872,
    lng: 75.8155,
    reportedBy: {
      id: 'usr_citizen_02',
      name: 'Simran Kaur',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80',
      phone: '+91 98141 *****'
    },
    photoUrl: 'https://images.unsplash.com/photo-1605600659908-0ef719419d41?w=800&auto=format&fit=crop&q=80',
    department: 'Sanitation Department',
    deptCode: 'SWM',
    assignedWorker: {
      id: 'w_02',
      name: 'Harpreet Singh',
      phone: '+91 98765 33442',
      designation: 'Sanitation Inspector'
    },
    reportedAt: '2026-10-30T08:15:00.000Z',
    updatedAt: '2026-11-01T16:45:00.000Z',
    confirmationsCount: 24,
    affectedCitizensEstimated: 1800,
    publicSafetyImpact: 'Disease vector hazard, foul odor, and blockage of pedestrian footpath.',
    duplicateReportsCount: 4,
    aiRecommendation: 'Hydraulic compactor truck dispatch + disinfectant spraying required.',
    timeline: [
      {
        status: 'SUBMITTED',
        title: 'Report Submitted',
        remarks: 'Reported with geo-tagged photograph.',
        timestamp: '2026-10-30T08:15:00.000Z',
        actor: 'Simran Kaur'
      },
      {
        status: 'ASSIGNED',
        title: 'Assigned to Sanitation Wing',
        remarks: 'Assigned to Ward 7 Sanitation Squad.',
        timestamp: '2026-10-30T09:00:00.000Z',
        actor: 'Zonal Health Officer'
      },
      {
        status: 'IN_PROGRESS',
        title: 'Waste Lifting Underway',
        remarks: 'Compactor vehicle dispatched to site.',
        timestamp: '2026-10-31T07:30:00.000Z',
        actor: 'Harpreet Singh'
      },
      {
        status: 'RESOLVED',
        title: 'Resolved & Sanitised',
        remarks: 'Lifting complete and bleaching powder applied.',
        timestamp: '2026-11-01T16:45:00.000Z',
        actor: 'Harpreet Singh'
      }
    ],
    resolutionProof: {
      photoUrl: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800&auto=format&fit=crop&q=80',
      completedAt: '2026-11-01T16:30:00.000Z',
      remarks: 'Dumpster cleared with hydraulic compactor vehicle #PB-10-CZ-4412. Area disinfected with lime/bleaching powder.',
      officerName: 'Er. Rajesh Verma'
    }
  },
  {
    id: 'FIX-2026-1064',
    title: 'Cluster of 5 broken LED streetlights creating blind dark stretch',
    description: 'Streetlights on the internal road between Street 3 and 5 in Dugri Phase 1 are completely dead for the past week. Multiple thefts and chain snatching reported recently.',
    category: 'Streetlights',
    status: 'ASSIGNED',
    priority: 'HIGH',
    aiScore: 82,
    confidence: 91,
    severity: 'HIGH',
    mandal: 'Ludhiana South',
    ward: 'Ward 15 - Dugri Phase 1 & 2',
    panchayat: 'Dugri Urban Ward',
    address: 'Near Community Park, Street 4, Dugri Phase 1, Ludhiana, Punjab 141013',
    lat: 30.8654,
    lng: 75.8421,
    reportedBy: {
      id: 'usr_citizen_03',
      name: 'Rohan Mehra',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80',
      phone: '+91 99887 *****'
    },
    photoUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=800&auto=format&fit=crop&q=80',
    department: 'Electricity Board',
    deptCode: 'ELEC',
    assignedWorker: {
      id: 'w_03',
      name: 'Gurmeet Singh',
      phone: '+91 98765 44551',
      designation: 'Senior Lineman / Electrician'
    },
    reportedAt: '2026-11-01T19:40:00.000Z',
    updatedAt: '2026-11-02T11:20:00.000Z',
    confirmationsCount: 15,
    affectedCitizensEstimated: 3200,
    publicSafetyImpact: 'Zero night visibility, severe pedestrian vulnerability, and criminal hazard.',
    duplicateReportsCount: 1,
    aiRecommendation: 'Replace burnt capacitors and LED fixture assemblies using hydraulic hoist ladder.',
    timeline: [
      {
        status: 'SUBMITTED',
        title: 'Report Logged',
        remarks: 'Night photograph uploaded confirming blackout.',
        timestamp: '2026-11-01T19:40:00.000Z',
        actor: 'Rohan Mehra'
      },
      {
        status: 'ASSIGNED',
        title: 'Assigned to Electrical Department',
        remarks: 'Assigned to Gurmeet Singh with work order #WO-ELEC-442.',
        timestamp: '2026-11-02T11:20:00.000Z',
        actor: 'Er. Rajesh Verma'
      }
    ]
  },
  {
    id: 'FIX-2026-1051',
    title: 'Severe drainage overflow and blocked sewer line during rains',
    description: 'Black sewer water is bubbling out of the main manhole and flooding the entrance of Government Senior Secondary School. Foul stench and health hazard for children.',
    category: 'Drainage',
    status: 'SUBMITTED',
    priority: 'CRITICAL',
    aiScore: 97,
    confidence: 98,
    severity: 'CRITICAL',
    mandal: 'Ludhiana West',
    ward: 'Ward 4 - Civil Lines',
    panchayat: 'Civil Lines Directorate',
    address: 'Opposite Government Senior Secondary School, Civil Lines, Ludhiana 141001',
    lat: 30.9082,
    lng: 75.8458,
    reportedBy: {
      id: 'usr_citizen_04',
      name: 'Jaspreet Singh',
      avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100&auto=format&fit=crop&q=80',
      phone: '+91 98722 *****'
    },
    photoUrl: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&auto=format&fit=crop&q=80',
    department: 'Drainage Department',
    deptCode: 'DRAIN',
    assignedWorker: null,
    reportedAt: '2026-11-03T07:10:00.000Z',
    updatedAt: '2026-11-03T07:15:00.000Z',
    confirmationsCount: 31,
    affectedCitizensEstimated: 4500,
    publicSafetyImpact: 'Critical health risk to school students and complete blockage of school entrance.',
    duplicateReportsCount: 3,
    aiRecommendation: 'Deploy Super-Sucker suction machine and jetting machine immediately.',
    timeline: [
      {
        status: 'SUBMITTED',
        title: 'Emergency Complaint Submitted',
        remarks: 'High urgency flag raised by AI due to school vicinity.',
        timestamp: '2026-11-03T07:10:00.000Z',
        actor: 'Jaspreet Singh'
      },
      {
        status: 'UNDER_REVIEW',
        title: 'Flagged for Critical Action',
        remarks: 'Priority score 97/100. P0 status requires response within 4 hours.',
        timestamp: '2026-11-03T07:12:00.000Z',
        actor: 'Fixora AI Engine'
      }
    ]
  },
  {
    id: 'FIX-2026-1044',
    title: 'Extensive waterlogging on GT Road connecting Chaura Bazaar',
    description: 'After yesterday light shower, 1.5 feet deep water has accumulated on the arterial road because stormwater drains are completely choked with plastic waste.',
    category: 'Waterlogging',
    status: 'IN_PROGRESS',
    priority: 'HIGH',
    aiScore: 86,
    confidence: 93,
    severity: 'HIGH',
    mandal: 'Ludhiana East',
    ward: 'Ward 1 - Chaura Bazaar / Clock Tower',
    panchayat: 'Old City Municipal Zone',
    address: 'Near Old Clock Tower, Chaura Bazaar, Ludhiana, Punjab 141008',
    lat: 30.9145,
    lng: 75.8562,
    reportedBy: {
      id: 'usr_citizen_05',
      name: 'Manish Gupta',
      avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=100&auto=format&fit=crop&q=80',
      phone: '+91 98150 *****'
    },
    photoUrl: 'https://images.unsplash.com/photo-1547683905-f686c993aae5?w=800&auto=format&fit=crop&q=80',
    department: 'Drainage Department',
    deptCode: 'DRAIN',
    assignedWorker: {
      id: 'w_04',
      name: 'Rakesh Sharma',
      phone: '+91 98765 66778',
      designation: 'Drainage Crew Supervisor'
    },
    reportedAt: '2026-11-02T14:00:00.000Z',
    updatedAt: '2026-11-03T09:30:00.000Z',
    confirmationsCount: 22,
    affectedCitizensEstimated: 6000,
    publicSafetyImpact: 'Disruption of commercial transport and severe traffic gridlock in heritage market.',
    duplicateReportsCount: 2,
    aiRecommendation: 'Clear intake grates and operate diesel de-watering mobile pump.',
    timeline: [
      {
        status: 'SUBMITTED',
        title: 'Complaint Registered',
        remarks: 'Reported by commercial shopkeeper association.',
        timestamp: '2026-11-02T14:00:00.000Z',
        actor: 'Manish Gupta'
      },
      {
        status: 'ASSIGNED',
        title: 'De-watering Team Assigned',
        remarks: 'Assigned to Rakesh Sharma.',
        timestamp: '2026-11-02T15:30:00.000Z',
        actor: 'Er. Rajesh Verma'
      },
      {
        status: 'IN_PROGRESS',
        title: 'Pumping Operations Active',
        remarks: '2 diesel pumps currently clearing stormwater runoff.',
        timestamp: '2026-11-03T09:30:00.000Z',
        actor: 'Rakesh Sharma'
      }
    ]
  },
  {
    id: 'FIX-2026-1038',
    title: 'Major underground drinking water pipeline rupture',
    description: 'Treated drinking water is gushing out under high pressure, wasting thousands of litres and flooding adjoining houses in B-Block.',
    category: 'Water supply',
    status: 'UNDER_REVIEW',
    priority: 'CRITICAL',
    aiScore: 95,
    confidence: 97,
    severity: 'CRITICAL',
    mandal: 'Ludhiana West',
    ward: 'Ward 12 - Model Town Market',
    panchayat: 'Model Town Sub-Division',
    address: 'Street No. 8, B-Block, Model Town, Ludhiana, Punjab 141002',
    lat: 30.8941,
    lng: 75.8398,
    reportedBy: {
      id: 'usr_citizen_01',
      name: 'Aarav Sharma',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
      phone: '+91 98765 *****'
    },
    photoUrl: 'https://images.unsplash.com/photo-1584467735871-8e85353a8413?w=800&auto=format&fit=crop&q=80',
    department: 'Water Supply & Sewage Board (WSSB)',
    deptCode: 'WSSB',
    assignedWorker: null,
    reportedAt: '2026-11-03T16:20:00.000Z',
    updatedAt: '2026-11-03T16:25:00.000Z',
    confirmationsCount: 19,
    affectedCitizensEstimated: 2800,
    publicSafetyImpact: 'Drinking water loss, contamination risk, and foundation damage to residential properties.',
    duplicateReportsCount: 1,
    aiRecommendation: 'Shut down Main Sluice Valve #SV-12 and dispatch pipe welding crew immediately.',
    timeline: [
      {
        status: 'SUBMITTED',
        title: 'Complaint Filed by Citizen',
        remarks: 'Water pipeline rupture video/photo submitted.',
        timestamp: '2026-11-03T16:20:00.000Z',
        actor: 'Aarav Sharma'
      },
      {
        status: 'UNDER_REVIEW',
        title: 'Priority Auto-Assessed by AI',
        remarks: 'Critical severity assigned due to continuous freshwater wastage.',
        timestamp: '2026-11-03T16:25:00.000Z',
        actor: 'Fixora AI Engine'
      }
    ]
  },
  {
    id: 'FIX-2026-1029',
    title: 'Cracked concrete slab on stormwater drain near dispensary',
    description: 'The cover slab of the roadside drain is broken into two pieces, leaving a gaping 3-foot hole where patients and senior citizens walk to the dispensary.',
    category: 'Drainage',
    status: 'RESOLVED',
    priority: 'MEDIUM',
    aiScore: 68,
    confidence: 89,
    severity: 'MEDIUM',
    mandal: 'Ludhiana West',
    ward: 'Ward 12 - Model Town Market',
    panchayat: 'Model Town Sub-Division',
    address: 'Near Civil Dispensary, Block D, Model Town, Ludhiana 141002',
    lat: 30.8912,
    lng: 75.8341,
    reportedBy: {
      id: 'usr_citizen_06',
      name: 'Baljit Singh',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&auto=format&fit=crop&q=80',
      phone: '+91 98144 *****'
    },
    photoUrl: 'https://images.unsplash.com/photo-1541888946425-d0fbb186c5f7?w=800&auto=format&fit=crop&q=80',
    department: 'Public Works Department (PWD)',
    deptCode: 'PWD',
    assignedWorker: {
      id: 'w_01',
      name: 'Surjit Kumar',
      phone: '+91 98765 11220',
      designation: 'Mason & Road Gang'
    },
    reportedAt: '2026-10-25T11:15:00.000Z',
    updatedAt: '2026-10-27T15:20:00.000Z',
    confirmationsCount: 9,
    affectedCitizensEstimated: 650,
    publicSafetyImpact: 'Pedestrian trip hazard and open drain danger for elderly dispensary visitors.',
    duplicateReportsCount: 0,
    aiRecommendation: 'Replace with precast reinforced RCC cover slab #CS-300.',
    timeline: [
      {
        status: 'SUBMITTED',
        title: 'Report Logged',
        remarks: 'Reported by local dispensary staff.',
        timestamp: '2026-10-25T11:15:00.000Z',
        actor: 'Baljit Singh'
      },
      {
        status: 'ASSIGNED',
        title: 'Assigned to Masonry Crew',
        remarks: 'Work order given to Surjit Kumar.',
        timestamp: '2026-10-26T09:00:00.000Z',
        actor: 'Er. Rajesh Verma'
      },
      {
        status: 'RESOLVED',
        title: 'Slab Replaced & Sealed',
        remarks: 'New heavy-duty RCC slab installed and mortar sealed.',
        timestamp: '2026-10-27T15:20:00.000Z',
        actor: 'Surjit Kumar'
      }
    ],
    resolutionProof: {
      photoUrl: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800&auto=format&fit=crop&q=80',
      completedAt: '2026-10-27T15:10:00.000Z',
      remarks: 'Installed 100mm RCC pre-cast slab. Tested for 500kg load capacity.',
      officerName: 'Er. Rajesh Verma'
    }
  },
  {
    id: 'FIX-2026-1018',
    title: 'Damaged speed breaker causing vehicle undercarriage damage',
    description: 'The asphalt speed bump has worn down unevenly with sharp exposed aggregate rocks damaging compact cars and auto rickshaws.',
    category: 'Potholes',
    status: 'SUBMITTED',
    priority: 'LOW',
    aiScore: 48,
    confidence: 85,
    severity: 'LOW',
    mandal: 'Ludhiana West',
    ward: 'Ward 12 - Model Town Market',
    panchayat: 'Model Town Sub-Division',
    address: 'Near Guru Nanak Public School gate, Model Town, Ludhiana 141002',
    lat: 30.8935,
    lng: 75.8375,
    reportedBy: {
      id: 'usr_citizen_07',
      name: 'Pooja Tandon',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
      phone: '+91 98761 *****'
    },
    photoUrl: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?w=800&auto=format&fit=crop&q=80',
    department: 'Public Works Department (PWD)',
    deptCode: 'PWD',
    assignedWorker: null,
    reportedAt: '2026-11-03T18:00:00.000Z',
    updatedAt: '2026-11-03T18:00:00.000Z',
    confirmationsCount: 5,
    affectedCitizensEstimated: 400,
    publicSafetyImpact: 'Minor vehicle discomfort; no immediate life safety hazard.',
    duplicateReportsCount: 0,
    aiRecommendation: 'Include in upcoming zonal surface repaving schedule.',
    timeline: [
      {
        status: 'SUBMITTED',
        title: 'Complaint Submitted',
        remarks: 'Reported by school commuter.',
        timestamp: '2026-11-03T18:00:00.000Z',
        actor: 'Pooja Tandon'
      }
    ]
  }
];

export function getStoredDepartmentIssues() {
  const data = localStorage.getItem('fixora_dept_issues');
  if (data) {
    try {
      return JSON.parse(data);
    } catch {
      localStorage.setItem('fixora_dept_issues', JSON.stringify(INITIAL_DEPARTMENT_ISSUES));
      return INITIAL_DEPARTMENT_ISSUES;
    }
  }
  localStorage.setItem('fixora_dept_issues', JSON.stringify(INITIAL_DEPARTMENT_ISSUES));
  return INITIAL_DEPARTMENT_ISSUES;
}

export function saveStoredDepartmentIssues(issues) {
  localStorage.setItem('fixora_dept_issues', JSON.stringify(issues));
}
