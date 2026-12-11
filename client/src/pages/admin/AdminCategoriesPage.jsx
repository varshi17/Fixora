import React, { useState, useEffect } from 'react';
import { adminApi } from '../../api/adminApi';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Modal } from '../../components/ui/Modal';
import {
  Tags,
  Clock,
  Building2,
  AlertTriangle,
  Plus,
  Save,
  CheckCircle2,
  Trash2,
  Edit2
} from 'lucide-react';
import toast from 'react-hot-toast';

export function AdminCategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCat, setEditingCat] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    deptCode: 'PWD',
    department: 'Public Works Department (PWD)',
    defaultPriority: 'HIGH',
    slaHours: 24,
    severityRules: ''
  });

  const loadCategories = async () => {
    setLoading(true);
    try {
      const data = await adminApi.getCategories();
      setCategories(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const handleOpenAdd = () => {
    setEditingCat(null);
    setFormData({
      name: '',
      deptCode: 'PWD',
      department: 'Public Works Department (PWD)',
      defaultPriority: 'HIGH',
      slaHours: 24,
      severityRules: 'P0 if active physical danger; P1 on major road.'
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (cat) => {
    setEditingCat(cat);
    setFormData({
      name: cat.name,
      deptCode: cat.deptCode,
      department: cat.department,
      defaultPriority: cat.defaultPriority || 'HIGH',
      slaHours: cat.slaHours || 24,
      severityRules: cat.severityRules || ''
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      toast.error('Please enter category title');
      return;
    }
    try {
      if (editingCat) {
        await adminApi.updateCategory(editingCat.id, formData);
        toast.success(`Updated category ${formData.name}`);
      } else {
        await adminApi.addCategory(formData);
        toast.success(`Registered new category ${formData.name}`);
      }
      setModalOpen(false);
      loadCategories();
    } catch {
      toast.error('Operation failed.');
    }
  };

  const handleDelete = async (id, name) => {
    if (confirm(`Delete complaint category "${name}"?`)) {
      await adminApi.deleteCategory(id);
      toast.success(`Category ${name} deleted.`);
      loadCategories();
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
            <Tags className="w-7 h-7 text-primary-600 dark:text-primary-400" />
            <span>Grievance Categories & SLA Configuration</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Configure automated AI classification labels, designated departments, and mandatory SLA turnaround hours.
          </p>
        </div>

        <Button
          variant="primary"
          size="sm"
          icon={Plus}
          onClick={handleOpenAdd}
          className="text-xs sm:text-sm font-bold"
        >
          Add New Category
        </Button>
      </div>

      {/* Grid of Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {categories.map((cat) => (
          <Card key={cat.id} className="p-5 bg-white dark:bg-[#111827] border-slate-200 dark:border-[#334155] shadow-soft space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-primary-600 dark:text-primary-400 font-mono">
                  {cat.deptCode}
                </span>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mt-1">{cat.name}</h3>
              </div>
              <Badge priority={cat.defaultPriority || 'HIGH'} size="xs" />
            </div>

            <div className="text-xs sm:text-sm space-y-2 border-t border-slate-100 dark:border-[#334155] pt-3 text-slate-700 dark:text-slate-300">
              <div className="flex items-center justify-between">
                <span className="text-slate-500">Auto-Routed Authority:</span>
                <span className="font-semibold text-slate-900 dark:text-white truncate max-w-[170px]">{cat.department}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-slate-500 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  <span>SLA Delivery Window:</span>
                </span>
                <span className="font-mono text-amber-500 font-bold">{cat.slaHours || 24} Hours</span>
              </div>

              <div className="pt-1">
                <span className="text-slate-500 block text-xs font-semibold">Severity & Triage Rules:</span>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 line-clamp-2">
                  {cat.severityRules || 'Standard municipal resolution workflow.'}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-[#334155] text-xs">
              <span className="text-slate-400 font-mono">
                {cat.totalReported || 0} Reported • {cat.activeComplaints || 0} Active
              </span>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => handleOpenEdit(cat)}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-primary-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                  title="Edit Category"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(cat.id, cat.name)}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                  title="Delete Category"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Add / Edit Category Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingCat ? `Edit Category: ${editingCat.name}` : 'Register Grievance Classification Category'}
      >
        <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
          <div className="space-y-1.5">
            <label className="font-bold text-slate-900 dark:text-white">Category Title</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. Roads and Potholes"
              required
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-slate-900 dark:text-white"
            />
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
                    ELEC: 'Punjab State Power Corp (Electricity Board)',
                    DRAIN: 'Municipal Drainage & Sewerage Board',
                    WSSB: 'Water Supply & Sanitation Board'
                  };
                  setFormData({ ...formData, deptCode: e.target.value, department: map[e.target.value] || e.target.value });
                }}
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-slate-900 dark:text-white font-semibold"
              >
                <option value="PWD">Public Works Department (PWD)</option>
                <option value="SWM">Sanitation & Solid Waste Management</option>
                <option value="ELEC">Punjab State Power Corp (Electricity Board)</option>
                <option value="DRAIN">Municipal Drainage & Sewerage Board</option>
                <option value="WSSB">Water Supply & Sanitation Board</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-slate-900 dark:text-white">Default Priority Tier</label>
              <select
                value={formData.defaultPriority}
                onChange={(e) => setFormData({ ...formData, defaultPriority: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-slate-900 dark:text-white font-semibold"
              >
                <option value="CRITICAL">CRITICAL (P0)</option>
                <option value="HIGH">HIGH (P1)</option>
                <option value="MEDIUM">MEDIUM (P2)</option>
                <option value="LOW">LOW (P3)</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="font-bold text-slate-900 dark:text-white">Mandatory SLA Window (Hours)</label>
            <input
              type="number"
              value={formData.slaHours}
              onChange={(e) => setFormData({ ...formData, slaHours: parseInt(e.target.value) || 24 })}
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-slate-900 dark:text-white font-mono"
            />
          </div>

          <div className="space-y-1.5">
            <label className="font-bold text-slate-900 dark:text-white">Severity Rules & Auto-Escalation Guidelines</label>
            <textarea
              rows={3}
              value={formData.severityRules}
              onChange={(e) => setFormData({ ...formData, severityRules: e.target.value })}
              placeholder="State when a report is automatically classified as P0 Critical..."
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-slate-900 dark:text-white"
            />
          </div>

          <div className="flex justify-end gap-2.5 pt-3 border-t border-slate-100 dark:border-[#334155]">
            <Button variant="ghost" size="sm" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" type="submit">
              {editingCat ? 'Save Changes' : 'Register Category'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
