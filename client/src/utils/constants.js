export const ISSUE_CATEGORIES = [
  {
    id: 'Road/Pothole',
    label: 'Road / Pothole',
    description: 'Potholes, broken roads, damaged pavements and street cracks',
    icon: 'AlertTriangle',
    department: 'Public Works Department (PWD)',
    deptCode: 'PWD',
    color: 'amber',
    suggestKeywords: ['pothole', 'road', 'asphalt', 'crater', 'bump', 'street damage', 'tarmac'],
    subcategories: [
      'Pothole on Main Road',
      'Broken / Damaged Pavement',
      'Missing or Broken Speed Breaker',
      'Road Cave-in / Sinking',
      'Damaged Road Divider'
    ]
  },
  {
    id: 'Garbage',
    label: 'Garbage Collection',
    description: 'Uncollected waste, overflowing community bins, and illegal dumping',
    icon: 'Trash2',
    department: 'Sanitation Department',
    deptCode: 'SWM',
    color: 'emerald',
    suggestKeywords: ['garbage', 'trash', 'waste', 'dump', 'plastic', 'debris', 'filth', 'litter'],
    subcategories: [
      'Uncollected Household Garbage',
      'Overflowing Community Dumpster',
      'Illegal Debris / Waste Dumping',
      'Plastic & Bio-Waste Accumulation',
      'Carcass / Dead Animal Removal'
    ]
  },
  {
    id: 'Streetlight',
    label: 'Streetlight',
    description: 'Non-functioning street lamps, flickering lights, and pole damage',
    icon: 'Lightbulb',
    department: 'Electricity Board',
    deptCode: 'ELEC',
    color: 'yellow',
    suggestKeywords: ['light', 'streetlight', 'dark', 'lamp', 'bulb', 'wire', 'pole', 'spark'],
    subcategories: [
      'Non-Functioning Streetlight',
      'Flickering / Damaged Lamp',
      'Exposed Electrical Wire / Shock Hazard',
      'Broken / Tilted Electric Pole',
      'Underground Cable Fault'
    ]
  },
  {
    id: 'Drainage',
    label: 'Drainage',
    description: 'Blocked drains, overflowing sewage manholes, and foul odor',
    icon: 'Waves',
    department: 'Drainage Department',
    deptCode: 'DRAIN',
    color: 'blue',
    suggestKeywords: ['drain', 'drainage', 'gutter', 'sewer', 'choked', 'stagnant', 'smell'],
    subcategories: [
      'Choked Open Drain',
      'Overflowing Sewage Manhole',
      'Missing or Broken Manhole Cover',
      'Foul Odor & Sewer Backflow',
      'Underground Drain Collapse'
    ]
  },
  {
    id: 'Water Supply',
    label: 'Water Supply',
    description: 'Drinking water pipeline bursts, low pressure, and contamination',
    icon: 'Droplets',
    department: 'Water Supply Department',
    deptCode: 'WSSB',
    color: 'indigo',
    suggestKeywords: ['water', 'pipeline', 'tank', 'leak', 'drinking water', 'tap broken'],
    subcategories: [
      'Main Pipeline Burst / Leakage',
      'Contaminated / Muddy Drinking Water',
      'Low Pressure Water Supply',
      'Public Tap / Handpump Broken',
      'Irregular Supply Timings'
    ]
  },
  {
    id: 'Waterlogging',
    label: 'Waterlogging',
    description: 'Stagnant rain water on roads, flooded underpasses, and puddles',
    icon: 'CloudRain',
    department: 'Drainage Department',
    deptCode: 'DRAIN',
    color: 'cyan',
    suggestKeywords: ['waterlogging', 'flooding', 'underpass', 'rainwater', 'puddle'],
    subcategories: [
      'Monsoon Road Waterlogging',
      'Flooded Underpass / Subway',
      'Water Entering Residential Houses',
      'Stormwater Drain Blockage'
    ]
  },
  {
    id: 'Sanitation',
    label: 'Sanitation',
    description: 'Public toilets, open defecation spots, and public health hazards',
    icon: 'Sparkles',
    department: 'Sanitation Department',
    deptCode: 'SWM',
    color: 'teal',
    suggestKeywords: ['sanitation', 'toilet', 'urinal', 'defecation', 'hygiene', 'odor'],
    subcategories: [
      'Public Toilet Unclean / Locked',
      'Open Defecation / Urination Spot',
      'Mosquito Breeding Stagnant Pool',
      'Public Space Foul Odor / Chemical Spill'
    ]
  },
  {
    id: 'Public Infrastructure',
    label: 'Public Infrastructure',
    description: 'Damaged footpaths, safety railings, public boards, and bus shelters',
    icon: 'Building2',
    department: 'Municipal Engineering Department',
    deptCode: 'MED',
    color: 'purple',
    suggestKeywords: ['park', 'bench', 'sidewalk', 'boundary', 'signboard', 'railing', 'footpath'],
    subcategories: [
      'Damaged Footpath / Paver Blocks',
      'Broken Safety Guard Railing',
      'Missing / Fallen Civic Signboard',
      'Damaged Bus Stop Shelter',
      'Public Boundary Wall Collapse'
    ]
  },
  {
    id: 'Public Parks',
    label: 'Public Parks and Spaces',
    description: 'Damaged play swings, broken benches, wild weeds, and park lights',
    icon: 'Trees',
    department: 'Horticulture & Parks Department',
    deptCode: 'HORT',
    color: 'emerald',
    suggestKeywords: ['park', 'garden', 'swings', 'grass', 'trees', 'playground', 'bench'],
    subcategories: [
      'Damaged Children Play Swings',
      'Broken Park Benches / Gazebo',
      'Overgrown Wild Grass & Thorny Weeds',
      'Open Electric Box in Park',
      'Fallen Tree / Branch on Walkway'
    ]
  },
  {
    id: 'Other',
    label: 'Other',
    description: 'Other municipal grievances not listed above (requires custom detail)',
    icon: 'HelpCircle',
    department: 'Municipal Administration',
    deptCode: 'ADMIN',
    color: 'slate',
    suggestKeywords: ['other', 'general', 'noise', 'stray animals', 'encroachment'],
    subcategories: [
      'Noise Pollution / Nuisance',
      'Encroachment on Public Land',
      'Stray Cattle / Animal Menace',
      'Other Custom Civic Issue'
    ]
  }
];

export const ISSUE_STATUSES = {
  PENDING: {
    key: 'PENDING',
    label: 'Pending Review',
    color: 'bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800',
    dotColor: 'bg-amber-500',
    icon: 'Clock'
  },
  SUBMITTED: {
    key: 'SUBMITTED',
    label: 'Submitted',
    color: 'bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800',
    dotColor: 'bg-amber-500',
    icon: 'Clock'
  },
  UNDER_REVIEW: {
    key: 'UNDER_REVIEW',
    label: 'Under Review',
    color: 'bg-sky-100 text-sky-900 border-sky-300 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800',
    dotColor: 'bg-sky-500',
    icon: 'Eye'
  },
  ASSIGNED: {
    key: 'ASSIGNED',
    label: 'Assigned to Official',
    color: 'bg-indigo-100 text-indigo-900 border-indigo-300 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800',
    dotColor: 'bg-indigo-500',
    icon: 'UserCheck'
  },
  IN_PROGRESS: {
    key: 'IN_PROGRESS',
    label: 'Work in Progress',
    color: 'bg-blue-100 text-blue-900 border-blue-300 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800',
    dotColor: 'bg-blue-600',
    icon: 'Wrench'
  },
  RESOLVED: {
    key: 'RESOLVED',
    label: 'Resolved & Verified',
    color: 'bg-emerald-100 text-emerald-900 border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800',
    dotColor: 'bg-emerald-600',
    icon: 'CheckCircle2'
  },
  REJECTED: {
    key: 'REJECTED',
    label: 'Declined / Duplicate',
    color: 'bg-rose-100 text-rose-900 border-rose-300 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800',
    dotColor: 'bg-rose-600',
    icon: 'XCircle'
  }
};

export const PRIORITY_TIERS = {
  CRITICAL: {
    key: 'CRITICAL',
    label: 'Critical / P0',
    sla: '4 Hours',
    badgeClass: 'bg-red-600 text-white font-bold',
    borderClass: 'border-l-4 border-l-red-600'
  },
  HIGH: {
    key: 'HIGH',
    label: 'High / P1',
    sla: '24 Hours',
    badgeClass: 'bg-orange-600 text-white font-bold',
    borderClass: 'border-l-4 border-l-orange-600'
  },
  MEDIUM: {
    key: 'MEDIUM',
    label: 'Medium / P2',
    sla: '48 Hours',
    badgeClass: 'bg-amber-500 text-slate-950 font-bold',
    borderClass: 'border-l-4 border-l-amber-500'
  },
  LOW: {
    key: 'LOW',
    label: 'Low / P3',
    sla: '72 Hours',
    badgeClass: 'bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-200 font-semibold',
    borderClass: 'border-l-4 border-l-slate-400'
  }
};

export const SPEECH_LANGUAGES = [
  { code: 'en-IN', label: 'English (India)' },
  { code: 'hi-IN', label: 'हिंदी (Hindi)' },
  { code: 'te-IN', label: 'తెలుగు (Telugu)' },
  { code: 'pa-IN', label: 'ਪੰਜਾਬੀ (Punjabi)' },
  { code: 'ta-IN', label: 'தமிழ் (Tamil)' },
  { code: 'mr-IN', label: 'मराठी (Marathi)' },
  { code: 'bn-IN', label: 'বাংলা (Bengali)' },
  { code: 'kn-IN', label: 'ಕನ್ನಡ (Kannada)' }
];

export const LUDHIANA_WARDS = [
  'Ward 12 - Model Town Market',
  'Ward 7 - Sarabha Nagar',
  'Ward 15 - Dugri Phase 1 & 2',
  'Ward 4 - Civil Lines',
  'Ward 21 - Focal Point Extension',
  'Ward 1 - Chaura Bazaar',
  'Ward 18 - Aggar Nagar West',
  'Ward 24 - BRS Nagar Block C'
];

export const CITY_WARDS = LUDHIANA_WARDS;

export function findCategory(catKey) {
  if (!catKey) return ISSUE_CATEGORIES[0];
  const direct = ISSUE_CATEGORIES.find((c) => c.id === catKey);
  if (direct) return direct;
  const normalized = String(catKey).toLowerCase().replace(/[^a-z]/g, '');
  const match = ISSUE_CATEGORIES.find((c) => {
    const cNorm = c.id.toLowerCase().replace(/[^a-z]/g, '');
    const lNorm = c.label.toLowerCase().replace(/[^a-z]/g, '');
    return cNorm.includes(normalized) || normalized.includes(cNorm) || lNorm.includes(normalized) || (c.suggestKeywords && c.suggestKeywords.some((k) => normalized.includes(k)));
  });
  return match || ISSUE_CATEGORIES[0];
}
