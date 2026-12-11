import React, { useState, useEffect } from 'react';
import { adminApi } from '../../api/adminApi';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { formatTimeAgo, formatDate } from '../../utils/formatters';
import {
  History,
  Shield,
  Search,
  Download,
  Activity,
  User,
  Clock,
  Filter,
  CheckCircle2,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import toast from 'react-hot-toast';

export function AdminAuditLogsPage() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [moduleFilter, setModuleFilter] = useState('ALL');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Extended mock audit events
  const defaultAuditEvents = [
    {
      id: 'ACT-9041',
      user: 'Dr. Pooja Malhotra, IAS',
      role: 'Super Admin',
      action: 'OVERRIDE_ESCALATION',
      module: 'Grievance Triage',
      details: 'Escalated #FIX-2026-1082 to P0 Critical hazard based on citizen video proof.',
      timestamp: '2026-11-03T11:45:00.000Z',
      status: 'SUCCESS'
    },
    {
      id: 'ACT-9040',
      user: 'Er. Rajesh Verma',
      role: 'Panchayat Secretary',
      action: 'STATUS_UPDATE',
      module: 'Issue Management',
      details: 'Updated complaint #FIX-2026-1082 status to IN_PROGRESS. Dispatched worker Surjit Kumar.',
      timestamp: '2026-11-03T11:00:00.000Z',
      status: 'SUCCESS'
    },
    {
      id: 'ACT-9039',
      user: 'Aarav Sharma',
      role: 'Citizen',
      action: 'COMPLAINT_SUBMITTED',
      module: 'Citizen Portal',
      details: 'Filed pothole report #FIX-2026-1082 with photo evidence & GPS geotag.',
      timestamp: '2026-11-02T09:30:00.000Z',
      status: 'SUCCESS'
    },
    {
      id: 'ACT-9038',
      user: 'Dr. Anita Desai',
      role: 'Department Officer',
      action: 'RESOLUTION_UPLOADED',
      module: 'Department Desk',
      details: 'Uploaded photo proof of completed garbage clearance at Ward 7.',
      timestamp: '2026-11-01T16:30:00.000Z',
      status: 'SUCCESS'
    },
    {
      id: 'ACT-9037',
      user: 'Dr. Pooja Malhotra, IAS',
      role: 'Super Admin',
      action: 'ANNOUNCEMENT_PUBLISHED',
      module: 'Announcements',
      details: 'Published Swachhata Pakhwada 2026 awareness campaign citywide.',
      timestamp: '2026-10-30T10:15:00.000Z',
      status: 'SUCCESS'
    },
    {
      id: 'ACT-9036',
      user: 'Dr. Pooja Malhotra, IAS',
      role: 'Super Admin',
      action: 'OFFICIAL_ACTIVATED',
      module: 'Official Cadre',
      details: 'Activated Electricity Board Officer Er. V. K. Gupta credential.',
      timestamp: '2026-10-25T14:10:00.000Z',
      status: 'SUCCESS'
    },
    {
      id: 'ACT-9035',
      user: 'Smt. Balwinder Kaur Gill',
      role: 'Panchayat President',
      action: 'PROJECT_APPROVED',
      module: 'Rural Works',
      details: 'Sanctioned Ayali Kalan solar streetlight installation project (₹4.2L).',
      timestamp: '2026-10-22T13:20:00.000Z',
      status: 'SUCCESS'
    },
    {
      id: 'ACT-9034',
      user: 'Simranjeet Singh Gill',
      role: 'Citizen',
      action: 'ACCOUNT_REGISTERED',
      module: 'Authentication',
      details: 'New citizen registration via mobile OTP verification in Ward 7.',
      timestamp: '2026-10-20T08:50:00.000Z',
      status: 'SUCCESS'
    }
  ];

  useEffect(() => {
    adminApi.getAuditLogs().then((data) => {
      setLogs(defaultAuditEvents);
      setLoading(false);
    });
  }, []);

  const handleExport = () => {
    const headers = ['Activity ID', 'User', 'Role', 'Action', 'Module', 'Timestamp', 'Status', 'Details'];
    const rows = filtered.map((l) => [
      l.id,
      `"${l.user}"`,
      l.role,
      l.action,
      l.module,
      l.timestamp,
      l.status,
      `"${(l.details || '').replace(/"/g, '""')}"`
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Audit_Logs_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('Platform audit trail exported as CSV!');
  };

  const filtered = logs.filter((log) => {
    const matchesSearch =
      !searchQuery.trim() ||
      log.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.details.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesModule = moduleFilter === 'ALL' || log.module === moduleFilter;
    return matchesSearch && matchesModule;
  });

  const totalPages = Math.ceil(filtered.length / itemsPerPage) || 1;
  const paginated = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
            <History className="w-7 h-7 text-primary-600 dark:text-primary-400" />
            <span>Central Platform Audit Logs & Security Trail</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Immutable log of user registrations, official assignments, status overrides, and resolution uploads.
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          icon={Download}
          onClick={handleExport}
          className="text-xs sm:text-sm font-bold"
        >
          Export Audit Trail
        </Button>
      </div>

      {/* Filter and Search Bar */}
      <Card className="p-4 bg-white dark:bg-[#111827] border-slate-200 dark:border-[#334155] shadow-soft">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="relative sm:col-span-2">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search by actor, action keyword, activity ID, or target..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-[#080D1A] border border-slate-200 dark:border-[#334155] rounded-xl text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-primary-500"
            />
          </div>

          <div>
            <select
              value={moduleFilter}
              onChange={(e) => {
                setModuleFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full p-2 bg-slate-50 dark:bg-[#080D1A] border border-slate-200 dark:border-[#334155] rounded-xl text-xs sm:text-sm text-slate-900 dark:text-white font-semibold"
            >
              <option value="ALL">All Platform Modules</option>
              <option value="Grievance Triage">Grievance Triage</option>
              <option value="Issue Management">Issue Management</option>
              <option value="Citizen Portal">Citizen Portal</option>
              <option value="Department Desk">Department Desk</option>
              <option value="Announcements">Announcements</option>
              <option value="Official Cadre">Official Cadre</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Mobile Audit Logs Cards */}
      <div className="md:hidden space-y-3">
        {paginated.map((log) => (
          <div
            key={log.id}
            className="p-4 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-[#334155] shadow-soft space-y-2.5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-bold text-primary-600 dark:text-primary-400">
                #{log.id}
              </span>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                  {log.module}
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                  {log.status}
                </span>
              </div>
            </div>

            <div className="flex items-start justify-between gap-2">
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">{log.user}</h4>
                <span className="text-xs text-slate-400">{log.role}</span>
              </div>
              <span className="font-mono text-[11px] text-slate-400 shrink-0">
                {formatTimeAgo(log.timestamp)}
              </span>
            </div>

            <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#080D1A] border border-slate-100 dark:border-slate-800 space-y-1">
              <span className="px-2 py-0.5 rounded-md bg-white dark:bg-[#111827] font-mono text-xs font-bold text-slate-800 dark:text-slate-200 inline-block">
                {log.action}
              </span>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {log.details}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop Logs Table */}
      <div className="hidden md:block overflow-x-auto rounded-2xl border border-slate-200 dark:border-[#334155] bg-white dark:bg-[#111827] shadow-soft">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-slate-50 dark:bg-[#080D1A] text-slate-500 uppercase tracking-wider text-xs font-bold border-b border-slate-200 dark:border-[#334155]">
            <tr>
              <th className="py-3.5 px-4">Activity ID</th>
              <th className="py-3.5 px-4">User & Role</th>
              <th className="py-3.5 px-4">Action</th>
              <th className="py-3.5 px-4">Module</th>
              <th className="py-3.5 px-4">Date & Time</th>
              <th className="py-3.5 px-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-[#334155] font-medium">
            {paginated.map((log) => (
              <tr key={log.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
                <td className="py-3.5 px-4 font-mono text-primary-600 dark:text-primary-400 font-bold">
                  #{log.id}
                </td>

                <td className="py-3.5 px-4">
                  <h4 className="font-bold text-slate-900 dark:text-white">{log.user}</h4>
                  <span className="text-xs text-slate-400">{log.role}</span>
                </td>

                <td className="py-3.5 px-4">
                  <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 font-mono text-xs font-bold text-slate-700 dark:text-slate-300 block w-max">
                    {log.action}
                  </span>
                  <p className="text-xs text-slate-500 mt-1 max-w-sm line-clamp-2">
                    {log.details}
                  </p>
                </td>

                <td className="py-3.5 px-4">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    {log.module}
                  </span>
                </td>

                <td className="py-3.5 px-4 text-slate-500 font-mono text-xs">
                  {formatDate(log.timestamp)}
                  <span className="block text-[11px] text-slate-400">({formatTimeAgo(log.timestamp)})</span>
                </td>

                <td className="py-3.5 px-4">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-black uppercase tracking-wider bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                    {log.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination Controls */}
        <div className="p-4 border-t border-slate-100 dark:border-[#334155] flex items-center justify-between text-xs sm:text-sm">
          <span className="text-slate-500 font-semibold">
            Showing Page {currentPage} of {totalPages} ({filtered.length} total events)
          </span>

          <div className="flex items-center gap-1.5">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="p-2 rounded-xl border border-slate-200 dark:border-[#334155] disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-[#080D1A] text-slate-700 dark:text-slate-300"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className="p-2 rounded-xl border border-slate-200 dark:border-[#334155] disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-[#080D1A] text-slate-700 dark:text-slate-300"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
