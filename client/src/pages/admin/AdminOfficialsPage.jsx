import React, { useState, useEffect } from 'react';
import { adminApi } from '../../api/adminApi';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Modal } from '../../components/ui/Modal';
import {
  Building2,
  Search,
  Filter,
  Plus,
  Edit2,
  Lock,
  Unlock,
  Key,
  Shield,
  Phone,
  Mail,
  MapPin,
  CheckCircle2,
  XCircle,
  Landmark
} from 'lucide-react';
import toast from 'react-hot-toast';

export function AdminOfficialsPage() {
  const [officials, setOfficials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('ALL');

  // Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [editingOfficial, setEditingOfficial] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'Panchayat Secretary',
    designation: '',
    department: 'Rural Development & Panchayats',
    deptCode: 'RDP',
    panchayat: 'Baddowal Grama Panchayat',
    mandal: 'Ludhiana West',
    district: 'Ludhiana',
    phone: '+91 98111 22334',
    ward: 'Ward 12'
  });

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await adminApi.getOfficials();
      setOfficials(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleOpenAdd = () => {
    setEditingOfficial(null);
    setFormData({
      name: '',
      email: '',
      role: 'Panchayat Secretary',
      designation: 'Panchayat Secretary (Grade I)',
      department: 'Rural Development & Panchayats',
      deptCode: 'RDP',
      panchayat: 'Baddowal Grama Panchayat',
      mandal: 'Ludhiana West',
      district: 'Ludhiana',
      phone: '+91 98111 22334',
      ward: 'Ward 12'
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (off) => {
    setEditingOfficial(off);
    setFormData({
      name: off.name,
      email: off.email,
      role: off.role,
      designation: off.designation,
      department: off.department,
      deptCode: off.deptCode || 'RDP',
      panchayat: off.panchayat || '',
      mandal: off.mandal || 'Ludhiana West',
      district: off.district || 'Ludhiana',
      phone: off.phone || '+91 98111 22334',
      ward: off.ward || 'Ward 12'
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingOfficial) {
        await adminApi.updateOfficial(editingOfficial.id, formData);
        toast.success(`Official profile updated for ${formData.name}`);
      } else {
        await adminApi.addOfficial(formData);
        toast.success(`New official registered: ${formData.name}`);
      }
      setModalOpen(false);
      loadData();
    } catch {
      toast.error('Failed to save official');
    }
  };

  const handleToggle = async (id) => {
    try {
      const updated = await adminApi.toggleOfficialStatus(id);
      setOfficials((prev) => prev.map((o) => (o.id === id ? { ...o, status: updated.status } : o)));
      toast.success(`Official account status changed to ${updated.status}`);
    } catch {
      toast.error('Failed to update status');
    }
  };

  const handleResetPassword = (id, name) => {
    toast.success(`Temporary reset link dispatched to ${name}'s verified government email.`);
  };

  const filtered = officials.filter((off) => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      off.name.toLowerCase().includes(q) ||
      off.department.toLowerCase().includes(q) ||
      (off.panchayat && off.panchayat.toLowerCase().includes(q)) ||
      (off.ward && off.ward.toLowerCase().includes(q));
    const matchesRole = roleFilter === 'ALL' || off.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
            <Building2 className="w-7 h-7 text-primary-600 dark:text-primary-400" />
            <span>Local Government & Department Cadre</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Grama Panchayat Presidents, Secretaries, Ward Members, Municipal Officers, and Field Supervisors.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <Button variant="primary" size="sm" icon={Plus} onClick={handleOpenAdd} className="text-xs sm:text-sm font-bold">
            Register New Official
          </Button>
        </div>
      </div>

      {/* Search and Filters */}
      <Card className="p-4 bg-white dark:bg-[#111827] border-[#E2E8F0] dark:border-[#334155] shadow-soft">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="relative sm:col-span-2">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by officer name, department, Panchayat, or ward..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-900 border border-[#E2E8F0] dark:border-[#334155] rounded-xl text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-primary-500"
            />
          </div>

          <div>
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="w-full p-2 bg-slate-50 dark:bg-slate-900 border border-[#E2E8F0] dark:border-[#334155] rounded-xl text-xs sm:text-sm text-slate-900 dark:text-white font-semibold"
            >
              <option value="ALL">All Cadre Roles</option>
              <option value="Grama Panchayat President">Grama Panchayat President</option>
              <option value="Panchayat Secretary">Panchayat Secretary</option>
              <option value="Ward Member">Ward Member</option>
              <option value="Municipal Officer">Municipal Officer</option>
              <option value="Department Officer">Department Officer</option>
              <option value="Field Supervisor">Field Supervisor</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Officials Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((off) => (
          <Card key={off.id} className="p-5 bg-white dark:bg-[#111827] border-[#E2E8F0] dark:border-[#334155] shadow-soft space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <img
                  src={off.photo || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120'}
                  alt={off.name}
                  className="w-12 h-12 rounded-2xl object-cover border-2 border-primary-500 shadow-sm shrink-0"
                />
                <div className="min-w-0">
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white truncate">{off.name}</h3>
                  <p className="text-xs font-semibold text-primary-600 dark:text-primary-400 truncate">{off.designation}</p>
                  <span className="text-[10px] text-slate-400 font-mono">ID: {off.id}</span>
                </div>
              </div>

              <span
                className={`px-2.5 py-0.5 rounded-full text-xs font-black uppercase tracking-wider shrink-0 ${
                  off.status === 'ACTIVE'
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                    : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 border border-rose-200 dark:border-rose-800'
                }`}
              >
                {off.status || 'ACTIVE'}
              </span>
            </div>

            {/* Jurisdiction & Contact Details */}
            <div className="text-xs sm:text-sm space-y-2 border-t border-slate-100 dark:border-slate-800 pt-3">
              <div className="flex items-center justify-between">
                <span className="text-slate-500">Cadre Role:</span>
                <span className="font-bold text-slate-900 dark:text-white">{off.role}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-slate-500">Department:</span>
                <span className="font-bold text-slate-900 dark:text-white truncate max-w-[180px]">
                  {off.department}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-slate-500">Panchayat / Ward:</span>
                <span className="text-primary-600 dark:text-primary-400 font-semibold truncate max-w-[180px]">
                  {off.panchayat || off.ward}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-slate-500">Mandal & District:</span>
                <span className="text-slate-600 dark:text-slate-300 font-medium">
                  {off.mandal}, {off.district}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-slate-500">Contact Email:</span>
                <span className="font-mono text-xs text-slate-900 dark:text-white truncate max-w-[180px]">
                  {off.email}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-slate-500">Active Workload:</span>
                <span className="font-mono font-bold text-blue-600">{off.assignedTasks || 12} Tasks</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <Button
                variant="outline"
                size="sm"
                icon={Edit2}
                onClick={() => handleOpenEdit(off)}
                className="flex-1 text-xs font-bold"
              >
                Edit
              </Button>

              <Button
                variant="outline"
                size="sm"
                icon={Key}
                onClick={() => handleResetPassword(off.id, off.name)}
                className="text-xs font-bold"
                title="Reset Password"
              >
                Reset
              </Button>

              <Button
                variant={off.status === 'ACTIVE' ? 'ghost' : 'primary'}
                size="sm"
                onClick={() => handleToggle(off.id)}
                className={`text-xs font-bold ${off.status === 'ACTIVE' ? 'text-rose-600 hover:bg-rose-50' : ''}`}
              >
                {off.status === 'ACTIVE' ? 'Suspend' : 'Activate'}
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Add / Edit Official Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingOfficial ? `Edit Officer: ${editingOfficial.name}` : 'Register New Local Government Officer'}
      >
        <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="font-bold text-slate-900 dark:text-white">Officer Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Er. Hardeep Singh"
                required
                className="w-full p-2.5 rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#111827] text-slate-900 dark:text-white"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-slate-900 dark:text-white">Email Address</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="officer@punjab.gov.in"
                required
                className="w-full p-2.5 rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#111827] text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="font-bold text-slate-900 dark:text-white">Cadre Role</label>
              <select
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#111827] text-slate-900 dark:text-white font-semibold"
              >
                <option value="Grama Panchayat President">Grama Panchayat President</option>
                <option value="Panchayat Secretary">Panchayat Secretary</option>
                <option value="Ward Member">Ward Member</option>
                <option value="Municipal Officer">Municipal Officer</option>
                <option value="Department Officer">Department Officer</option>
                <option value="Field Supervisor">Field Supervisor</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-slate-900 dark:text-white">Designation Title</label>
              <input
                type="text"
                value={formData.designation}
                onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                placeholder="e.g. Sub-Divisional Engineer (Zone 3)"
                className="w-full p-2.5 rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#111827] text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="font-bold text-slate-900 dark:text-white">Assigned Department</label>
              <select
                value={formData.deptCode}
                onChange={(e) => {
                  const map = {
                    PWD: 'Public Works Department (PWD)',
                    SWM: 'Sanitation & Solid Waste Management',
                    ELEC: 'Punjab State Power Corp (PSPCL / Electricity)',
                    DRAIN: 'Municipal Drainage & Sewerage Board',
                    WSSB: 'Water Supply & Sanitation Board',
                    RDP: 'Rural Development & Panchayats'
                  };
                  setFormData({ ...formData, deptCode: e.target.value, department: map[e.target.value] || e.target.value });
                }}
                className="w-full p-2.5 rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#111827] text-slate-900 dark:text-white font-semibold"
              >
                <option value="PWD">Public Works Department (PWD)</option>
                <option value="SWM">Sanitation & Solid Waste Management</option>
                <option value="ELEC">Punjab State Power Corp (PSPCL / Electricity)</option>
                <option value="DRAIN">Municipal Drainage & Sewerage Board</option>
                <option value="WSSB">Water Supply & Sanitation Board</option>
                <option value="RDP">Rural Development & Panchayats</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-slate-900 dark:text-white">Assigned Panchayat</label>
              <input
                type="text"
                value={formData.panchayat}
                onChange={(e) => setFormData({ ...formData, panchayat: e.target.value })}
                placeholder="e.g. Baddowal Grama Panchayat"
                className="w-full p-2.5 rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#111827] text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="font-bold text-slate-900 dark:text-white">Assigned Mandal</label>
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

            <div className="space-y-1.5">
              <label className="font-bold text-slate-900 dark:text-white">Assigned Ward</label>
              <input
                type="text"
                value={formData.ward}
                onChange={(e) => setFormData({ ...formData, ward: e.target.value })}
                placeholder="e.g. Ward 12"
                className="w-full p-2.5 rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#111827] text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2.5 pt-3 border-t border-slate-100 dark:border-slate-800">
            <Button variant="ghost" size="sm" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" type="submit">
              {editingOfficial ? 'Save Official Changes' : 'Confirm Registration'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
