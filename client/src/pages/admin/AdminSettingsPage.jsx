import React, { useState, useEffect } from 'react';
import { adminApi } from '../../api/adminApi';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { useTheme } from '../../context/ThemeContext';
import {
  Settings,
  BrainCircuit,
  Sliders,
  Shield,
  RotateCcw,
  Save,
  CheckCircle2,
  HardDrive,
  Globe,
  Bell,
  Sun,
  Moon,
  Info,
  Clock
} from 'lucide-react';
import toast from 'react-hot-toast';

export function AdminSettingsPage() {
  const { theme, toggleTheme } = useTheme();

  const [platformName, setPlatformName] = useState('FIXORA Civic Management & Grama Panchayat Platform');
  const [nodalAuthority, setNodalAuthority] = useState('Ludhiana Municipal Corporation & Directorate of Panchayats');
  const [language, setLanguage] = useState('en');
  const [aiConfidence, setAiConfidence] = useState('85');
  const [duplicateRadius, setDuplicateRadius] = useState('50');
  const [p0Sla, setP0Sla] = useState('4');
  const [p1Sla, setP1Sla] = useState('24');
  const [smsAlerts, setSmsAlerts] = useState(true);
  const [offlineSync, setOfflineSync] = useState(true);

  useEffect(() => {
    adminApi.getSystemSettings().then((data) => {
      if (data) {
        setPlatformName(data.platformName || 'FIXORA Civic Management & Grama Panchayat Platform');
        setNodalAuthority(data.nodalAuthority || 'Ludhiana Municipal Corporation & Directorate of Panchayats');
        setLanguage(data.primaryLanguage || 'en');
        setAiConfidence(String(data.autoRoutingThreshold || 85));
        setDuplicateRadius(String(data.duplicateRadiusMeters || 50));
        setP0Sla(String(data.p0EscalationHours || 4));
        setP1Sla(String(data.p1EscalationHours || 24));
        setSmsAlerts(data.smsGatewayEnabled ?? true);
        setOfflineSync(data.offlineSyncEnabled ?? true);
      }
    });
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    await adminApi.saveSystemSettings({
      platformName,
      nodalAuthority,
      primaryLanguage: language,
      autoRoutingThreshold: parseInt(aiConfidence) || 85,
      duplicateRadiusMeters: parseInt(duplicateRadius) || 50,
      p0EscalationHours: parseInt(p0Sla) || 4,
      p1EscalationHours: parseInt(p1Sla) || 24,
      smsGatewayEnabled: smsAlerts,
      offlineSyncEnabled: offlineSync
    });
    toast.success('Central platform parameters saved!');
  };

  const handleResetDemoData = () => {
    if (window.confirm('Reset all demo LocalStorage data back to default initial platform state?')) {
      localStorage.removeItem('fixora_issues');
      localStorage.removeItem('fixora_users');
      localStorage.removeItem('fixora_officials');
      localStorage.removeItem('fixora_panchayats');
      localStorage.removeItem('fixora_departments');
      localStorage.removeItem('fixora_categories');
      localStorage.removeItem('fixora_announcements');
      localStorage.removeItem('fixora_audit_logs');
      toast.success('Demo data restored to initial factory defaults! Reloading platform...');
      setTimeout(() => window.location.reload(), 800);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
          <Settings className="w-7 h-7 text-primary-600 dark:text-primary-400" />
          <span>Platform System Settings & Central Parameters</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          Configure nodal authorities, AI vision triage thresholds, SLA escalation rules, and demo data state.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* 1. Platform Branding & Nodal Administration */}
        <Card className="p-6 bg-white dark:bg-[#111827] border-[#E2E8F0] dark:border-[#334155] shadow-soft space-y-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Shield className="w-5 h-5 text-primary-600 dark:text-primary-400" />
            <span>Platform Identity & Administrative Nodal Authority</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div className="space-y-1.5">
              <label className="font-semibold text-slate-700 dark:text-slate-300">Platform Deployment Title</label>
              <input
                type="text"
                value={platformName}
                onChange={(e) => setPlatformName(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#111827] text-slate-900 dark:text-white"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-semibold text-slate-700 dark:text-slate-300">Nodal Governing Body</label>
              <input
                type="text"
                value={nodalAuthority}
                onChange={(e) => setNodalAuthority(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#111827] text-slate-900 dark:text-white"
              />
            </div>
          </div>
        </Card>

        {/* 2. Theme & Regional Language */}
        <Card className="p-6 bg-white dark:bg-[#111827] border-[#E2E8F0] dark:border-[#334155] shadow-soft space-y-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Globe className="w-5 h-5 text-primary-600 dark:text-primary-400" />
            <span>Appearance & Regional Language Defaults</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div className="space-y-1.5">
              <label className="font-semibold text-slate-700 dark:text-slate-300">Interface Color Theme</label>
              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => { if (theme !== 'light') toggleTheme(); }}
                  className={`flex-1 py-2.5 px-3 rounded-xl border font-bold flex items-center justify-center gap-2 transition text-xs sm:text-sm ${
                    theme === 'light'
                      ? 'border-primary-500 bg-primary-50 text-primary-800 font-black'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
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
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  <Moon className="w-4 h-4 text-primary-400" />
                  <span>Dark Mode</span>
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="font-semibold text-slate-700 dark:text-slate-300">Primary Administrative Language</label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#111827] text-slate-900 dark:text-white font-semibold"
              >
                <option value="en">English (Official Government Default)</option>
                <option value="pa">ਪੰਜਾਬੀ (Punjabi)</option>
                <option value="hi">हिन्दी (Hindi)</option>
              </select>
            </div>
          </div>
        </Card>

        {/* 3. AI Triage & De-duplication Parameters */}
        <Card className="p-6 bg-white dark:bg-[#111827] border-[#E2E8F0] dark:border-[#334155] shadow-soft space-y-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <BrainCircuit className="w-5 h-5 text-amber-500" />
            <span>AI Computer Vision Triage & SLA Configuration</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div className="space-y-1.5">
              <label className="font-semibold text-slate-700 dark:text-slate-300">Minimum AI Auto-Routing Confidence (%)</label>
              <input
                type="number"
                value={aiConfidence}
                onChange={(e) => setAiConfidence(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#111827] text-slate-900 dark:text-white font-mono"
              />
              <p className="text-xs text-slate-400">Tickets scoring above this threshold route directly to department desks.</p>
            </div>

            <div className="space-y-1.5">
              <label className="font-semibold text-slate-700 dark:text-slate-300">Spatial De-duplication Radius (Meters)</label>
              <input
                type="number"
                value={duplicateRadius}
                onChange={(e) => setDuplicateRadius(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#111827] text-slate-900 dark:text-white font-mono"
              />
              <p className="text-xs text-slate-400">GPS radius to auto-merge multiple reports into a single work order.</p>
            </div>

            <div className="space-y-1.5">
              <label className="font-semibold text-slate-700 dark:text-slate-300">P0 Critical Hazard Resolution Window (Hours)</label>
              <input
                type="number"
                value={p0Sla}
                onChange={(e) => setP0Sla(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#111827] text-slate-900 dark:text-white font-mono"
              />
              <p className="text-xs text-slate-400">Maximum permitted hours for high-hazard remediations.</p>
            </div>

            <div className="space-y-1.5">
              <label className="font-semibold text-slate-700 dark:text-slate-300">P1 Standard Complaint SLA (Hours)</label>
              <input
                type="number"
                value={p1Sla}
                onChange={(e) => setP1Sla(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#111827] text-slate-900 dark:text-white font-mono"
              />
              <p className="text-xs text-slate-400">State Citizen Charter benchmark for general public issues.</p>
            </div>
          </div>
        </Card>

        {/* 4. Action Buttons */}
        <div className="flex items-center justify-between pt-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            icon={RotateCcw}
            onClick={handleResetDemoData}
            className="text-xs sm:text-sm font-bold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40"
          >
            Reset Demo Data to Defaults
          </Button>

          <Button variant="primary" size="sm" type="submit" icon={Save} className="text-xs sm:text-sm font-bold">
            Save System Settings
          </Button>
        </div>
      </form>
    </div>
  );
}
