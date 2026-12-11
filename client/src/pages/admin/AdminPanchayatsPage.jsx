import React, { useState, useEffect } from 'react';
import { adminApi } from '../../api/adminApi';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Modal } from '../../components/ui/Modal';
import {
  Landmark,
  Search,
  Filter,
  Plus,
  Edit2,
  Building2,
  Users,
  Grid,
  MapPin,
  CheckCircle2,
  AlertCircle,
  Download,
  Activity
} from 'lucide-react';
import toast from 'react-hot-toast';

export function AdminPanchayatsPage() {
  const [panchayats, setPanchayats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('ALL');
  const [mandalFilter, setMandalFilter] = useState('ALL');

  // Modal State
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [editingPanchayat, setEditingPanchayat] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    type: 'Grama Panchayat',
    mandal: 'Ludhiana West',
    district: 'Ludhiana',
    totalWards: 8,
    population: 12500,
    presidentName: '',
    secretaryName: '',
    panchayatOfficeContact: '+91 161 2801234'
  });

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await adminApi.getPanchayats();
      setPanchayats(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleOpenAdd = () => {
    setEditingPanchayat(null);
    setFormData({
      name: '',
      type: 'Grama Panchayat',
      mandal: 'Ludhiana West',
      district: 'Ludhiana',
      totalWards: 8,
      population: 12500,
      presidentName: '',
      secretaryName: '',
      panchayatOfficeContact: '+91 161 2801234'
    });
    setAddModalOpen(true);
  };

  const handleOpenEdit = (p) => {
    setEditingPanchayat(p);
    setFormData({
      name: p.name,
      type: p.type,
      mandal: p.mandal,
      district: p.district,
      totalWards: p.totalWards,
      population: p.population,
      presidentName: p.presidentName,
      secretaryName: p.secretaryName,
      panchayatOfficeContact: p.panchayatOfficeContact || '+91 161 2801234'
    });
    setAddModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingPanchayat) {
        await adminApi.updatePanchayat(editingPanchayat.id, formData);
        toast.success(`Updated ${formData.name}`);
      } else {
        await adminApi.addPanchayat(formData);
        toast.success(`Registered new Panchayat: ${formData.name}`);
      }
      setAddModalOpen(false);
      loadData();
    } catch {
      toast.error('Failed to save Panchayat details');
    }
  };

  const handleExportCSV = () => {
    const headers = ['Panchayat ID', 'Name', 'Type', 'Mandal', 'District', 'Wards', 'Population', 'President', 'Secretary', 'Resolution Rate'];
    const rows = filtered.map((p) => [
      p.id,
      `"${p.name}"`,
      p.type,
      p.mandal,
      p.district,
      p.totalWards,
      p.population,
      `"${p.presidentName}"`,
      `"${p.secretaryName}"`,
      p.resolutionRate
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Panchayats_Roster_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('Panchayat directory exported to CSV');
  };

  const filtered = panchayats.filter((p) => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      p.name.toLowerCase().includes(q) ||
      p.presidentName.toLowerCase().includes(q) ||
      p.secretaryName.toLowerCase().includes(q);
    const matchesType = typeFilter === 'ALL' || p.type === typeFilter;
    const matchesMandal = mandalFilter === 'ALL' || p.mandal === mandalFilter;
    return matchesSearch && matchesType && matchesMandal;
  });

  const totalCitizensSum = panchayats.reduce((sum, p) => sum + (p.registeredCitizens || 0), 0);
  const totalComplaintsSum = panchayats.reduce((sum, p) => sum + (p.totalComplaints || 0), 0);
  const totalResolvedSum = panchayats.reduce((sum, p) => sum + (p.resolvedComplaints || 0), 0);

  return (
    <div className="space-y-6">
      {/* 1. Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
            <Landmark className="w-7 h-7 text-primary-600 dark:text-primary-400" />
            <span>Panchayat & Municipality Administration</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            State &rarr; District &rarr; Mandal / Block &rarr; Grama Panchayat / Municipality &rarr; Wards
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <Button variant="outline" size="sm" icon={Download} onClick={handleExportCSV} className="text-xs sm:text-sm font-bold">
            Export CSV
          </Button>
          <Button variant="primary" size="sm" icon={Plus} onClick={handleOpenAdd} className="text-xs sm:text-sm font-bold">
            Add Panchayat / Municipality
          </Button>
        </div>
      </div>

      {/* 2. Macro Statistics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] shadow-soft space-y-1">
          <span className="text-xs sm:text-sm font-bold text-slate-500 uppercase tracking-wider block">Total Local Bodies</span>
          <p className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white font-mono">{panchayats.length}</p>
          <span className="text-xs font-semibold text-primary-600 dark:text-primary-400 block">Covering 58+ Wards</span>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] shadow-soft space-y-1">
          <span className="text-xs sm:text-sm font-bold text-blue-500 uppercase tracking-wider block">Citizens Enrolled</span>
          <p className="text-2xl sm:text-3xl font-black text-blue-500 font-mono">{totalCitizensSum.toLocaleString()}</p>
          <span className="text-xs font-semibold text-slate-400 block">Demographic linkage active</span>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] shadow-soft space-y-1">
          <span className="text-xs sm:text-sm font-bold text-amber-500 uppercase tracking-wider block">Total Grievances</span>
          <p className="text-2xl sm:text-3xl font-black text-amber-500 font-mono">{totalComplaintsSum}</p>
          <span className="text-xs font-semibold text-slate-400 block">Across all jurisdictions</span>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] shadow-soft space-y-1">
          <span className="text-xs sm:text-sm font-bold text-emerald-600 uppercase tracking-wider block">Avg Resolution Rate</span>
          <p className="text-2xl sm:text-3xl font-black text-emerald-600 font-mono">
            {totalComplaintsSum > 0 ? Math.round((totalResolvedSum / totalComplaintsSum) * 100) : 89}%
          </p>
          <span className="text-xs font-semibold text-emerald-600 block">{totalResolvedSum} verified fixes</span>
        </div>
      </div>

      {/* 3. Search and Filters */}
      <Card className="p-4 bg-white dark:bg-[#111827] border-[#E2E8F0] dark:border-[#334155] shadow-soft">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, Sarpanch, or Secretary..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-900 border border-[#E2E8F0] dark:border-[#334155] rounded-xl text-xs sm:text-sm text-slate-900 dark:text-white"
            />
          </div>

          <div>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="w-full p-2 bg-slate-50 dark:bg-slate-900 border border-[#E2E8F0] dark:border-[#334155] rounded-xl text-xs sm:text-sm text-slate-900 dark:text-white font-semibold"
            >
              <option value="ALL">All Authority Types</option>
              <option value="Grama Panchayat">Grama Panchayat</option>
              <option value="Municipality">Municipality</option>
            </select>
          </div>

          <div>
            <select
              value={mandalFilter}
              onChange={(e) => setMandalFilter(e.target.value)}
              className="w-full p-2 bg-slate-50 dark:bg-slate-900 border border-[#E2E8F0] dark:border-[#334155] rounded-xl text-xs sm:text-sm text-slate-900 dark:text-white font-semibold"
            >
              <option value="ALL">All Mandals / Sub-Divisions</option>
              <option value="Ludhiana West">Ludhiana West</option>
              <option value="Ludhiana South">Ludhiana South</option>
              <option value="Ludhiana East">Ludhiana East</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Mobile Panchayats Cards */}
      <div className="md:hidden space-y-3">
        {filtered.map((p) => (
          <div
            key={p.id}
            className="p-4 rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] shadow-soft space-y-3"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-primary-50 dark:bg-primary-950/60 border border-primary-200 dark:border-primary-800 text-primary-700 dark:text-primary-300 flex items-center justify-center font-bold text-sm shrink-0">
                  <Landmark className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate">{p.name}</h4>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[11px] text-slate-400 font-mono">{p.id}</span>
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                      {p.type}
                    </span>
                  </div>
                </div>
              </div>

              <Button
                variant="outline"
                size="sm"
                icon={Edit2}
                onClick={() => handleOpenEdit(p)}
                className="text-xs font-bold shrink-0"
              >
                Edit
              </Button>
            </div>

            <div className="space-y-1.5 text-xs text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-900/60 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800">
              <div className="flex items-center justify-between">
                <span>Location:</span>
                <span className="font-semibold text-slate-700 dark:text-slate-300">{p.mandal}, {p.district}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Wards & Pop:</span>
                <span className="font-semibold text-slate-700 dark:text-slate-300">{p.totalWards} Wards • ~{p.population?.toLocaleString()} residents</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Citizens:</span>
                <span className="font-mono font-bold text-primary-600 dark:text-primary-400">{p.registeredCitizens?.toLocaleString()} App Users</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Resolution Rate:</span>
                <span className="font-bold text-emerald-600">{p.resolutionRate} ({p.resolvedComplaints}/{p.totalComplaints})</span>
              </div>
              <div className="flex items-center justify-between pt-1 border-t border-slate-200/60 dark:border-slate-800">
                <span>President (Sarpanch):</span>
                <span className="font-bold text-slate-900 dark:text-white">{p.presidentName}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 4. Desktop Panchayats Table */}
      <div className="hidden md:block overflow-x-auto rounded-2xl border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#111827] shadow-soft">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-slate-50 dark:bg-slate-900 text-slate-500 uppercase tracking-wider text-xs font-bold border-b border-[#E2E8F0] dark:border-[#334155]">
            <tr>
              <th className="py-3.5 px-4">Local Body</th>
              <th className="py-3.5 px-4">Type & Jurisdiction</th>
              <th className="py-3.5 px-4">Wards / Pop</th>
              <th className="py-3.5 px-4">Citizens</th>
              <th className="py-3.5 px-4">Grievance Performance</th>
              <th className="py-3.5 px-4">Assigned Cadre</th>
              <th className="py-3.5 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium">
            {filtered.map((p) => (
              <tr key={p.id} className="hover:bg-slate-50 dark:hover:bg-slate-900/60 transition">
                <td className="py-3.5 px-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary-50 dark:bg-primary-950/60 border border-primary-200 dark:border-primary-800 text-primary-700 dark:text-primary-300 flex items-center justify-center font-bold text-sm shrink-0">
                      <Landmark className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">{p.name}</h4>
                      <span className="text-xs text-slate-400 font-mono">{p.id}</span>
                    </div>
                  </div>
                </td>

                <td className="py-3.5 px-4">
                  <span className="px-2 py-0.5 rounded-md text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 block w-max">
                    {p.type}
                  </span>
                  <span className="text-xs text-slate-500 mt-0.5 block">{p.mandal}, {p.district}</span>
                </td>

                <td className="py-3.5 px-4">
                  <span className="font-bold text-slate-900 dark:text-white block">{p.totalWards} Wards</span>
                  <span className="text-xs text-slate-500">~{p.population?.toLocaleString()} residents</span>
                </td>

                <td className="py-3.5 px-4">
                  <span className="font-mono font-bold text-slate-900 dark:text-white block">
                    {p.registeredCitizens?.toLocaleString()}
                  </span>
                  <span className="text-[11px] text-primary-600 dark:text-primary-400 font-semibold">Active Portal App</span>
                </td>

                <td className="py-3.5 px-4">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-emerald-600">{p.resolutionRate}</span>
                      <span className="text-slate-400 font-mono">({p.resolvedComplaints}/{p.totalComplaints})</span>
                    </div>
                    <div className="w-24 h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        className="h-full bg-emerald-500 rounded-full"
                        style={{ width: p.resolutionRate || '85%' }}
                      />
                    </div>
                    <span className="text-[11px] text-slate-400 block">Avg: {p.avgTurnaroundHours}h</span>
                  </div>
                </td>

                <td className="py-3.5 px-4">
                  <p className="text-xs text-slate-900 dark:text-white font-bold truncate max-w-[160px]">
                    Pres: {p.presidentName}
                  </p>
                  <p className="text-xs text-slate-500 truncate max-w-[160px]">
                    Sec: {p.secretaryName}
                  </p>
                </td>

                <td className="py-3.5 px-4 text-right">
                  <button
                    onClick={() => handleOpenEdit(p)}
                    className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-primary-50 dark:hover:bg-primary-950 text-slate-600 dark:text-slate-300 hover:text-primary-600 transition"
                    title="Edit Panchayat"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 5. Add / Edit Panchayat Modal */}
      <Modal
        isOpen={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        title={editingPanchayat ? `Edit ${editingPanchayat.name}` : 'Register New Grama Panchayat / Local Body'}
      >
        <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
          <div className="space-y-1.5">
            <label className="font-bold text-slate-900 dark:text-white">Panchayat / Local Body Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. Barewal Grama Panchayat"
              required
              className="w-full p-2.5 rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#111827] text-slate-900 dark:text-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="font-bold text-slate-900 dark:text-white">Authority Type</label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#111827] text-slate-900 dark:text-white font-semibold"
              >
                <option value="Grama Panchayat">Grama Panchayat</option>
                <option value="Municipality">Municipality</option>
                <option value="Town Committee">Town Committee</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-slate-900 dark:text-white">Mandal / Sub-Division</label>
              <select
                value={formData.mandal}
                onChange={(e) => setFormData({ ...formData, mandal: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#111827] text-slate-900 dark:text-white font-semibold"
              >
                <option value="Ludhiana West">Ludhiana West</option>
                <option value="Ludhiana South">Ludhiana South</option>
                <option value="Ludhiana East">Ludhiana East</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="font-bold text-slate-900 dark:text-white">Total Wards</label>
              <input
                type="number"
                value={formData.totalWards}
                onChange={(e) => setFormData({ ...formData, totalWards: parseInt(e.target.value) || 1 })}
                className="w-full p-2.5 rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#111827] text-slate-900 dark:text-white"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-slate-900 dark:text-white">Population Estimate</label>
              <input
                type="number"
                value={formData.population}
                onChange={(e) => setFormData({ ...formData, population: parseInt(e.target.value) || 1000 })}
                className="w-full p-2.5 rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#111827] text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="font-bold text-slate-900 dark:text-white">Panchayat President (Sarpanch)</label>
              <input
                type="text"
                value={formData.presidentName}
                onChange={(e) => setFormData({ ...formData, presidentName: e.target.value })}
                placeholder="President's full name"
                className="w-full p-2.5 rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#111827] text-slate-900 dark:text-white"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-slate-900 dark:text-white">Panchayat Secretary (PDO / EO)</label>
              <input
                type="text"
                value={formData.secretaryName}
                onChange={(e) => setFormData({ ...formData, secretaryName: e.target.value })}
                placeholder="Secretary's full name"
                className="w-full p-2.5 rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#111827] text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2.5 pt-3 border-t border-slate-100 dark:border-slate-800">
            <Button variant="ghost" size="sm" onClick={() => setAddModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" type="submit">
              {editingPanchayat ? 'Save Changes' : 'Confirm Registration'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
