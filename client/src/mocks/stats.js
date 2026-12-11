export const MOCK_STATS_SUMMARY = {
  totalIssuesReported: 4892,
  totalResolved: 4120,
  resolutionRate: '84.2%',
  avgResolutionHours: 24.5,
  activeWardsCovered: 24,
  citizensParticipating: 18450,
  carbonReductionTons: 14.8,
  slaComplianceRate: '91.6%'
};

export const MOCK_REPORTS_TREND = [
  { month: 'Jun', reported: 320, resolved: 290 },
  { month: 'Jul', reported: 450, resolved: 390 },
  { month: 'Aug', reported: 580, resolved: 510 },
  { month: 'Sep', reported: 520, resolved: 490 },
  { month: 'Oct', reported: 680, resolved: 620 },
  { month: 'Nov', reported: 410, resolved: 380 }
];

export const MOCK_CATEGORY_DISTRIBUTION = [
  { name: 'Road/Pothole', value: 1650, color: '#f59e0b' },
  { name: 'Garbage', value: 1420, color: '#10b981' },
  { name: 'Streetlight', value: 810, color: '#eab308' },
  { name: 'Drainage', value: 640, color: '#3b82f6' },
  { name: 'Waterlogging', value: 420, color: '#06b6d4' },
  { name: 'Water Supply', value: 310, color: '#6366f1' },
  { name: 'Other', value: 132, color: '#a855f7' }
];

export const MOCK_DEPARTMENT_PERFORMANCE = [
  {
    department: 'Sanitation Dept (SWM)',
    code: 'SWM',
    totalAssigned: 1420,
    resolved: 1290,
    avgHours: 14.2,
    slaCompliance: 94,
    rating: 4.6
  },
  {
    department: 'Electricity Board',
    code: 'ELEC',
    totalAssigned: 810,
    resolved: 740,
    avgHours: 19.5,
    slaCompliance: 92,
    rating: 4.4
  },
  {
    department: 'Public Works (PWD)',
    code: 'PWD',
    totalAssigned: 1650,
    resolved: 1310,
    avgHours: 36.8,
    slaCompliance: 86,
    rating: 4.1
  },
  {
    department: 'Water Supply (WSSB)',
    code: 'WSSB',
    totalAssigned: 640,
    resolved: 520,
    avgHours: 32.0,
    slaCompliance: 88,
    rating: 4.2
  },
  {
    department: 'Drainage Dept',
    code: 'DRAIN',
    totalAssigned: 480,
    resolved: 420,
    avgHours: 22.4,
    slaCompliance: 90,
    rating: 4.3
  }
];

export const MOCK_WARD_HOTSPOTS = [
  { ward: 'Ward 12 - Model Town Market', totalIssues: 420, pending: 32, resolved: 388, criticalHotspot: 'High' },
  { ward: 'Ward 1 - Chaura Bazaar', totalIssues: 510, pending: 48, resolved: 462, criticalHotspot: 'Critical' },
  { ward: 'Ward 7 - Sarabha Nagar', totalIssues: 380, pending: 18, resolved: 362, criticalHotspot: 'Medium' },
  { ward: 'Ward 4 - Civil Lines', totalIssues: 290, pending: 12, resolved: 278, criticalHotspot: 'Low' },
  { ward: 'Ward 15 - Dugri Phase 1 & 2', totalIssues: 460, pending: 52, resolved: 408, criticalHotspot: 'High' },
  { ward: 'Ward 21 - Focal Point Extension', totalIssues: 340, pending: 26, resolved: 314, criticalHotspot: 'Medium' }
];

export const MOCK_AUDIT_LOGS = [
  { id: 'aud_1', action: 'OFFICIAL_STATUS_UPDATE', actor: 'Er. Rajesh Verma (PWD)', target: 'Ticket #FIX-2026-1082', details: 'Status updated from ASSIGNED to IN_PROGRESS. Dispatched worker Surjit Kumar.', timestamp: '2026-11-03T11:00:00.000Z', ipAddress: '10.24.18.92' },
  { id: 'aud_2', action: 'RESOLUTION_PROOF_UPLOAD', actor: 'Dr. Anita Desai (SWM)', target: 'Ticket #FIX-2026-1075', details: 'Resolution proof photo uploaded. Ticket marked RESOLVED.', timestamp: '2026-11-01T16:30:00.000Z', ipAddress: '10.24.12.14' },
  { id: 'aud_3', action: 'CITIZEN_COMPLAINT_SUBMIT', actor: 'Aarav Sharma (Citizen)', target: 'Ticket #FIX-2026-1082', details: 'Filed Pothole complaint with verified GPS coordinates & photo.', timestamp: '2026-11-02T09:30:00.000Z', ipAddress: '122.161.44.18' },
  { id: 'aud_4', action: 'OFFICIAL_ACCOUNT_ACTIVATED', actor: 'Dr. Pooja Malhotra, IAS (Admin)', target: 'Officer Er. V. K. Gupta', details: 'Granted Electricity Board zonal dispatch privileges.', timestamp: '2026-10-25T14:10:00.000Z', ipAddress: '10.24.1.1' },
  { id: 'aud_5', action: 'ANNOUNCEMENT_PUBLISHED', actor: 'Er. Rajesh Verma (PWD)', target: 'Announcement #ann_1', details: 'Published Pre-monsoon drain cleaning notice for Ward 12 & 15.', timestamp: '2026-11-02T10:00:00.000Z', ipAddress: '10.24.18.92' }
];
