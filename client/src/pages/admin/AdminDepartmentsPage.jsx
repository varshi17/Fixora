import React, { useState, useEffect } from 'react';
import { adminApi } from '../../api/adminApi';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import {
  Layers,
  Plus,
  Clock,
  Phone,
  User,
  CheckCircle2,
  AlertTriangle,
  Building2,
  Edit2
} from 'lucide-react';
import toast from 'react-hot-toast';

export function AdminDepartmentsPage() {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);

  // Add / Edit Department Modal
  const [modalOpen, setModalOpen] = useState(false);
  const [editingDept, setEditingDept] = useState(null);
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [head, setHead] = useState('');
  const [phone, setPhone] = useState('+91 161 ');
  const [slaHours, setSlaHours] = useState('24');
  const [desc, setDesc] = useState('');

  const loadDepartments = async () => {
    setLoading(true);
    try {
      const data = await adminApi.getDepartments();
      setDepartments(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDepartments();
  }, []);

  const handleOpenAdd = () => {
    setEditingDept(null);
    setName('');
    setCode('');
    setHead('');
    setPhone('+91 161 2400000');
    setSlaHours('24');
    setDesc('');
    setModalOpen(true);
  };

  const handleOpenEdit = (dept) => {
    setEditingDept(dept);
    setName(dept.name);
    setCode(dept.code);
    setHead(dept.headOfDepartment || '');
    setPhone(dept.contactNumber || '');
    setSlaHours(String(dept.slaHours || 24));
    setDesc(dept.description || '');
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !code.trim()) {
      toast.error('Please fill required fields.');
      return;
    }
    try {
      if (editingDept) {
        await adminApi.updateDepartment(editingDept.id, {
          name,
          code: code.toUpperCase(),
          headOfDepartment: head,
          contactNumber: phone,
          slaHours: parseInt(slaHours) || 24,
          description: desc
        });
        toast.success(`Department ${code} updated!`);
      } else {
        await adminApi.addDepartment({
          name,
          code: code.toUpperCase(),
          headOfDepartment: head,
          contactNumber: phone,
          slaHours: parseInt(slaHours) || 24,
          description: desc
        });
        toast.success(`Department ${code} registered successfully!`);
      }
      setModalOpen(false);
      loadDepartments();
    } catch {
      toast.error('Operation failed.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
            <Layers className="w-7 h-7 text-primary-600 dark:text-primary-400" />
            <span>Municipal Departments & SLA Configuration</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Manage municipal authorities, service level agreements (SLAs), and complaint routing desks.
          </p>
        </div>

        <Button
          variant="primary"
          size="sm"
          icon={Plus}
          onClick={handleOpenAdd}
          className="text-xs sm:text-sm font-bold"
        >
          Add Department
        </Button>
      </div>

      {/* Departments Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {departments.map((dept) => (
          <Card key={dept.id} className="p-5 bg-white dark:bg-[#111827] border-slate-200 dark:border-[#334155] shadow-soft space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <span className="px-2.5 py-0.5 rounded-md bg-primary-50 dark:bg-primary-950/40 text-primary-700 dark:text-primary-300 font-mono text-xs font-bold border border-primary-200 dark:border-primary-800">
                  {dept.code}
                </span>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mt-1.5">{dept.name}</h3>
              </div>
              <button
                onClick={() => handleOpenEdit(dept)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-primary-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                title="Edit Department"
              >
                <Edit2 className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed min-h-[36px]">
              {dept.description}
            </p>

            <div className="text-xs sm:text-sm space-y-2 border-t border-slate-100 dark:border-[#334155] pt-3 text-slate-700 dark:text-slate-300">
              <div className="flex items-center justify-between">
                <span className="text-slate-500 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-slate-400" />
                  <span>Head of Dept:</span>
                </span>
                <span className="font-bold text-slate-900 dark:text-white">{dept.headOfDepartment}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-slate-500 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  <span>SLA Target:</span>
                </span>
                <span className="font-mono font-bold text-amber-500">{dept.slaHours} Hours Max</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-slate-500 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-slate-400" />
                  <span>Control Desk:</span>
                </span>
                <span className="font-mono text-blue-600 dark:text-blue-400">{dept.contactNumber}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-slate-500">Active Grievances:</span>
                <span className="font-mono font-bold text-primary-600 dark:text-primary-400">{dept.activeComplaints || 0} Open</span>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Add / Edit Department Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editingDept ? `Edit ${editingDept.code}` : "Register Municipal Department"}>
        <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
          <div className="grid grid-cols-3 gap-3">
            <div className="col-span-2 space-y-1">
              <label className="font-semibold text-slate-900 dark:text-white">Department Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Horticulture & Parks Board"
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-slate-900 dark:text-white text-xs sm:text-sm"
              />
            </div>
            <div className="space-y-1">
              <label className="font-semibold text-slate-900 dark:text-white">Dept Code</label>
              <input
                type="text"
                required
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="e.g. HORT"
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-slate-900 dark:text-white text-xs sm:text-sm font-mono uppercase"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="font-semibold text-slate-900 dark:text-white">Head of Department (Officer)</label>
              <input
                type="text"
                required
                value={head}
                onChange={(e) => setHead(e.target.value)}
                placeholder="e.g. Dr. Preeti Gill"
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-slate-900 dark:text-white text-xs sm:text-sm"
              />
            </div>
            <div className="space-y-1">
              <label className="font-semibold text-slate-900 dark:text-white">SLA Window (Hours)</label>
              <input
                type="number"
                value={slaHours}
                onChange={(e) => setSlaHours(e.target.value)}
                placeholder="24"
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-slate-900 dark:text-white text-xs sm:text-sm font-mono"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-slate-900 dark:text-white">Emergency Hotline Phone</label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-slate-900 dark:text-white text-xs sm:text-sm font-mono"
            />
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-slate-900 dark:text-white">Jurisdiction Scope & Description</label>
            <textarea
              rows={3}
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              placeholder="Responsible for urban parks, falling trees, and median plantation..."
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-slate-900 dark:text-white text-xs sm:text-sm"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-[#334155]">
            <Button variant="ghost" size="sm" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" type="submit" icon={Building2}>
              {editingDept ? "Save Changes" : "Register Department"}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
