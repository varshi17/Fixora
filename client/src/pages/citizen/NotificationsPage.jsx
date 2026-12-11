import React, { useState, useEffect } from 'react';
import { dashboardApi } from '../../api/dashboardApi';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { formatDate, formatTimeAgo } from '../../utils/formatters';
import {
  Bell,
  CheckCircle2,
  Award,
  ThumbsUp,
  Clock,
  Sparkles,
  CheckCheck
} from 'lucide-react';
import toast from 'react-hot-toast';

export function NotificationsPage() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    dashboardApi.getNotifications().then((data) => {
      setNotifications(data);
      setLoading(false);
    });
  }, []);

  const handleMarkAllRead = async () => {
    await dashboardApi.markAllNotificationsRead();
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    toast.success('All notifications marked as read.');
  };

  const handleNotificationClick = async (id) => {
    await dashboardApi.markNotificationRead(id);
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const getNotifIcon = (type) => {
    switch (type) {
      case 'status_update':
        return <Clock className="w-4 h-4 text-blue-500" />;
      case 'reward':
        return <Sparkles className="w-4 h-4 text-amber-500" />;
      case 'upvote':
        return <ThumbsUp className="w-4 h-4 text-primary-500" />;
      case 'badge':
        return <Award className="w-4 h-4 text-purple-500" />;
      default:
        return <Bell className="w-4 h-4 text-slate-400" />;
    }
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <span>Notifications & Alerts</span>
            {unreadCount > 0 && (
              <span className="text-xs px-2 py-0.5 rounded-full bg-red-500 text-white font-bold">
                {unreadCount} new
              </span>
            )}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Updates on ticket resolution, community upvotes, and reward milestones.
          </p>
        </div>

        {unreadCount > 0 && (
          <Button
            size="sm"
            variant="ghost"
            icon={CheckCheck}
            onClick={handleMarkAllRead}
            className="self-start sm:self-auto text-xs font-bold"
          >
            Mark all read
          </Button>
        )}
      </div>

      {/* Notifications List */}
      <div className="space-y-3">
        {notifications.map((item) => (
          <div
            key={item.id}
            onClick={() => handleNotificationClick(item.id)}
            className={`p-4 rounded-2xl border transition-all duration-150 cursor-pointer flex items-start gap-4 ${
              !item.read
                ? 'bg-primary-50/50 dark:bg-primary-950/20 border-primary-200 dark:border-primary-800 shadow-xs'
                : 'bg-white dark:bg-[#111827] border-[#E2E8F0] dark:border-[#334155] hover:border-slate-300'
            }`}
          >
            <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 shrink-0 mt-0.5">
              {getNotifIcon(item.type)}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <h4 className={`text-sm ${!item.read ? 'font-bold text-slate-900 dark:text-white' : 'font-semibold text-slate-700 dark:text-slate-300'}`}>
                  {item.title}
                </h4>
                <span className="text-[11px] text-slate-400 shrink-0">
                  {formatTimeAgo(item.timestamp)}
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                {item.message}
              </p>
            </div>

            {!item.read && (
              <span className="w-2.5 h-2.5 rounded-full bg-primary-600 shrink-0 mt-2" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
