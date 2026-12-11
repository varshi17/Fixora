import React, { useState, useEffect, useMemo } from 'react';
import { userApi } from '../../api/userApi';
import { adminApi } from '../../api/adminApi';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Modal } from '../../components/ui/Modal';
import {
  Users,
  Search,
  Filter,
  UserCheck,
  Shield,
  HardHat,
  User,
  Plus,
  Lock,
  Unlock,
  Building2,
  Mail,
  Phone,
  Download,
  CheckCircle2,
  XCircle,
  Edit2
} from 'lucide-react';
import toast from 'react-hot-toast';

export function AdminUsersPage() {
  const [citizens, setCitizens] = useState([]);
  const [officials, setOfficials] = useState([]);
  const [workers, setWorkers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [roleTab, setRoleTab] = useState('ALL'); // 'ALL' | 'CITIZEN' | 'OFFICIAL' | 'WORKER'
  const [searchQuery, setSearchQuery] = useState('');

  // Add User Modal State
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [newUserData, setNewUserData] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'citizen',
    ward: 'Ward 12 - Model Town Market',
    mandal: 'Ludhiana West',
    district: 'Ludhiana'
  });

  const loadAll = async () => {
    setLoading(true);
    try {
      const [c, o, w] = await Promise.all([
        userApi.getCitizens(),
        userApi.getOfficials(),
        userApi.getWorkers()
      ]);
      setCitizens(c);
      setOfficials(o);
      setWorkers(w);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const combinedUsers = useMemo(() => {
    const list = [];
    citizens.forEach((c) => list.push({ ...c, userType: 'CITIZEN', roleLabel: 'Citizen' }));
    officials.forEach((o) => list.push({ ...o, userType: 'OFFICIAL', roleLabel: o.role || 'Official' }));
    workers.forEach((w) => list.push({ ...w, userType: 'WORKER', roleLabel: w.role || 'Field Worker' }));
    return list;
  }, [citizens, officials, workers]);

  const filteredUsers = useMemo(() => {
    return combinedUsers.filter((u) => {
      if (roleTab !== 'ALL' && u.userType !== roleTab) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          u.name.toLowerCase().includes(q) ||
          (u.email && u.email.toLowerCase().includes(q)) ||
          (u.phone && u.phone.includes(q)) ||
          (u.ward && u.ward.toLowerCase().includes(q))
        );
      }
      return true;
    });
  }, [combinedUsers, roleTab, searchQuery]);

  const handleToggle = async (user) => {
    const typeKey = user.userType === 'CITIZEN' ? 'citizen' : user.userType === 'OFFICIAL' ? 'official' : 'worker';
    const updated = await userApi.toggleUserStatus(typeKey, user.id);
    if (user.userType === 'CITIZEN') {
      setCitizens((prev) => prev.map((c) => (c.id === user.id ? { ...c, status: updated.status } : c)));
    } else if (user.userType === 'OFFICIAL') {
      setOfficials((prev) => prev.map((o) => (o.id === user.id ? { ...o, status: updated.status } : o)));
    } else {
      setWorkers((prev) => prev.map((w) => (w.id === user.id ? { ...w, status: updated.status } : w)));
    }
    toast.success(`User status changed to ${updated.status}`);
  };

  const handleCreateUser = async (e) => {
    e.preventDefault();
    if (!newUserData.name.trim() || !newUserData.email.trim()) {
      toast.error('Please enter name and email');
      return;
    }
    try {
      await adminApi.addUser(newUserData);
      toast.success(`User account created for ${newUserData.name}`);
      setAddModalOpen(false);
      loadAll();
    } catch {
      toast.error('Failed to create user.');
    }
  };

  const handleExportCSV = () => {
    const headers = ['User ID', 'Name', 'Email', 'Phone', 'Role Type', 'Ward/Department', 'Status'];
    const rows = filteredUsers.map((u) => [
      u.id,
      `"${u.name}"`,
      u.email || '',
      u.phone || '',
      u.roleLabel,
      `"${u.ward || u.department || ''}"`,
      u.status || 'ACTIVE'
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Users_Master_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('User directory exported to CSV');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
            <Users className="w-7 h-7 text-primary-600 dark:text-primary-400" />
            <span>Master User & Account Directory</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Total active platform accounts: {citizens.length} Citizens • {officials.length} Municipal Officials • {workers.length} Field Technicians
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap w-full sm:w-auto">
          <Button variant="outline" size="sm" icon={Download} onClick={handleExportCSV} className="w-full sm:w-auto justify-center text-xs sm:text-sm font-bold">
            Export CSV
          </Button>
          <Button variant="primary" size="sm" icon={Plus} onClick={() => setAddModalOpen(true)} className="w-full sm:w-auto justify-center text-xs sm:text-sm font-bold">
            Create User Account
          </Button>
        </div>
      </div>

      {/* Tabs and Search */}
      <Card className="p-4 bg-white dark:bg-[#111827] border-[#E2E8F0] dark:border-[#334155] shadow-soft space-y-3">
        <div className="flex flex-col md:flex-row items-center gap-3">
          {/* Role Tabs */}
          <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-900 p-1 rounded-xl w-full md:w-auto border border-[#E2E8F0] dark:border-[#334155] overflow-x-auto max-w-full">
            {[
              { id: 'ALL', label: `All (${combinedUsers.length})` },
              { id: 'CITIZEN', label: `Citizens (${citizens.length})` },
              { id: 'OFFICIAL', label: `Officials (${officials.length})` },
              { id: 'WORKER', label: `Workers (${workers.length})` }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setRoleTab(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition shrink-0 ${
                  roleTab === tab.id
                    ? 'bg-primary-600 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, email, phone, or ward..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-900 border border-[#E2E8F0] dark:border-[#334155] rounded-xl text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-primary-500"
            />
          </div>
        </div>
      </Card>

      {/* Mobile Users Cards */}
      <div className="md:hidden space-y-3">
        {filteredUsers.map((u) => (
          <div
            key={u.id}
            className="p-4 rounded-2xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#334155] shadow-soft space-y-3"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={u.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}
                  alt={u.name}
                  className="w-12 h-12 rounded-xl object-cover border border-[#E2E8F0] dark:border-[#334155] shrink-0"
                />
                <div className="min-w-0">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-1">{u.name}</h4>
                  <span className="text-[11px] text-slate-400 font-mono">ID: {u.id}</span>
                  <div className="mt-1">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                        u.userType === 'CITIZEN'
                          ? 'bg-primary-100 text-primary-800 dark:bg-primary-950 dark:text-primary-300 border border-primary-200 dark:border-primary-800'
                          : u.userType === 'OFFICIAL'
                          ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300 border border-blue-200 dark:border-blue-800'
                          : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border border-amber-200 dark:border-amber-800'
                      }`}
                    >
                      {u.userType} • {u.roleLabel}
                    </span>
                  </div>
                </div>
              </div>

              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider shrink-0 ${
                  u.status === 'ACTIVE' || u.status === 'AVAILABLE'
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                    : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 border border-rose-200 dark:border-rose-800'
                }`}
              >
                {u.status || 'ACTIVE'}
              </span>
            </div>

            <div className="space-y-1 text-xs text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-900/60 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800">
              <div className="flex items-center justify-between">
                <span className="text-[11px] text-slate-400">Contact:</span>
                <span className="font-semibold text-slate-700 dark:text-slate-300 truncate max-w-[180px]">
                  {u.email || u.phone || 'N/A'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[11px] text-slate-400">Jurisdiction:</span>
                <span className="font-semibold text-slate-700 dark:text-slate-300 truncate max-w-[180px]">
                  {u.ward || u.department || 'Ludhiana Municipal Area'}
                </span>
              </div>
            </div>

            <div className="flex justify-end pt-1">
              <button
                onClick={() => handleToggle(u)}
                className="w-full py-2 px-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold text-xs transition"
              >
                {u.status === 'ACTIVE' || u.status === 'AVAILABLE' ? 'Deactivate Account' : 'Activate Account'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop Users Table */}
      <div className="hidden md:block overflow-x-auto rounded-2xl border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#111827] shadow-soft">
        <table className="w-full min-w-[700px] text-left text-xs sm:text-sm">
          <thead className="bg-slate-50 dark:bg-slate-900 text-slate-500 uppercase tracking-wider text-xs font-bold border-b border-[#E2E8F0] dark:border-[#334155]">
            <tr>
              <th className="py-3.5 px-4">User</th>
              <th className="py-3.5 px-4">Role Tier</th>
              <th className="py-3.5 px-4">Contact Info</th>
              <th className="py-3.5 px-4">Ward / Jurisdiction</th>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium">
            {filteredUsers.map((u) => (
              <tr key={u.id} className="hover:bg-slate-50 dark:hover:bg-slate-900/60 transition">
                <td className="py-3.5 px-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={u.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}
                      alt={u.name}
                      className="w-10 h-10 rounded-xl object-cover border border-[#E2E8F0] dark:border-[#334155] shrink-0"
                    />
                    <div className="min-w-0">
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-1">{u.name}</h4>
                      <span className="text-xs text-slate-400 font-mono">ID: {u.id}</span>
                    </div>
                  </div>
                </td>

                <td className="py-3.5 px-4">
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-black uppercase tracking-wider ${
                      u.userType === 'CITIZEN'
                        ? 'bg-primary-100 text-primary-800 dark:bg-primary-950 dark:text-primary-300 border border-primary-200 dark:border-primary-800'
                        : u.userType === 'OFFICIAL'
                        ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300 border border-blue-200 dark:border-blue-800'
                        : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border border-amber-200 dark:border-amber-800'
                    }`}
                  >
                    {u.userType} • {u.roleLabel}
                  </span>
                </td>

                <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300">
                  <p className="line-clamp-1">{u.email || u.phone || 'N/A'}</p>
                </td>

                <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300">
                  <p>{u.ward || u.department || 'Ludhiana Municipal Area'}</p>
                </td>

                <td className="py-3.5 px-4">
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-black uppercase tracking-wider ${
                      u.status === 'ACTIVE' || u.status === 'AVAILABLE'
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                        : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 border border-rose-200 dark:border-rose-800'
                    }`}
                  >
                    {u.status || 'ACTIVE'}
                  </span>
                </td>

                <td className="py-3.5 px-4 text-right">
                  <button
                    onClick={() => handleToggle(u)}
                    className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold text-xs transition"
                  >
                    {u.status === 'ACTIVE' || u.status === 'AVAILABLE' ? 'Deactivate' : 'Activate'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add User Modal */}
      <Modal
        isOpen={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        title="Create New Platform User Account"
      >
        <form onSubmit={handleCreateUser} className="space-y-4 text-xs sm:text-sm">
          <div className="space-y-1.5">
            <label className="font-bold text-slate-900 dark:text-white">Full Name</label>
            <input
              type="text"
              value={newUserData.name}
              onChange={(e) => setNewUserData({ ...newUserData, name: e.target.value })}
              placeholder="e.g. Jaspreet Singh"
              required
              className="w-full p-2.5 rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#111827] text-slate-900 dark:text-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="font-bold text-slate-900 dark:text-white">Email Address</label>
              <input
                type="email"
                value={newUserData.email}
                onChange={(e) => setNewUserData({ ...newUserData, email: e.target.value })}
                placeholder="user@example.com"
                required
                className="w-full p-2.5 rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#111827] text-slate-900 dark:text-white"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-slate-900 dark:text-white">Phone Number</label>
              <input
                type="text"
                value={newUserData.phone}
                onChange={(e) => setNewUserData({ ...newUserData, phone: e.target.value })}
                placeholder="+91 98765 00000"
                className="w-full p-2.5 rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#111827] text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="font-bold text-slate-900 dark:text-white">Account Role</label>
              <select
                value={newUserData.role}
                onChange={(e) => setNewUserData({ ...newUserData, role: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#111827] text-slate-900 dark:text-white font-semibold"
              >
                <option value="citizen">Citizen</option>
                <option value="local">Local Official</option>
                <option value="admin">Super Admin</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-slate-900 dark:text-white">Assigned Ward / Panchayat</label>
              <input
                type="text"
                value={newUserData.ward}
                onChange={(e) => setNewUserData({ ...newUserData, ward: e.target.value })}
                placeholder="e.g. Ward 12"
                className="w-full p-2.5 rounded-xl border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#111827] text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2.5 pt-3 border-t border-slate-100 dark:border-slate-800">
            <Button variant="ghost" size="sm" onClick={() => setAddModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" type="submit">
              Confirm Account Creation
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
