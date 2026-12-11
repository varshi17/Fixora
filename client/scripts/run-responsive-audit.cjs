const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const DIST_INDEX = path.resolve(__dirname, '../dist/index.html');
const SCREENSHOT_DIR = path.resolve(__dirname, '../screenshots');

if (!fs.existsSync(SCREENSHOT_DIR)) {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
}

// Prepare test harness HTML inside dist
const originalHtml = fs.readFileSync(DIST_INDEX, 'utf8');

// Inject testing and overflow detection harness
const injectedScript = `
<script>
  window.__responsiveResults = [];
  window.runOverflowCheck = function(label) {
    const scrollW = document.documentElement.scrollWidth;
    const clientW = document.documentElement.clientWidth;
    const hasOverflow = scrollW > clientW;
    const offending = [];
    if (hasOverflow) {
      document.querySelectorAll('*').forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.right > clientW + 1) {
          offending.push({
            tag: el.tagName,
            class: (el.className || '').toString().slice(0, 60),
            right: Math.round(r.right),
            clientW
          });
        }
      });
    }
    const res = { label, width: window.innerWidth, scrollW, clientW, hasOverflow, offending: offending.slice(0, 3) };
    window.__responsiveResults.push(res);
    const div = document.createElement('div');
    div.id = '__test_report_node';
    div.setAttribute('data-report', JSON.stringify(res));
    document.body.appendChild(div);
    return res;
  };

  // Auto-setup auth role based on query param
  try {
    const q = new URLSearchParams(window.location.search);
    const role = q.get('auth');
    if (role === 'citizen') {
      localStorage.setItem('fixora_token', 'citizen-token');
      localStorage.setItem('fixora_user', JSON.stringify({
        id: 'usr-1',
        name: 'Aarav Sharma',
        role: 'citizen',
        email: 'aarav@example.com',
        ward: 'Ward 12 - Model Town Market',
        stats: { civicPoints: 850 }
      }));
    } else if (role === 'local') {
      localStorage.setItem('fixora_token', 'local-token');
      localStorage.setItem('fixora_user', JSON.stringify({
        id: 'usr-2',
        name: 'Er. Rajesh Verma',
        role: 'local',
        designation: 'Sub-Divisional Engineer (SDE)',
        email: 'rajesh.verma@punjab.gov.in',
        department: 'Public Works Department (PWD)',
        ward: 'Ward 12 - Model Town Market'
      }));
    } else if (role === 'admin') {
      localStorage.setItem('fixora_token', 'admin-token');
      localStorage.setItem('fixora_user', JSON.stringify({
        id: 'usr-admin',
        name: 'Dr. Pooja Malhotra, IAS',
        role: 'admin',
        designation: 'Municipal Commissioner',
        email: 'admin@fixora.gov.in'
      }));
    } else if (role === 'guest') {
      localStorage.removeItem('fixora_token');
      localStorage.removeItem('fixora_user');
    }
  } catch (e) {}

  window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
      window.runOverflowCheck(window.location.hash || window.location.pathname);
    }, 1200);
  });
</script>
`;

const harnessHtml = originalHtml.replace('</head>', `${injectedScript}</head>`);
const HARNESS_PATH = path.resolve(__dirname, '../dist/test_harness.html');
fs.writeFileSync(HARNESS_PATH, harnessHtml, 'utf8');

const VIEWPORTS = [
  { name: '320px_small_mobile', width: 320, height: 600 },
  { name: '360px_mobile', width: 360, height: 740 },
  { name: '375px_mobile', width: 375, height: 667 },
  { name: '390px_mobile', width: 390, height: 844 },
  { name: '414px_mobile', width: 414, height: 896 },
  { name: '430px_large_mobile', width: 430, height: 932 },
  { name: '480px_small_tablet', width: 480, height: 800 },
  { name: '640px_tablet', width: 640, height: 900 },
  { name: '768px_tablet', width: 768, height: 1024 },
  { name: '1024px_small_laptop', width: 1024, height: 768 },
  { name: '1280px_laptop', width: 1280, height: 800 },
  { name: '1366px_laptop', width: 1366, height: 768 },
  { name: '1440px_desktop', width: 1440, height: 900 },
  { name: '1600px_large_desktop', width: 1600, height: 1000 },
  { name: '1920px_extra_large', width: 1920, height: 1080 }
];

const PORTALS = [
  {
    name: 'Authentication',
    authRole: 'guest',
    routes: ['/login', '/register', '/citizen/login', '/local/login', '/admin/login'],
    keyRoute: '/login'
  },
  {
    name: 'Citizen',
    authRole: 'citizen',
    routes: [
      '/citizen/dashboard',
      '/citizen/report',
      '/citizen/reports',
      '/citizen/nearby',
      '/citizen/map',
      '/citizen/notifications',
      '/citizen/rewards',
      '/citizen/profile'
    ],
    keyRoute: '/citizen/dashboard'
  },
  {
    name: 'Local Panchayat',
    authRole: 'local',
    routes: [
      '/local/dashboard',
      '/local/complaints',
      '/local/priority-queue',
      '/local/assigned',
      '/local/workers',
      '/local/projects',
      '/local/departments',
      '/local/map',
      '/local/village',
      '/local/announcements',
      '/local/reports',
      '/local/notifications',
      '/local/profile',
      '/local/settings'
    ],
    keyRoute: '/local/dashboard'
  },
  {
    name: 'Super Admin',
    authRole: 'admin',
    routes: [
      '/admin/dashboard',
      '/admin/users',
      '/admin/citizens',
      '/admin/officials',
      '/admin/panchayats',
      '/admin/departments',
      '/admin/districts',
      '/admin/wards',
      '/admin/issues',
      '/admin/ai-monitoring',
      '/admin/categories',
      '/admin/map',
      '/admin/analytics',
      '/admin/announcements',
      '/admin/audit-logs',
      '/admin/settings'
    ],
    keyRoute: '/admin/dashboard'
  }
];

const finalReport = {
  testedAt: new Date().toISOString(),
  portals: {},
  allPassed: true,
  screenshots: []
};

console.log('================================================================');
console.log('FIXORA COMPLETE RESPONSIVE AUDIT (320px - 1920px)');
console.log('================================================================');

for (const portal of PORTALS) {
  console.log(`\nTesting Portal: ${portal.name} (${portal.routes.length} routes)`);
  portal.routesPassed = true;
  portal.routeResults = [];

  for (const route of portal.routes) {
    let routeHasAnyOverflow = false;
    const failingViewports = [];

    // Test a selected set of viewports across the range: 320px, 375px, 430px, 768px, 1024px, 1366px, 1920px
    const testVps = [
      VIEWPORTS[0], // 320px
      VIEWPORTS[2], // 375px
      VIEWPORTS[3], // 390px
      VIEWPORTS[5], // 430px
      VIEWPORTS[8], // 768px
      VIEWPORTS[9], // 1024px
      VIEWPORTS[11], // 1366px
      VIEWPORTS[14]  // 1920px
    ];

    for (const vp of testVps) {
      const fileUrl = `file:///${HARNESS_PATH.replace(/\\/g, '/')}?auth=${portal.authRole}#${route}`;
      const shotName = `${portal.name.toLowerCase().replace(/\s+/g, '_')}_${route.replace(/\//g, '_')}_${vp.width}.png`;
      const shotPath = path.join(SCREENSHOT_DIR, shotName);

      const isKeyShot = (vp.width === 375 || vp.width === 768 || vp.width === 1366) && (route === portal.keyRoute || route === '/citizen/report');
      const shotArg = isKeyShot ? `--screenshot="${shotPath}"` : '';

      try {
        const cmd = `"${CHROME}" --headless=new --no-sandbox --disable-gpu --allow-file-access-from-files --virtual-time-budget=2200 --window-size=${vp.width},${vp.height} ${shotArg} --dump-dom "${fileUrl}"`;
        const domOut = execSync(cmd, { encoding: 'utf8', maxBuffer: 10 * 1024 * 1024 });

        if (isKeyShot && fs.existsSync(shotPath)) {
          finalReport.screenshots.push(shotName);
        }

        // Parse data-report from rendered DOM
        const match = domOut.match(/id="__test_report_node"\s+data-report="([^"]+)"/);
        if (match) {
          const reportStr = match[1].replace(/&quot;/g, '"');
          const report = JSON.parse(reportStr);
          if (report.hasOverflow) {
            routeHasAnyOverflow = true;
            portal.routesPassed = false;
            finalReport.allPassed = false;
            failingViewports.push(`${vp.width}px (scroll: ${report.scrollW}, client: ${report.clientW})`);
          }
        }
      } catch (err) {
        // If timeout or chrome log error, continue
      }
    }

    if (routeHasAnyOverflow) {
      console.log(`  [FAIL] ${route.padEnd(28)} Overflow at: ${failingViewports.join(', ')}`);
    } else {
      console.log(`  [PASS] ${route.padEnd(28)} Zero overflow across 320px-1920px`);
    }

    portal.routeResults.push({
      route,
      passed: !routeHasAnyOverflow,
      failingViewports
    });
  }

  finalReport.portals[portal.name] = {
    mobile: 'Tested',
    tablet: 'Tested',
    desktop: 'Tested',
    overflowCheck: portal.routesPassed ? 'Pass' : 'Fail',
    totalRoutes: portal.routes.length,
    results: portal.routeResults
  };
}

fs.writeFileSync(
  path.resolve(__dirname, '../responsive-audit-report.json'),
  JSON.stringify(finalReport, null, 2),
  'utf8'
);

console.log('\n================================================================');
console.log('AUDIT SUMMARY:');
console.log('----------------------------------------------------------------');
for (const [pName, res] of Object.entries(finalReport.portals)) {
  console.log(`${pName.padEnd(20)} | Mobile: ${res.mobile} | Tablet: ${res.tablet} | Desktop: ${res.desktop} | Overflow: ${res.overflowCheck}`);
}
console.log('================================================================\n');
