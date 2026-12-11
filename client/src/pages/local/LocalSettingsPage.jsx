import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import {
  Settings,
  Moon,
  Sun,
  Bell,
  Languages,
  Lock,
  Save,
  Shield,
  Smartphone
} from 'lucide-react';
import toast from 'react-hot-toast';

export function LocalSettingsPage() {
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();

  // Settings State
  const [language, setLanguage] = useState('en');
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [criticalSmsAlerts, setCriticalSmsAlerts] = useState(true);
  const [workerUpdateAlerts, setWorkerUpdateAlerts] = useState(true);

  // Password State
  const [currentPass, setCurrentPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');

  const handleSavePreferences = (e) => {
    e.preventDefault();
    toast.success('Officer preferences and alert settings saved!');
  };

  const handlePasswordChange = (e) => {
    e.preventDefault();
    if (!currentPass || !newPass) {
      toast.error('Please enter current and new password.');
      return;
    }
    if (newPass !== confirmPass) {
      toast.error('New passwords do not match.');
      return;
    }
    toast.success('Government portal password changed successfully (Demo simulated)!');
    setCurrentPass('');
    setNewPass('');
    setConfirmPass('');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* 1. Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
          <Settings className="w-7 h-7 text-primary-600 dark:text-primary-400" />
          <span>Local Government Portal Settings</span>
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Configure interface appearance, regional language, instant SMS dispatch alerts, and password security.
        </p>
      </div>

      <div className="space-y-6">
        {/* 2. Theme & Regional Language */}
        <Card className="p-6 bg-white dark:bg-[#111827] border-[#E2E8F0] dark:border-[#334155] shadow-soft space-y-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Languages className="w-5 h-5 text-primary-600 dark:text-primary-400" />
            <span>Appearance & Regional Language</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div className="space-y-1.5">
              <label className="font-semibold text-slate-700 dark:text-slate-300">Interface Theme</label>
              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => { if (theme !== 'light') toggleTheme(); }}
                  className={`flex-1 py-2.5 px-3 rounded-xl border font-bold flex items-center justify-center gap-2 transition text-xs sm:text-sm ${
                    theme === 'light'
                      ? 'border-primary-500 bg-primary-50 text-primary-800 font-black'
                      : 'border-slate-200 dark:border-[#334155] text-slate-600 dark:text-slate-400'
                  }`}
                >
                  <Sun className="w-4 h-4 text-amber-500" />
                  <span>Light Mode</span>
                </button>

                <button
                  type="button"
                  onClick={() => { if (theme !== 'dark') toggleTheme(); }}
                  className={`flex-1 py-2.5 px-3 rounded-xl border font-bold flex items-center justify-center gap-2 transition text-xs sm:text-sm ${
                    theme === 'dark'
                      ? 'border-primary-500 bg-primary-950/60 text-primary-300 font-black'
                      : 'border-slate-200 dark:border-[#334155] text-slate-600 dark:text-slate-400'
                  }`}
                >
                  <Moon className="w-4 h-4 text-primary-400" />
                  <span>Dark Mode</span>
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="font-semibold text-slate-700 dark:text-slate-300">Administrative Portal Language</label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#080D1A] text-slate-900 dark:text-white text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="en">English (Official Government Default)</option>
                <option value="pa">ਪੰਜਾਬੀ (Punjabi)</option>
                <option value="hi">हिन्दी (Hindi)</option>
                <option value="te">తెలుగు (Telugu)</option>
                <option value="ta">தமிழ் (Tamil)</option>
              </select>
            </div>
          </div>
        </Card>

        {/* 3. Notification Preferences */}
        <Card className="p-6 bg-white dark:bg-[#111827] border-[#E2E8F0] dark:border-[#334155] shadow-soft space-y-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Bell className="w-5 h-5 text-primary-600 dark:text-primary-400" />
            <span>Emergency Dispatch & Notification Preferences</span>
          </h2>

          <div className="space-y-3 text-xs sm:text-sm">
            <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[#080D1A] border border-[#E2E8F0] dark:border-[#334155]">
              <div>
                <p className="font-bold text-slate-900 dark:text-white text-sm">Emergency Critical (P0) SMS Alerts</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Send high priority SMS alerts immediately to on-duty mobile ({user?.phone || '+91 98111 22334'})</p>
              </div>
              <input
                type="checkbox"
                checked={criticalSmsAlerts}
                onChange={(e) => setCriticalSmsAlerts(e.target.checked)}
                className="w-5 h-5 rounded text-primary-600 focus:ring-primary-500 cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[#080D1A] border border-[#E2E8F0] dark:border-[#334155]">
              <div>
                <p className="font-bold text-slate-900 dark:text-white text-sm">Field Worker Status Notifications</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Alert when a field worker starts work or requests photo inspection verification</p>
              </div>
              <input
                type="checkbox"
                checked={workerUpdateAlerts}
                onChange={(e) => setWorkerUpdateAlerts(e.target.checked)}
                className="w-5 h-5 rounded text-primary-600 focus:ring-primary-500 cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[#080D1A] border border-[#E2E8F0] dark:border-[#334155]">
              <div>
                <p className="font-bold text-slate-900 dark:text-white text-sm">Daily Zonal SLA Digest Email</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Receive morning summary report of pending vs resolved complaints at 08:00 AM</p>
              </div>
              <input
                type="checkbox"
                checked={emailAlerts}
                onChange={(e) => setEmailAlerts(e.target.checked)}
                className="w-5 h-5 rounded text-primary-600 focus:ring-primary-500 cursor-pointer"
              />
            </div>
          </div>
        </Card>

        {/* 4. Password Change Demo Interface */}
        <Card className="p-6 bg-white dark:bg-[#111827] border-[#E2E8F0] dark:border-[#334155] shadow-soft space-y-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Lock className="w-5 h-5 text-primary-600 dark:text-primary-400" />
            <span>Portal Security & Password Authentication</span>
          </h2>

          <form onSubmit={handlePasswordChange} className="space-y-4 text-xs sm:text-sm">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="space-y-1.5">
                <label className="font-semibold text-slate-700 dark:text-slate-300">Current Password</label>
                <input
                  type="password"
                  value={currentPass}
                  onChange={(e) => setCurrentPass(e.target.value)}
                  placeholder="••••••••"
                  className="w-full p-2.5 rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#080D1A] text-xs sm:text-sm font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-slate-700 dark:text-slate-300">New Password</label>
                <input
                  type="password"
                  value={newPass}
                  onChange={(e) => setNewPass(e.target.value)}
                  placeholder="••••••••"
                  className="w-full p-2.5 rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#080D1A] text-xs sm:text-sm font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-slate-700 dark:text-slate-300">Confirm Password</label>
                <input
                  type="password"
                  value={confirmPass}
                  onChange={(e) => setConfirmPass(e.target.value)}
                  placeholder="••••••••"
                  className="w-full p-2.5 rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#080D1A] text-xs sm:text-sm font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <Button variant="primary" size="sm" type="submit" icon={Save} className="text-xs sm:text-sm font-bold">
                Update Official Password
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}
