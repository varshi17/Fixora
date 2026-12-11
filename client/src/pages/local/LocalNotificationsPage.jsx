import React, { useState, useEffect } from 'react';
import { departmentApi } from '../../api/departmentApi';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { formatTimeAgo, formatDate } from '../../utils/formatters';
import { Link } from 'react-router-dom';
import {
  Bell,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  HardHat,
  ThumbsUp,
  Clock,
  ShieldAlert,
  Filter,
  CheckCheck,
  ArrowRight
} from 'lucide-react';
import toast from 'react-hot-toast';

export function LocalNotificationsPage() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState('ALL'); // 'ALL' | 'UNREAD' | 'CRITICAL' | 'AI_PRIORITY'

  const loadNotifications = async () => {
    setLoading(true);
    try {
      const data = await departmentApi.getNotifications();
      setNotifications(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotifications();
  }, []);

  const handleMarkRead = async (id) => {
    await departmentApi.markNotificationRead(id);
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
    toast.success('Notification marked read.');
  };

  const handleMarkAllRead = async () => {
    await departmentApi.markAllNotificationsRead();
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    toast.success('All notifications marked read!');
  };

  const getIcon = (type) => {
    switch (type) {
      case 'CRITICAL':
        return <AlertTriangle className="w-5 h-5 text-rose-500" />;
      case 'AI_PRIORITY':
        return <Sparkles className="w-5 h-5 text-amber-500" />;
      case 'WORKER_UPDATE':
        return <HardHat className="w-5 h-5 text-blue-500" />;
      case 'CONFIRMATION':
        return <ThumbsUp className="w-5 h-5 text-teal-500" />;
      case 'DEADLINE':
        return <Clock className="w-5 h-5 text-orange-500" />;
      default:
        return <Bell className="w-5 h-5 text-slate-400" />;
    }
  };

  const filtered = notifications.filter((n) => {
    if (filterType === 'UNREAD') return !n.read;
    if (filterType === 'CRITICAL') return n.type === 'CRITICAL';
    if (filterType === 'AI_PRIORITY') return n.type === 'AI_PRIORITY';
    return true;
  });

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* 1. Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <Bell className="w-6 h-6 text-primary-600 dark:text-primary-400" />
            <span>Official Alerts & Activity Feed</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Real-time notifications for critical P0 alerts, AI triage updates, worker progress, and SLA deadlines.
          </p>
        </div>

        {unreadCount > 0 && (
          <Button
            variant="outline"
            size="sm"
            icon={CheckCheck}
            onClick={handleMarkAllRead}
            className="text-xs font-bold"
          >
            Mark All as Read
          </Button>
        )}
      </div>

      {/* 2. Filter Pills */}
      <div className="flex items-center gap-2 flex-wrap">
        {[
          { id: 'ALL', label: `All Alerts (${notifications.length})` },
          { id: 'UNREAD', label: `Unread (${unreadCount})` },
          { id: 'CRITICAL', label: 'Critical P0 Only' },
          { id: 'AI_PRIORITY', label: 'AI Score Changes' }
        ].map((f) => (
          <button
            key={f.id}
            onClick={() => setFilterType(f.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
              filterType === f.id
                ? 'bg-primary-600 text-white shadow-xs'
                : 'bg-white dark:bg-[#111827] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-[#334155] hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* 3. Notifications Stream */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <Card className="p-8 text-center bg-white dark:bg-[#111827] border-slate-200 dark:border-[#334155]">
            <CheckCircle2 className="w-10 h-10 text-primary-600 mx-auto mb-2 opacity-50" />
            <p className="text-xs font-bold text-slate-600 dark:text-slate-300">No alerts in this category</p>
          </Card>
        ) : (
          filtered.map((item) => (
            <Card
              key={item.id}
              className={`p-4 bg-white dark:bg-[#111827] border transition-all duration-200 shadow-soft flex items-start gap-4 ${
                !item.read
                  ? 'border-l-4 border-l-primary-600 border-slate-200 dark:border-[#334155] bg-primary-50/20 dark:bg-primary-950/20'
                  : 'border-slate-200 dark:border-[#334155] opacity-90'
              }`}
            >
              <div className="p-2.5 rounded-2xl bg-slate-100 dark:bg-[#080D1A] border border-slate-200 dark:border-[#334155] shrink-0">
                {getIcon(item.type)}
              </div>

              <div className="flex-1 min-w-0 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                      {item.title}
                    </h3>
                    {!item.read && (
                      <span className="w-2.5 h-2.5 rounded-full bg-primary-600 shrink-0" />
                    )}
                  </div>
                  <span className="text-xs font-mono text-slate-400">
                    {formatTimeAgo(item.timestamp)}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.message}
                </p>

                <div className="flex items-center justify-between pt-2">
                  {item.ticketId && (
                    <Link
                      to={`/local/issues/${item.ticketId}`}
                      className="text-xs font-mono font-bold text-primary-600 dark:text-primary-400 hover:underline flex items-center gap-1"
                    >
                      <span>View Ticket #{item.ticketId}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}

                  {!item.read && (
                    <button
                      onClick={() => handleMarkRead(item.id)}
                      className="text-[11px] font-bold text-slate-400 hover:text-primary-600"
                    >
                      Mark as Read
                    </button>
                  )}
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
