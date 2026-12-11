import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Navbar } from '../../components/layout/Navbar';
import { Footer } from '../../components/layout/Footer';
import { IssueCard } from '../../components/issues/IssueCard';
import { IssueDetailDrawer } from '../../components/issues/IssueDetailDrawer';
import { publicApi } from '../../api/publicApi';
import {
  Camera, BrainCircuit, Send, CheckCircle2, Mic, WifiOff,
  CopyCheck, ArrowRight, Shield, Sparkles, MapPin, Building2,
  Users, Megaphone, BarChart3, CheckCircle, Activity, Compass,
  Check, ChevronDown, ChevronRight, Star, Zap, Globe,
  TrendingUp, AlertCircle, Clock, Award, Eye, Lock
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, Legend
} from 'recharts';

/* ─── Colour tokens ─────────────────────────────────────── */
const C = {
  primary: '#2563EB',
  accent:  '#38BDF8',
  success: '#16A34A',
  warning: '#F59E0B',
  error:   '#DC2626',
  heading: '#0F172A',
  body:    '#475569',
  muted:   '#64748B',
  bg:      '#F8FAFC',
};

/* ─── Trend data for Recharts ────────────────────────────── */
const TREND_DATA = [
  { month: 'Jun', reported: 320, resolved: 290 },
  { month: 'Jul', reported: 410, resolved: 370 },
  { month: 'Aug', reported: 388, resolved: 350 },
  { month: 'Sep', reported: 476, resolved: 440 },
  { month: 'Oct', reported: 512, resolved: 480 },
  { month: 'Nov', reported: 558, resolved: 530 },
];

const CATEGORY_DATA = [
  { name: 'Road / Pothole', value: 38, color: C.error },
  { name: 'Waste & Garbage', value: 26, color: C.warning },
  { name: 'Waterlogging', value: 18, color: C.accent },
  { name: 'Streetlight', value: 11, color: C.primary },
  { name: 'Others', value: 7, color: C.muted },
];

/* ─── Static content ─────────────────────────────────────── */
const STEPS = [
  {
    num: '01', title: 'Snap & Geotag', badge: 'Capture',
    desc: 'Point your camera at any civic hazard. Tamper-proof EXIF GPS metadata and timestamp are attached instantly.',
    icon: Camera, bg: 'bg-primary-600',
  },
  {
    num: '02', title: 'AI Triage', badge: 'AI Engine',
    desc: 'Computer Vision verifies severity, measures pothole depth and flags spatial duplicates within a 25 m radius.',
    icon: BrainCircuit, bg: 'bg-amber-500',
  },
  {
    num: '03', title: 'Auto-Dispatch', badge: 'Routing',
    desc: 'Smart algorithms route work orders directly to the right Grama Panchayat ward crew or municipal body.',
    icon: Send, bg: 'bg-sky-500',
  },
  {
    num: '04', title: 'Verified Close', badge: 'Resolution',
    desc: 'Field teams upload geo-tagged before/after photos. Citizen confirms the fix before the ticket closes.',
    icon: CheckCircle2, bg: 'bg-green-600',
  },
];

const FEATURES = [
  { title: 'Multilingual Voice',    desc: 'Report in Hindi, Punjabi, Telugu, Tamil, Marathi or English via browser Web Speech API.',    icon: Mic,       tag: 'Accessibility' },
  { title: 'Offline-First PWA',     desc: 'Reports are queued in IndexedDB in zero-connectivity zones and auto-synced on reconnection.', icon: WifiOff,   tag: 'Offline' },
  { title: 'Spatial Deduplication', desc: 'ML clusters citizen reports of the same hazard within 25 m — no redundant crew dispatches.',   icon: CopyCheck, tag: 'AI CV' },
  { title: '3-Portal Isolation',    desc: 'Separate secured portals for Citizens, Panchayat Officers and Super Admins.',                  icon: Shield,    tag: 'Security' },
  { title: 'Civic Rewards',         desc: "Citizens earn points and 'Neighbourhood Hero' badges for verified resolved reports.",           icon: Sparkles,  tag: 'Gamification' },
  { title: 'Open Transparency',     desc: 'Live citywide resolution metrics publicly accessible — no login required.',                    icon: BarChart3, tag: 'Open Gov' },
];

const PORTALS = [
  {
    num: '01', label: 'Citizen Portal', to: '/login?role=citizen',
    icon: Users, color: 'text-blue-600', border: 'border-blue-200 dark:border-blue-900/40',
    iconBg: 'bg-blue-50 dark:bg-blue-950/60',
    btn: 'bg-blue-600 hover:bg-blue-700 text-white', btnShadow: 'shadow-[0_4px_14px_-2px_rgba(37,99,235,0.4)]',
    desc: 'Submit civic issues with photos, GPS and voice descriptions. Privacy-first: users only see their own reports.',
    features: ['Photo + GPS capture', 'Voice in 6 languages', 'Civic rewards & badges'],
  },
  {
    num: '02', label: 'Panchayat Portal', to: '/login?role=local',
    icon: Building2, color: 'text-sky-600', border: 'border-sky-200 dark:border-sky-900/40',
    iconBg: 'bg-sky-50 dark:bg-sky-950/60',
    btn: 'bg-sky-600 hover:bg-sky-700 text-white', btnShadow: 'shadow-[0_4px_14px_-2px_rgba(14,165,233,0.4)]',
    desc: 'For Sarpanches, Secretaries & Ward Officers — manage complaints, dispatch repair crews and upload proof.',
    features: ['Ward complaint queue', 'Crew dispatch & tracking', 'Resolution proof upload'],
  },
  {
    num: '03', label: 'Super Admin', to: '/login?role=admin',
    icon: Shield, color: 'text-violet-600', border: 'border-violet-200 dark:border-violet-900/40',
    iconBg: 'bg-violet-50 dark:bg-violet-950/60',
    btn: 'bg-violet-600 hover:bg-violet-700 text-white', btnShadow: 'shadow-[0_4px_14px_-2px_rgba(124,58,237,0.4)]',
    desc: 'For Municipal Commissioners & District Collectors — citywide oversight, AI monitoring, SLAs and audit logs.',
    features: ['Citywide analytics', 'AI audit monitoring', 'Multi-dept SLA control'],
  },
];

const FAQS = [
  { q: 'How does Fixora eliminate fake or duplicate complaints?',
    a: 'Fixora extracts hardware EXIF metadata to ensure photos are captured live with verifiable GPS. Our spatial clustering flags complaints within 25 m of an active ticket, grouping upvotes instead of dispatching redundant teams.' },
  { q: 'Can citizens file complaints without internet?',
    a: 'Yes. As an installable PWA, Fixora stores complaints (photos, audio, GPS) locally in IndexedDB. They sync automatically when connectivity is restored.' },
  { q: 'How are complaints routed to the correct department?',
    a: 'The CV triage engine classifies the image category and maps GPS coordinates against GIS boundary polygons, instantly routing to the right Grama Panchayat or department.' },
  { q: 'How is citizen privacy protected?',
    a: 'Citizen identities, phone numbers and house numbers are never exposed publicly. The public map shows only sanitised Ward and Category tags.' },
  { q: 'How does it transition to a production backend?',
    a: 'The frontend uses an interchangeable API layer (VITE_USE_MOCK=false) connecting to Spring Boot REST endpoints with JWT auth and MySQL — no UI changes required.' },
];

/* ─── Small reusable components ─────────────────────────── */

function SectionLabel({ children }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-primary-600 dark:text-primary-400 uppercase tracking-wider mb-2">
      {children}
    </span>
  );
}

function SectionHeading({ children, className = '' }) {
  return (
    <h2 className={`font-heading text-[28px] sm:text-[32px] font-700 text-heading dark:text-white leading-tight ${className}`}>
      {children}
    </h2>
  );
}

function SectionSub({ children }) {
  return (
    <p className="text-[16px] text-muted dark:text-slate-400 leading-relaxed max-w-2xl">
      {children}
    </p>
  );
}

function StatCard({ label, value, sub, color = 'text-primary-600', bg = 'bg-primary-50 dark:bg-primary-950/30', border = 'border-primary-100 dark:border-primary-900/40' }) {
  return (
    <div className={`p-5 rounded-2xl bg-white dark:bg-[#111827] border ${border} shadow-card flex flex-col gap-1 hover:shadow-card-hover transition-shadow duration-200`}>
      <p className="text-[12px] font-semibold text-muted dark:text-slate-500 uppercase tracking-wider">{label}</p>
      <p className={`font-heading text-[28px] sm:text-[32px] font-700 ${color} leading-none`}>{value}</p>
      {sub && <p className="text-[13px] text-muted dark:text-slate-500 mt-0.5">{sub}</p>}
    </div>
  );
}

function FeatureTag({ children }) {
  return (
    <span className="text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-300 dark:border-slate-600">
      {children}
    </span>
  );
}

/* ─── Custom recharts tooltip ────────────────────────────── */
function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] rounded-xl shadow-card p-3 text-[13px]">
      <p className="font-semibold text-heading dark:text-white mb-1">{label}</p>
      {payload.map((p) => (
        <p key={p.name} className="text-muted dark:text-slate-400">
          <span style={{ color: p.color }}>■</span> {p.name}: <strong className="text-heading dark:text-white">{p.value}</strong>
        </p>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   LANDING PAGE
   ═══════════════════════════════════════════════════════════ */
export function LandingPage() {
  const navigate = useNavigate();
  const { isAuthenticated, role } = useAuth();
  const [data, setData] = useState(null);
  const [selectedIssue, setSelectedIssue] = useState(null);
  const [activeFaq, setActiveFaq] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    publicApi.getPublicSummary()
      .then((summaryRes) => {
        setData(summaryRes);
        setLoading(false);
      })
      .catch(() => { setLoading(false); setError(true); });
  }, []);

  const kpis = data?.kpis || {
    totalComplaints: 4892, resolvedComplaints: 4120,
    pendingComplaints: 298, inProgressComplaints: 474,
    criticalComplaints: 18, totalPanchayats: 32,
    avgResolutionHours: '24.5h', resolutionRate: '84.2%',
  };

  const goReport = () => {
    if (isAuthenticated && (role === 'citizen' || role === 'user')) navigate('/citizen/report');
    else navigate('/login?role=citizen');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-[#080D1A] text-[#475569] dark:text-[#CBD5E1]">
      <Navbar />

      {/* ══════════════════════════════════════════════════
          §1 HERO
          ══════════════════════════════════════════════════ */}
      <section
        className="relative overflow-hidden pt-14 pb-20 lg:pt-20 lg:pb-28"
        aria-labelledby="hero-heading"
      >
        {/* Subtle background grid */}
        <div className="absolute inset-0 bg-grid-pattern pointer-events-none" aria-hidden="true" />
        {/* Soft blue radial glow */}
        <div
          className="absolute -top-32 left-1/2 -translate-x-1/2 w-[800px] h-[500px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at center, rgba(37,99,235,0.08) 0%, transparent 70%)' }}
          aria-hidden="true"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">

            {/* ── Left: Pitch ── */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">

              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full
                           bg-primary-50 dark:bg-primary-950/60 border border-primary-200 dark:border-primary-800
                           text-[13px] font-medium text-primary-700 dark:text-primary-300"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative rounded-full h-2 w-2 bg-green-500" />
                </span>
                GovTech Innovation · Unified Civic Management Platform
              </motion.div>

              {/* Hero heading */}
              <motion.h1
                id="hero-heading"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.08 }}
                className="font-heading font-700 tracking-tight text-heading dark:text-white
                           text-[28px] sm:text-[36px] lg:text-[42px] leading-[1.2]"
              >
                Civic Issues Reported &{' '}
                <span style={{ color: C.primary }}>Resolved by AI</span>,{' '}
                <span className="text-muted dark:text-slate-400">in 30 Seconds</span>
              </motion.h1>

              {/* Sub */}
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.15 }}
                className="text-[16px] text-body dark:text-slate-400 max-w-xl leading-relaxed mx-auto lg:mx-0"
              >
                Fixora's multi-modal AI engine verifies damage severity, eliminates duplicate reports and auto-dispatches tickets directly to Grama Panchayats and municipal departments — with full public transparency.
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.22 }}
                className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3"
              >
                <button
                  onClick={goReport}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3
                             rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold
                             shadow-md hover:shadow-lg transition-all duration-200 active:scale-95
                             focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                >
                  <Camera className="w-4 h-4 text-white" />
                  <span>Report an Issue</span>
                  <ChevronRight className="w-4 h-4 ml-0.5 text-white" />
                </button>

                <Link
                  to="/public/transparency"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3
                             rounded-xl bg-slate-50 hover:bg-white dark:bg-slate-900
                             text-nav font-bold text-slate-900 dark:text-white
                             border-2 border-slate-300 dark:border-slate-700
                             hover:border-primary-500 dark:hover:border-primary-500 hover:text-primary-600 dark:hover:text-primary-300
                             shadow-xs hover:shadow-card transition-all duration-200 active:scale-95
                             focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600"
                >
                  <BarChart3 className="w-4 h-4 text-primary-600" />
                  Public Transparency
                </Link>
              </motion.div>

              {/* Trust indicators */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.32 }}
                className="flex flex-wrap items-center justify-center lg:justify-start gap-5 pt-1"
              >
                {[
                  'Tamper-proof EXIF GPS',
                  'Voice in 6 languages',
                  'Offline PWA ready',
                ].map((item) => (
                  <span key={item} className="flex items-center gap-1.5 text-[13px] font-medium text-muted dark:text-slate-500">
                    <CheckCircle className="w-4 h-4 text-green-500 shrink-0" strokeWidth={2.2} />
                    {item}
                  </span>
                ))}
              </motion.div>
            </div>

            {/* ── Right: AI Triage Card ── */}
            <div className="lg:col-span-5">
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.18 }}
                className="relative mx-auto max-w-md"
              >
                {/* Decorative glow behind card */}
                <div
                  className="absolute inset-0 rounded-3xl blur-2xl opacity-20"
                  style={{ background: `radial-gradient(ellipse, ${C.primary}, transparent)` }}
                  aria-hidden="true"
                />

                {/* Card */}
                <div className="relative bg-white dark:bg-[#111827] rounded-2xl border border-[#E2E8F0] dark:border-[#334155] shadow-card-hover overflow-hidden">

                  {/* Card header bar */}
                  <div className="flex items-center justify-between px-4 py-3 border-b border-[#E2E8F0] dark:border-[#334155] bg-slate-50 dark:bg-[#111827]">
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                      <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                      <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                      <span className="ml-2 text-[12px] font-mono font-medium text-muted dark:text-slate-500">
                        LIVE AI TRIAGE · #FIX-1082
                      </span>
                    </div>
                    <span className="text-[11px] font-semibold uppercase px-2 py-0.5 rounded-md
                                     bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400
                                     border border-red-100 dark:border-red-900">
                      P0 Critical
                    </span>
                  </div>

                  {/* Image + AI overlay */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
                    <img
                      src="https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?w=700&auto=format&fit=crop&q=80"
                      alt="Severe pothole on urban road being analysed by AI computer vision"
                      className="w-full h-full object-cover opacity-90"
                    />
                    {/* AI bounding box */}
                    <div className="absolute inset-4 border-2 border-dashed border-amber-400 rounded-xl bg-amber-500/5 flex flex-col justify-between p-2 pointer-events-none">
                      <span className="self-start text-[10px] font-mono font-semibold bg-amber-400 text-slate-900 px-1.5 py-0.5 rounded">
                        Depth: ~18 cm (Severe)
                      </span>
                      <span className="self-end text-[10px] font-mono font-semibold bg-primary-600 text-white px-1.5 py-0.5 rounded">
                        CV Confidence: 96%
                      </span>
                    </div>
                  </div>

                  {/* Telemetry grid */}
                  <div className="grid grid-cols-2 gap-px bg-slate-100 dark:bg-slate-800">
                    {[
                      { label: 'Classification', value: 'Road / Pothole', color: 'text-heading dark:text-white' },
                      { label: 'Duplicate Status', value: '0 Duplicates', color: 'text-green-600 dark:text-green-400' },
                      { label: 'Auto-Routed To', value: 'PWD Zone 3', color: 'text-primary-600 dark:text-primary-400' },
                      { label: 'SLA Target', value: '< 24h', color: 'text-heading dark:text-white' },
                    ].map(({ label, value, color }) => (
                      <div key={label} className="p-3 bg-white dark:bg-slate-900">
                        <p className="text-[11px] text-muted dark:text-slate-500 font-medium">{label}</p>
                        <p className={`text-[13px] font-semibold ${color} mt-0.5`}>{value}</p>
                      </div>
                    ))}
                  </div>

                  {/* Dispatch status */}
                  <div className="px-4 py-3 flex items-center justify-between bg-green-50 dark:bg-green-950/30 border-t border-green-100 dark:border-green-900/40">
                    <div className="flex items-center gap-2">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute h-full w-full rounded-full bg-green-400 opacity-75" />
                        <span className="relative rounded-full h-2 w-2 bg-green-500" />
                      </span>
                      <span className="text-[13px] font-semibold text-green-700 dark:text-green-400">Repair Crew En Route</span>
                    </div>
                    <span className="text-[11px] font-mono text-green-600 dark:text-green-500">30.89°N 75.84°E</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          §2 KPI STATISTICS STRIP
          ══════════════════════════════════════════════════ */}
      <section id="stats" className="py-14 bg-white dark:bg-[#111827] border-y border-[#E2E8F0] dark:border-[#334155] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Header row */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-1">
              <SectionLabel><BarChart3 className="w-3.5 h-3.5" /> Live Municipal Open Data</SectionLabel>
              <SectionHeading>Public Transparency & Civic Statistics</SectionHeading>
              <SectionSub>
                Open telemetry synced live with on-ground field crews. Audit citywide performance without an account.
              </SectionSub>
            </div>
            <Link
              to="/public/transparency"
              className="shrink-0 self-start sm:self-auto inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl
                         text-nav font-bold text-slate-900 dark:text-white bg-slate-50 hover:bg-white dark:bg-slate-800
                         border-2 border-slate-300 dark:border-slate-700 shadow-xs
                         hover:border-primary-500 dark:hover:border-primary-600 hover:text-primary-600 dark:hover:text-primary-300
                         hover:shadow-card transition-all duration-200
                         focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600"
            >
              Transparency Portal
              <ArrowRight className="w-4 h-4 text-primary-600" />
            </Link>
          </div>

          {/* KPI Grid */}
          {loading ? (
            /* Skeleton loading state */
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4">
              {Array.from({ length: 7 }).map((_, i) => (
                <div key={i} className="h-24 rounded-2xl bg-slate-100 dark:bg-slate-800 animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4">
              <StatCard label="Total Filed"      value={kpis.totalComplaints}      sub="All wards"         color="text-heading dark:text-white" border="border-slate-200 dark:border-slate-700" />
              <StatCard label="Resolved"         value={kpis.resolvedComplaints}   sub={kpis.resolutionRate} color="text-green-600 dark:text-green-400" bg="bg-green-50 dark:bg-green-950/30" border="border-green-100 dark:border-green-900/40" />
              <StatCard label="Pending"          value={kpis.pendingComplaints}    sub="Awaiting triage"   color="text-amber-600 dark:text-amber-400" border="border-amber-100 dark:border-amber-900/40" />
              <StatCard label="In Progress"      value={kpis.inProgressComplaints} sub="Crews assigned"    color="text-primary-600 dark:text-primary-400" border="border-primary-100 dark:border-primary-900/40" />
              <StatCard label="Critical P0"      value={kpis.criticalComplaints}   sub="High hazard"       color="text-red-600 dark:text-red-400" border="border-red-100 dark:border-red-900/40" />
              <StatCard label="Panchayats"       value={kpis.totalPanchayats}      sub="Active bodies"     color="text-violet-600 dark:text-violet-400" border="border-violet-100 dark:border-violet-900/40" />
              <StatCard label="Avg Resolution"   value={kpis.avgResolutionHours}   sub="< 36h benchmark"   color="text-sky-600 dark:text-sky-400" border="border-sky-100 dark:border-sky-900/40" />
            </div>
          )}

          {/* Charts row */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">

            {/* Area Chart: Trends */}
            <div className="lg:col-span-2 bg-white dark:bg-[#111827] rounded-2xl border border-[#E2E8F0] dark:border-[#334155] shadow-card p-5">
              <div className="mb-4">
                <p className="font-heading text-[16px] font-600 text-heading dark:text-white">Issue Resolution Trend</p>
                <p className="text-[13px] text-muted dark:text-slate-500 mt-0.5">Monthly comparison: reported vs resolved</p>
              </div>
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={TREND_DATA} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="reported" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={C.primary} stopOpacity={0.15} />
                      <stop offset="100%" stopColor={C.primary} stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="resolved" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={C.success} stopOpacity={0.15} />
                      <stop offset="100%" stopColor={C.success} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                  <XAxis dataKey="month" tick={{ fontSize: 12, fill: C.muted }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: C.muted }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area name="Reported" type="monotone" dataKey="reported" stroke={C.primary} strokeWidth={2} fill="url(#reported)" />
                  <Area name="Resolved" type="monotone" dataKey="resolved" stroke={C.success} strokeWidth={2} fill="url(#resolved)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Pie Chart: Category breakdown */}
            <div className="bg-white dark:bg-[#111827] rounded-2xl border border-[#E2E8F0] dark:border-[#334155] shadow-card p-5">
              <div className="mb-3">
                <p className="font-heading text-[16px] font-600 text-heading dark:text-white">Issue Categories</p>
                <p className="text-[13px] text-muted dark:text-slate-500 mt-0.5">Breakdown by type</p>
              </div>
              <ResponsiveContainer width="100%" height={160}>
                <PieChart>
                  <Pie data={CATEGORY_DATA} cx="50%" cy="50%" innerRadius={42} outerRadius={70} paddingAngle={3} dataKey="value">
                    {CATEGORY_DATA.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v) => `${v}%`} content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
              <ul className="space-y-1.5 mt-2">
                {CATEGORY_DATA.map(({ name, value, color }) => (
                  <li key={name} className="flex items-center justify-between text-[12px]">
                    <span className="flex items-center gap-1.5 text-muted dark:text-slate-400">
                      <span className="w-2 h-2 rounded-full shrink-0" style={{ background: color }} />
                      {name}
                    </span>
                    <span className="font-semibold text-heading dark:text-white">{value}%</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Department SLA cards */}
          {(data?.departmentPerformance?.length > 0) && (
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {data.departmentPerformance.map((dept) => {
                const rate = dept.totalAssigned > 0 ? Math.round((dept.resolved / dept.totalAssigned) * 100) : 90;
                const pct = Math.min(rate, 100);
                return (
                  <div key={dept.code} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-card p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase px-2 py-0.5 rounded-md bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 tracking-wider border border-slate-300 dark:border-slate-600">
                        {dept.code}
                      </span>
                      <span className="text-[13px] font-semibold text-green-600 dark:text-green-400">{rate}%</span>
                    </div>
                    <div>
                      <p className="text-[13px] font-semibold text-heading dark:text-white truncate">{dept.department}</p>
                      <p className="text-[12px] text-muted dark:text-slate-500 mt-0.5">{dept.resolved}/{dept.totalAssigned} resolved</p>
                    </div>
                    {/* Progress bar */}
                    <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-primary-600 animate-progress"
                        style={{ width: `${pct}%`, transition: 'width 1s ease-out' }}
                        role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}
                        aria-label={`${dept.department} resolution rate`}
                      />
                    </div>
                    <p className="text-[12px] text-muted dark:text-slate-500">Avg: {dept.avgHours} hrs</p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          §3 ABOUT / HOW IT WORKS
          ══════════════════════════════════════════════════ */}
      <section id="about" className="py-20 bg-surface dark:bg-slate-950 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">

          {/* Section header */}
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <SectionLabel>Project Architecture</SectionLabel>
            <SectionHeading>Built to Solve Real Civic Challenges</SectionHeading>
            <SectionSub>
              Fixora addresses ground-level delivery failures across Indian Panchayats and Urban Local Bodies with multi-modal AI, offline-first reporting and citizen-verified accountability.
            </SectionSub>
          </div>

          {/* Problem → AI → Resolution pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                num: '01', icon: AlertCircle, iconColor: 'text-red-600', iconBg: 'bg-red-50 dark:bg-red-950/40',
                title: 'The Grievance Problem',
                desc: 'Traditional helplines suffer from inaccurate locations, absent photo proof, delayed routing and no post-repair verification. Fixora eliminates manual bureaucratic paperwork entirely.',
              },
              {
                num: '02', icon: BrainCircuit, iconColor: 'text-primary-600', iconBg: 'bg-primary-50 dark:bg-primary-950/40',
                title: 'Multi-Modal AI Engine',
                desc: 'Computer Vision models measure pothole depth and garbage volume, then cluster duplicates within 25 m — saving municipalities from redundant dispatching.',
              },
              {
                num: '03', icon: CheckCircle2, iconColor: 'text-green-600', iconBg: 'bg-green-50 dark:bg-green-950/40',
                title: 'Citizen-Verified Closure',
                desc: 'Field engineers submit geo-tagged before/after proof photos. The reporting citizen must confirm the repair before the grievance ticket is officially closed.',
              },
            ].map(({ num, icon: Icon, iconColor, iconBg, title, desc }) => (
              <div key={num} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-card p-6 space-y-4 hover:shadow-card-hover transition-shadow duration-200">
                <div className="flex items-start justify-between">
                  <div className={`w-10 h-10 rounded-xl ${iconBg} flex items-center justify-center`}>
                    <Icon className={`w-5 h-5 ${iconColor}`} strokeWidth={2} />
                  </div>
                  <span className="font-heading text-[13px] font-600 text-muted dark:text-slate-600">{num}</span>
                </div>
                <div>
                  <h3 className="font-heading text-[18px] font-600 text-heading dark:text-white mb-2">{title}</h3>
                  <p className="text-[14px] text-body dark:text-slate-400 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* 4-Step Pipeline */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-card p-8">
            <div className="text-center mb-8 space-y-1">
              <SectionLabel><Zap className="w-3.5 h-3.5" /> Resolution Pipeline</SectionLabel>
              <h3 className="font-heading text-[22px] sm:text-[26px] font-700 text-heading dark:text-white">
                How Every Complaint Gets Resolved
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {STEPS.map((st, idx) => {
                const Icon = st.icon;
                return (
                  <div key={st.num} className="relative">
                    {/* Connector line (desktop) */}
                    {idx < STEPS.length - 1 && (
                      <div className="hidden lg:block absolute top-5 left-[calc(100%-0.5rem)] w-full h-px bg-slate-200 dark:bg-slate-700 z-0" />
                    )}
                    <div className="relative z-10 p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700 space-y-3 hover:border-primary-200 dark:hover:border-primary-800 hover:shadow-card transition-all duration-200">
                      <div className="flex items-center justify-between">
                        <div className={`w-9 h-9 rounded-xl ${st.bg} flex items-center justify-center`}>
                          <Icon className="w-4.5 h-4.5 text-white" strokeWidth={2} />
                        </div>
                        <span className="font-mono text-[12px] font-semibold text-muted dark:text-slate-500">{st.num}</span>
                      </div>
                      <div>
                        <span className="text-[11px] font-semibold text-primary-600 dark:text-primary-400 uppercase tracking-wider">{st.badge}</span>
                        <h4 className="font-heading text-[15px] font-600 text-heading dark:text-white mt-0.5">{st.title}</h4>
                      </div>
                      <p className="text-[13px] text-body dark:text-slate-400 leading-relaxed">{st.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 6 Feature Cards */}
          <div>
            <div className="text-center mb-8 space-y-1">
              <SectionLabel><Star className="w-3.5 h-3.5" /> Platform Features</SectionLabel>
              <h3 className="font-heading text-[22px] sm:text-[26px] font-700 text-heading dark:text-white">
                Everything You Need for Civic Accountability
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {FEATURES.map(({ title, desc, icon: Icon, tag }) => (
                <div
                  key={title}
                  className="group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700
                             shadow-card p-5 space-y-3 hover:border-primary-200 dark:hover:border-primary-800
                             hover:shadow-card-hover transition-all duration-200"
                >
                  <div className="flex items-start justify-between">
                    <div className="w-10 h-10 rounded-xl bg-primary-50 dark:bg-primary-950/50 flex items-center justify-center group-hover:bg-primary-100 dark:group-hover:bg-primary-950/80 transition-colors duration-200">
                      <Icon className="w-5 h-5 text-primary-600 dark:text-primary-400" strokeWidth={2} />
                    </div>
                    <FeatureTag>{tag}</FeatureTag>
                  </div>
                  <div>
                    <h4 className="font-heading text-[16px] font-600 text-heading dark:text-white mb-1">{title}</h4>
                    <p className="text-[13px] text-body dark:text-slate-400 leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          §4 THREE PORTALS
          ══════════════════════════════════════════════════ */}
      <section id="portals" className="py-20 bg-white dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-10 space-y-2 max-w-2xl mx-auto">
            <SectionLabel><Lock className="w-3.5 h-3.5" /> Strict Role Isolation</SectionLabel>
            <SectionHeading>Three Distinct Authenticated Portals</SectionHeading>
            <SectionSub>
              Every stakeholder operates exclusively within their authorised boundary — Citizens, Panchayat Officers and Super Admins never share a view.
            </SectionSub>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PORTALS.map(({ num, label, to, icon: Icon, color, border, iconBg, btn, btnShadow, desc, features }) => (
              <div
                key={num}
                className={`group flex flex-col bg-slate-50 dark:bg-slate-950/60 rounded-2xl border ${border} shadow-card hover:shadow-card-hover transition-shadow duration-200 p-6`}
              >
                <div className="space-y-4 flex-1">
                  <div className="flex items-start justify-between">
                    <div className={`w-11 h-11 rounded-xl ${iconBg} flex items-center justify-center`}>
                      <Icon className={`w-5 h-5 ${color}`} strokeWidth={2} />
                    </div>
                    <span className="font-heading text-[13px] font-600 text-muted dark:text-slate-500">{num}</span>
                  </div>
                  <div>
                    <h3 className="font-heading text-[20px] font-700 text-heading dark:text-white mb-2">{label}</h3>
                    <p className="text-[14px] text-body dark:text-slate-400 leading-relaxed">{desc}</p>
                  </div>
                  <ul className="space-y-2">
                    {features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-[13px] text-body dark:text-slate-400">
                        <Check className="w-3.5 h-3.5 text-green-500 shrink-0" strokeWidth={2.5} />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6">
                  <Link
                    to={to}
                    className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl
                               text-nav font-semibold text-white ${btn} ${btnShadow}
                               transition-all duration-200 active:scale-95
                               focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2`}
                  >
                    Login as {label.replace(' Portal', '')} &rarr;
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ══════════════════════════════════════════════════
          §6 RECENTLY RESOLVED & LIVE ACTIVITY
          ══════════════════════════════════════════════════ */}
      <section className="py-16 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Resolved issues */}
            <div className="lg:col-span-2 space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-heading text-[20px] font-700 text-heading dark:text-white flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500" strokeWidth={2} />
                    Recently Resolved
                  </h3>
                  <p className="text-[13px] text-muted dark:text-slate-500 mt-0.5">
                    Closed with verified before/after photos and citizen confirmation.
                  </p>
                </div>
                <Link
                  to="/public/transparency"
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-bold
                             text-primary-700 dark:text-primary-300 bg-primary-50 dark:bg-primary-950/50
                             border border-primary-200 dark:border-primary-800 hover:bg-primary-100 dark:hover:bg-primary-900/60
                             transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600 shadow-xs"
                >
                  View all <ArrowRight className="w-3 h-3 text-primary-600" />
                </Link>
              </div>

              {/* Loading / empty / data states */}
              {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[0, 1, 2, 3].map((i) => (
                    <div key={i} className="h-36 rounded-2xl bg-slate-100 dark:bg-slate-800 animate-pulse" />
                  ))}
                </div>
              ) : !data?.recentlyResolved?.length ? (
                <div className="flex flex-col items-center justify-center h-40 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-muted dark:text-slate-500 gap-2">
                  <Eye className="w-8 h-8 opacity-40" />
                  <p className="text-[14px]">No resolved issues yet — check back soon.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {data.recentlyResolved.slice(0, 4).map((issue) => (
                    <IssueCard
                      key={issue.id}
                      issue={issue}
                      onClick={(iss) => setSelectedIssue(iss)}
                      onConfirm={() => {}}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Live activity feed */}
            <div className="space-y-5">
              <div>
                <h3 className="font-heading text-[20px] font-700 text-heading dark:text-white flex items-center gap-2">
                  <Activity className="w-5 h-5 text-primary-600" strokeWidth={2} />
                  Live Field Activity
                </h3>
                <p className="text-[13px] text-muted dark:text-slate-500 mt-0.5">
                  Real-time updates from municipal repair teams.
                </p>
              </div>

              <div className="space-y-3">
                {loading ? (
                  Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="h-20 rounded-2xl bg-slate-100 dark:bg-slate-800 animate-pulse" />
                  ))
                ) : !data?.ongoingActivities?.length ? (
                  <div className="flex items-center justify-center h-32 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-muted dark:text-slate-500">
                    <p className="text-[14px]">No active field operations.</p>
                  </div>
                ) : (
                  data.ongoingActivities.map((activity) => (
                    <div
                      key={activity.id}
                      className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700
                                 hover:border-primary-200 dark:hover:border-primary-800 transition-all duration-150 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-semibold text-primary-600 dark:text-primary-400 uppercase tracking-wider
                                         bg-primary-50 dark:bg-primary-950/50 px-2 py-0.5 rounded-md">
                          {activity.category}
                        </span>
                        <span className="text-[12px] text-muted dark:text-slate-500 font-medium flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {new Date(activity.updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                      <p className="text-[14px] font-semibold text-heading dark:text-white line-clamp-1">{activity.title}</p>
                      <div className="flex items-center justify-between text-[12px] text-muted dark:text-slate-500">
                        <span>{activity.ward}</span>
                        <span className="font-semibold text-green-600 dark:text-green-400">{activity.workerDispatched}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          §7 ANNOUNCEMENTS (conditional)
          ══════════════════════════════════════════════════ */}
      {data?.announcements?.length > 0 && (
        <section className="py-16 bg-surface dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="flex items-center gap-2">
              <Megaphone className="w-5 h-5 text-primary-600" />
              <h2 className="font-heading text-[20px] font-700 text-heading dark:text-white">
                Municipal Announcements & Advisories
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {data.announcements.map((ann) => (
                <div
                  key={ann.id}
                  className="bg-white dark:bg-[#111827] rounded-2xl border border-[#E2E8F0] dark:border-[#334155] shadow-card p-5 flex flex-col gap-3 hover:shadow-card-hover transition-shadow duration-200"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md
                                     bg-primary-50 dark:bg-primary-950/50 text-primary-700 dark:text-primary-300
                                     border border-primary-100 dark:border-primary-800">
                      {ann.category}
                    </span>
                    <span className="text-[12px] text-muted dark:text-slate-500">{new Date(ann.publishedAt).toLocaleDateString()}</span>
                  </div>
                  <div>
                    <h3 className="font-heading text-[15px] font-600 text-heading dark:text-white mb-1 leading-snug">{ann.title}</h3>
                    <p className="text-[13px] text-body dark:text-slate-400 line-clamp-3 leading-relaxed">{ann.content}</p>
                  </div>
                  <div className="mt-auto pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[12px]">
                    <span className="font-semibold text-primary-600 dark:text-primary-400">{ann.department}</span>
                    <span className="text-muted dark:text-slate-500">{ann.scope}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ══════════════════════════════════════════════════
          §8 FAQ
          ══════════════════════════════════════════════════ */}
      <section className="py-20 bg-white dark:bg-[#111827] border-t border-[#E2E8F0] dark:border-[#334155]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2">
            <SectionLabel>Questions & Answers</SectionLabel>
            <SectionHeading>Frequently Asked Questions</SectionHeading>
          </div>

          <div className="space-y-3" role="list">
            {FAQS.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div
                  key={idx}
                  role="listitem"
                  className={`rounded-2xl border transition-all duration-200 overflow-hidden
                              ${isOpen
                                ? 'border-primary-300 dark:border-primary-800 shadow-card bg-white dark:bg-[#111827]'
                                : 'border-[#E2E8F0] dark:border-[#334155] bg-slate-100 dark:bg-[#1E293B]/50'}`}
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full text-left px-5 py-4 flex items-start justify-between gap-4
                               text-[15px] font-semibold text-slate-800 dark:text-white
                               hover:bg-primary-50 dark:hover:bg-primary-950/20 transition-colors duration-150
                               focus-visible:outline-none focus-visible:ring-inset focus-visible:ring-2 focus-visible:ring-primary-600"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4.5 h-4.5 shrink-0 mt-0.5 transition-transform duration-200 ${isOpen ? 'rotate-180 text-primary-600' : 'text-slate-500 dark:text-slate-500'}`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2, ease: 'easeOut' }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-5 text-[14px] text-body dark:text-slate-400 leading-relaxed border-t border-slate-100 dark:border-slate-800 pt-3">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />

      {/* Issue Detail Drawer */}
      <IssueDetailDrawer
        issue={selectedIssue}
        isOpen={!!selectedIssue}
        onClose={() => setSelectedIssue(null)}
      />
    </div>
  );
}
