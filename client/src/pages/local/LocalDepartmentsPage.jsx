import React, { useState, useEffect } from 'react';
import { adminApi } from '../../api/adminApi';
import { useAuth } from '../../context/AuthContext';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Link } from 'react-router-dom';
import {
  Building2,
  Phone,
  Mail,
  User,
  Clock,
  Layers,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  TrendingUp,
  Lock
} from 'lucide-react';

export function LocalDepartmentsPage() {
  const { user } = useAuth();
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminApi.getDepartments().then((data) => {
      setDepartments(data);
      setLoading(false);
    });
  }, []);

  const myDeptCode = user?.deptCode || 'PWD';

  return (
    <div className="space-y-6">
      {/* 1. Header with Authorised Scope Notice */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <Building2 className="w-6 h-6 text-primary-600 dark:text-primary-400" />
            <span>Municipal Departments & Inter-Agency Coordination</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Directory of nodal agencies, designated executive engineers, and emergency escalation desks.
          </p>
        </div>

        <span className="px-3 py-1.5 rounded-xl bg-primary-50 dark:bg-primary-950/40 border border-primary-200 dark:border-primary-800 text-primary-800 dark:text-primary-300 text-xs font-bold">
          Primary Jurisdiction: {user?.department || 'PWD'}
        </span>
      </div>

      {/* Authorised Scope Callout */}
      <div className="p-4 rounded-2xl bg-primary-50/70 dark:bg-primary-950/40 border border-primary-200 dark:border-primary-800 text-xs text-primary-900 dark:text-primary-200 flex items-start gap-3">
        <ShieldCheck className="w-5 h-5 text-primary-600 dark:text-primary-400 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <span className="font-bold uppercase tracking-wider block">
            Authorised Governance Scope: {user?.ward || 'Ward 12'}
          </span>
          <p className="leading-relaxed opacity-90">
            You hold executive dispatch authority for <strong>{user?.department || 'Public Works Department (PWD)'}</strong> within {user?.ward}. For inter-departmental hazards (e.g. electrical wire breaks or sewer ruptures), you can coordinate directly with respective nodal desks below.
          </p>
        </div>
      </div>

      {/* 2. Departments Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {departments.map((dept) => {
          const isMyDept = dept.code === myDeptCode;

          return (
            <Card
              key={dept.id}
              className={`p-5 bg-white dark:bg-[#111827] border transition-all duration-200 shadow-soft space-y-4 ${
                isMyDept
                  ? 'border-primary-500 dark:border-primary-500/80 ring-2 ring-primary-500/10'
                  : 'border-slate-200 dark:border-[#334155]'
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-mono text-xs font-bold">
                      {dept.code}
                    </span>
                    {isMyDept && (
                      <span className="px-2 py-0.5 rounded-full bg-primary-100 text-primary-800 dark:bg-primary-950/40 dark:text-primary-300 font-bold text-[10px] uppercase">
                        Your Division
                      </span>
                    )}
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mt-1.5">{dept.name}</h3>
                </div>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              </div>

              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed min-h-[36px]">
                {dept.description}
              </p>

              <div className="text-xs space-y-2 border-t border-slate-100 dark:border-[#334155] pt-3 text-slate-600 dark:text-slate-300">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5" />
                    <span>Nodal Head:</span>
                  </span>
                  <span className="font-bold text-slate-900 dark:text-white">{dept.headOfDepartment}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-slate-400 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Mandatory SLA:</span>
                  </span>
                  <span className="font-mono font-bold text-amber-500">{dept.slaHours || 24} Hours</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-slate-400 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5" />
                    <span>Control Room:</span>
                  </span>
                  <a href={`tel:${dept.contactNumber}`} className="font-mono text-primary-600 dark:text-primary-400 font-bold hover:underline">
                    {dept.contactNumber}
                  </a>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Active Grievances:</span>
                  <span className="font-mono font-bold text-slate-900 dark:text-white">{dept.activeComplaints || 4} Open</span>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 dark:border-[#334155]">
                <Link
                  to="/local/issues"
                  className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold text-xs transition"
                >
                  <span>Monitor Work Queue</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
