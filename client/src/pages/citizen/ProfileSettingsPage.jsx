import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { CITY_WARDS, SPEECH_LANGUAGES } from '../../utils/constants';
import {
  User,
  Mail,
  Phone,
  MapPin,
  Globe,
  Bell,
  Moon,
  Sun,
  Shield,
  Save,
  LogOut,
  Sparkles
} from 'lucide-react';
import toast from 'react-hot-toast';

export function ProfileSettingsPage() {
  const { user, updateUser, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    ward: user?.ward || CITY_WARDS[3],
    language: 'en-IN'
  });

  const [notifToggles, setNotifToggles] = useState({
    statusChange: true,
    whatsappAlerts: true,
    weeklyReport: false,
    upvotes: true
  });

  const [saving, setSaving] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaving(true);
    setTimeout(() => {
      updateUser(formData);
      setSaving(false);
      toast.success('Profile details saved successfully!');
    }, 400);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
          Citizen Profile & Preferences
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Manage your personal details, preferred language, notifications, and app theme.
        </p>
      </div>

      {/* Profile Form */}
      <Card className="p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
          <img
            src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120'}
            alt={user?.name}
            className="w-16 h-16 rounded-2xl object-cover border-2 border-primary-500 shadow-sm"
          />
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">{user?.name}</h3>
            <p className="text-xs text-slate-500">{user?.email}</p>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-primary-100 dark:bg-primary-950/80 text-primary-800 dark:text-primary-300">
                Verified Citizen
              </span>
              <span className="text-xs font-mono font-bold text-primary-600 dark:text-primary-400">
                {user?.stats?.civicPoints || 850} Points
              </span>
            </div>
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Full Name
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full pl-10 pr-3.5 py-2.5 bg-[#F8FAFC] dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] rounded-xl text-xs text-slate-900 dark:text-white"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Phone Number
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
                <input
                  type="text"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full pl-10 pr-3.5 py-2.5 bg-[#F8FAFC] dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] rounded-xl text-xs text-slate-900 dark:text-white"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full pl-10 pr-3.5 py-2.5 bg-[#F8FAFC] dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] rounded-xl text-xs text-slate-900 dark:text-white"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Primary Municipal Ward
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
                <select
                  value={formData.ward}
                  onChange={(e) => setFormData({ ...formData, ward: e.target.value })}
                  className="w-full pl-10 pr-3.5 py-2.5 bg-[#F8FAFC] dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] rounded-xl text-xs text-slate-900 dark:text-white"
                >
                  {CITY_WARDS.map((w) => (
                    <option key={w} value={w}>{w}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Default App & Voice Language
            </label>
            <div className="relative">
              <Globe className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
              <select
                value={formData.language}
                onChange={(e) => setFormData({ ...formData, language: e.target.value })}
                className="w-full pl-10 pr-3.5 py-2.5 bg-[#F8FAFC] dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] rounded-xl text-xs text-slate-900 dark:text-white"
              >
                {SPEECH_LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code}>{l.label}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <Button
              type="submit"
              variant="primary"
              size="sm"
              icon={Save}
              loading={saving}
              className="w-full sm:w-auto font-bold text-xs justify-center"
            >
              Save Profile Changes
            </Button>
          </div>
        </form>
      </Card>

      {/* Notification Preferences */}
      <Card className="p-6 sm:p-8 space-y-4">
        <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Bell className="w-5 h-5 text-primary-600 dark:text-primary-400" />
          <span>Notification Preferences</span>
        </h3>

        <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
          <div className="py-3 flex items-center justify-between">
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">Ticket Status Progression</p>
              <p className="text-slate-500 text-[11px]">Notify me when crews are dispatched or issue is resolved.</p>
            </div>
            <input
              type="checkbox"
              checked={notifToggles.statusChange}
              onChange={(e) => setNotifToggles({ ...notifToggles, statusChange: e.target.checked })}
              className="w-4 h-4 accent-primary-600 rounded"
            />
          </div>

          <div className="py-3 flex items-center justify-between">
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">WhatsApp Updates</p>
              <p className="text-slate-500 text-[11px]">Receive resolution proof photos directly via WhatsApp.</p>
            </div>
            <input
              type="checkbox"
              checked={notifToggles.whatsappAlerts}
              onChange={(e) => setNotifToggles({ ...notifToggles, whatsappAlerts: e.target.checked })}
              className="w-4 h-4 accent-primary-600 rounded"
            />
          </div>

          <div className="py-3 flex items-center justify-between">
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">Community Upvote Alerts</p>
              <p className="text-slate-500 text-[11px]">Notify when neighbours confirm your reported problem.</p>
            </div>
            <input
              type="checkbox"
              checked={notifToggles.upvotes}
              onChange={(e) => setNotifToggles({ ...notifToggles, upvotes: e.target.checked })}
              className="w-4 h-4 accent-primary-600 rounded"
            />
          </div>
        </div>
      </Card>

      {/* Theme Settings & Logout */}
      <Card className="p-6 sm:p-8 space-y-4">
        <h3 className="text-base font-bold text-slate-900 dark:text-white">Appearance & Account</h3>

        <div className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-800">
          <div>
            <p className="text-xs font-semibold text-slate-900 dark:text-white">Dark Mode</p>
            <p className="text-[11px] text-slate-500">Toggle dark visual aesthetic for low-light vigilance.</p>
          </div>
          <button
            onClick={toggleTheme}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#111827] text-xs font-semibold"
          >
            {theme === 'dark' ? <Moon className="w-4 h-4 text-amber-400" /> : <Sun className="w-4 h-4 text-amber-500" />}
            <span className="capitalize">{theme} Theme</span>
          </button>
        </div>

        <div className="flex justify-between items-center pt-2">
          <Button
            variant="danger"
            size="sm"
            icon={LogOut}
            onClick={handleLogout}
            className="w-full sm:w-auto text-xs justify-center"
          >
            Sign Out of FIXORA
          </Button>
        </div>
      </Card>
    </div>
  );
}
