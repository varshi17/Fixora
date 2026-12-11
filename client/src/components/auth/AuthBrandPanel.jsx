import React from 'react';
import {
  ShieldAlert,
  Building2,
  Shield,
  CheckCircle2,
  Lock,
  Sparkles,
  Users,
  HardHat,
  MapPin,
  Activity,
  Layers,
  ArrowRight
} from 'lucide-react';

export function AuthBrandPanel({ role = 'citizen' }) {
  // Role specific configurations
  const configs = {
    citizen: {
      badge: 'Civic Engagement Platform',
      icon: ShieldAlert,
      badgeColor: 'bg-primary-500/20 text-primary-200 border-primary-400/30',
      gradient: 'from-blue-900 via-indigo-950 to-slate-950',
      headline: 'Empowering Citizens, Transforming Neighborhoods.',
      description:
        'Report civic infrastructure hazards, track live resolution milestones, and collaborate directly with your local Grama Panchayat.',
      features: [
        {
          title: 'Live Resolution Tracking',
          desc: 'Monitor your reported issues with verified photographic before-and-after proof.'
        },
        {
          title: 'Civic Rewards & Recognition',
          desc: 'Earn civic reputation points and badges for keeping your community clean and safe.'
        },
        {
          title: 'Direct Panchayat Voice',
          desc: 'Consensus upvotes automatically escalate critical hazard tiers for immediate dispatch.'
        }
      ],
      complianceTag: 'Citizen Data Protection & Anonymized GIS Telemetry'
    },
    local: {
      badge: 'Local Panchayat Portal',
      icon: Building2,
      badgeColor: 'bg-teal-500/20 text-teal-200 border-teal-400/30',
      gradient: 'from-slate-950 via-teal-950/80 to-slate-950',
      headline: 'Decentralized Administration & Field Force Command.',
      description:
        'A unified operational hub for Sarpanches, Panchayat Secretaries, and Ward Officers to manage grievances and coordinate repair crews.',
      features: [
        {
          title: 'AI Priority Dispatch (P0-P3)',
          desc: 'Immediate automated triage for hazardous potholes, electric breaks, and water mains.'
        },
        {
          title: 'Field Worker Management',
          desc: 'Dispatch specialized ground crews with strict SLA targets and time-stamped proof.'
        },
        {
          title: 'Ward-Level Governance',
          desc: 'Automated civic scorecards and rural development budget tracking.'
        }
      ],
      complianceTag: 'Official Grama Panchayat Directorate System • Restricted Scope'
    },
    admin: {
      badge: 'Central Directorate Command',
      icon: Shield,
      badgeColor: 'bg-indigo-500/20 text-indigo-200 border-indigo-400/30',
      gradient: 'from-slate-950 via-indigo-950/90 to-slate-950',
      headline: 'Citywide Intelligence & Municipal Oversight.',
      description:
        'Mission-control platform for Municipal Commissioners, District Collectors, and Directorate Generals across all Panchayats and Wards.',
      features: [
        {
          title: 'Citywide Operational Oversight',
          desc: 'Macro KPIs across 32 Panchayats, 24 Wards, and 6 Inter-Agency Departments.'
        },
        {
          title: 'AI Algorithmic Triage Telemetry',
          desc: 'Real-time computer vision accuracy, duplicate grouping, and auto-routing logs.'
        },
        {
          title: 'Security & Audit Trails',
          desc: 'Immutable audit logs with role-based access control and administrative compliance.'
        }
      ],
      complianceTag: 'State Urban & Rural Governance Protocol • Authorized Access Only'
    }
  };

  const current = configs[role] || configs.citizen;
  const RoleIcon = current.icon;

  return (
    <div
      className={`relative hidden lg:flex flex-col justify-between p-8 xl:p-12 text-white bg-gradient-to-br ${current.gradient} overflow-hidden`}
    >
      {/* Background Subtle Tech Pattern */}
      <div
        className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"
        aria-hidden="true"
      />

      {/* Decorative Subtle Glowing Blob */}
      <div
        className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-primary-500/10 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      {/* Top Header */}
      <div className="relative z-10 space-y-5">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-primary-600 via-primary-500 to-indigo-500 flex items-center justify-center text-white shadow-glow">
            <RoleIcon className="w-6 h-6 stroke-[2.2]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-black tracking-tight font-heading">FIXORA</span>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider border ${current.badgeColor}`}
              >
                {current.badge}
              </span>
            </div>
            <p className="text-[11px] font-semibold text-slate-300">
              Smarter Communities. Better Governance.
            </p>
          </div>
        </div>

        <div className="pt-4 space-y-2">
          <h2 className="text-2xl xl:text-3xl font-extrabold tracking-tight font-heading leading-tight text-white">
            {current.headline}
          </h2>
          <p className="text-xs xl:text-sm text-slate-300 leading-relaxed max-w-md">
            {current.description}
          </p>
        </div>
      </div>

      {/* Center Civic-Tech Abstract Graphic Composition */}
      <div className="relative z-10 py-6 my-auto">
        <div className="p-5 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 space-y-4 shadow-lg">
          <div className="flex items-center justify-between text-xs font-bold text-slate-300 border-b border-white/10 pb-2.5">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Core Platform Capabilities</span>
            </span>
            <span className="text-[10px] font-mono text-primary-300 uppercase tracking-wider">
              Fixora Civic Engine
            </span>
          </div>

          <div className="space-y-3">
            {current.features.map((feat, idx) => (
              <div key={idx} className="flex items-start gap-3 text-xs">
                <div className="w-5 h-5 rounded-lg bg-primary-500/20 text-primary-300 flex items-center justify-center shrink-0 mt-0.5 border border-primary-500/30">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-xs">{feat.title}</h4>
                  <p className="text-[11px] text-slate-300 mt-0.5 leading-relaxed">{feat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Compliance & Guarantee */}
      <div className="relative z-10 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400">
        <span className="flex items-center gap-1.5">
          <Lock className="w-3.5 h-3.5 text-primary-400" />
          <span>{current.complianceTag}</span>
        </span>
        <span className="font-mono text-[10px]">v2.4 LTS</span>
      </div>
    </div>
  );
}
