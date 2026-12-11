import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import {
  User,
  Building2,
  Mail,
  Phone,
  ShieldCheck,
  MapPin,
  Lock,
  Save,
  CheckCircle2,
  Award,
  Calendar
} from 'lucide-react';
import toast from 'react-hot-toast';

export function LocalProfilePage() {
  const { user } = useAuth();

  const [name, setName] = useState(user?.name || 'Er. Rajesh Verma');
  const [phone, setPhone] = useState(user?.phone || '+91 98111 22334');
  const [designation, setDesignation] = useState(user?.designation || 'Sub-Divisional Engineer (Zone 3)');
  const [roomNo, setRoomNo] = useState('Room 204, MC Ludhiana Zonal Office D');

  const handleSaveInfo = (e) => {
    e.preventDefault();
    toast.success('Officer profile records updated successfully!');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* 1. Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
          <User className="w-7 h-7 text-primary-600 dark:text-primary-400" />
          <span>Department Officer & Panchayat Profile</span>
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Government credentials, assigned geographical jurisdiction, and official service details.
        </p>
      </div>

      {/* 2. Official Identity Banner Card */}
      <Card className="p-6 sm:p-8 bg-white dark:bg-[#111827] border-slate-200 dark:border-[#334155] shadow-soft space-y-6">
        <div className="flex flex-col sm:flex-row items-center gap-5 border-b border-slate-100 dark:border-[#334155] pb-6">
          <img
            src={user?.avatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150'}
            alt={user?.name}
            className="w-20 h-20 rounded-3xl object-cover border-4 border-primary-600 shadow-md"
          />
          <div className="text-center sm:text-left space-y-1">
            <div className="flex items-center gap-2.5 justify-center sm:justify-start flex-wrap">
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">{name}</h2>
              <span className="px-2.5 py-1 rounded-full bg-primary-50 text-primary-700 dark:bg-primary-950/60 dark:text-primary-300 text-xs font-bold border border-primary-200 dark:border-primary-800">
                Official Staff ID: {user?.id || 'usr_local_01'}
              </span>
            </div>
            <p className="text-sm font-bold text-primary-600 dark:text-primary-400">
              {designation}
            </p>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1.5 justify-center sm:justify-start">
              <MapPin className="w-4 h-4 text-primary-600 dark:text-primary-400" />
              <span>{user?.ward || 'Ward 12 - Model Town Market'}, {user?.mandal || 'Ludhiana West'} ({user?.district || 'Ludhiana'})</span>
            </p>
          </div>
        </div>

        {/* 3. Jurisdictional Details Summary */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs sm:text-sm">
          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#080D1A] border border-slate-200 dark:border-[#334155]">
            <span className="text-xs text-slate-400 uppercase tracking-wider block font-bold">Department</span>
            <span className="font-bold text-slate-900 dark:text-white mt-1 block truncate">
              {user?.department || 'PWD'}
            </span>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#080D1A] border border-slate-200 dark:border-[#334155]">
            <span className="text-xs text-slate-400 uppercase tracking-wider block font-bold">District</span>
            <span className="font-bold text-slate-900 dark:text-white mt-1 block font-mono">
              {user?.district || 'Ludhiana'}
            </span>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#080D1A] border border-slate-200 dark:border-[#334155]">
            <span className="text-xs text-slate-400 uppercase tracking-wider block font-bold">Mandal</span>
            <span className="font-bold text-slate-900 dark:text-white mt-1 block">
              {user?.mandal || 'Ludhiana West'}
            </span>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#080D1A] border border-slate-200 dark:border-[#334155]">
            <span className="text-xs text-slate-400 uppercase tracking-wider block font-bold">Grama Panchayat / Ward</span>
            <span className="font-bold text-primary-600 dark:text-primary-400 mt-1 block truncate">
              {user?.ward || 'Ward 12'}
            </span>
          </div>
        </div>

        {/* 4. Edit Contact Information */}
        <form onSubmit={handleSaveInfo} className="space-y-4 text-xs sm:text-sm pt-2">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">Official Contact Information</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-slate-500 dark:text-slate-400 font-semibold text-xs sm:text-sm">Government Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="email"
                  disabled
                  value={user?.email || 'local@gmail.com'}
                  className="w-full pl-10 pr-3 py-2.5 bg-slate-100 dark:bg-[#080D1A]/70 border border-slate-200 dark:border-[#334155] rounded-xl text-slate-500 cursor-not-allowed font-mono text-xs sm:text-sm"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-slate-500 dark:text-slate-400 font-semibold text-xs sm:text-sm">Duty Phone Number</label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full pl-10 pr-3 py-2.5 bg-white dark:bg-[#080D1A] border border-slate-200 dark:border-[#334155] rounded-xl text-slate-900 dark:text-white font-mono text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
            </div>

            <div className="space-y-1.5 sm:col-span-2">
              <label className="text-slate-500 dark:text-slate-400 font-semibold text-xs sm:text-sm">Zonal Chamber Address</label>
              <input
                type="text"
                value={roomNo}
                onChange={(e) => setRoomNo(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white dark:bg-[#080D1A] border border-slate-200 dark:border-[#334155] rounded-xl text-slate-900 dark:text-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <Button variant="primary" size="sm" type="submit" icon={Save}>
              Save Profile Changes
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
