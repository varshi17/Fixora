import React, { useState, useEffect, useMemo } from 'react';
import { departmentApi } from '../../api/departmentApi';
import { useAuth } from '../../context/AuthContext';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import {
  HardHat,
  Plus,
  Phone,
  CheckCircle2,
  AlertCircle,
  Wrench,
  Search,
  UserCheck,
  Edit2,
  Trash2,
  Eye,
  Star,
  MapPin,
  Clock,
  CheckSquare
} from 'lucide-react';
import toast from 'react-hot-toast';

export function LocalWorkersPage() {
  const { user } = useAuth();
  const [workers, setWorkers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  // Modals
  const [addEditModalOpen, setAddEditModalOpen] = useState(false);
  const [editingWorker, setEditingWorker] = useState(null);
  const [detailModalWorker, setDetailModalWorker] = useState(null);

  // Form State
  const [formName, setFormName] = useState('');
  const [formMobile, setFormMobile] = useState('+91 98');
  const [formDesignation, setFormDesignation] = useState('Road Maintenance Gang Lead');
  const [formDepartment, setFormDepartment] = useState('Public Works Department (PWD)');
  const [formAssignedArea, setFormAssignedArea] = useState('Ward 12 - Model Town Market');
  const [formStatus, setFormStatus] = useState('Available');

  const loadWorkers = async () => {
    setLoading(true);
    try {
      const data = await departmentApi.getWorkers();
      setWorkers(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadWorkers();
  }, []);

  const handleOpenAdd = () => {
    setEditingWorker(null);
    setFormName('');
    setFormMobile('+91 98765 ');
    setFormDesignation('Road Maintenance Technician');
    setFormDepartment(user?.department || 'Public Works Department (PWD)');
    setFormAssignedArea(user?.ward || 'Ward 12 - Model Town Market');
    setFormStatus('Available');
    setAddEditModalOpen(true);
  };

  const handleOpenEdit = (w) => {
    setEditingWorker(w);
    setFormName(w.name);
    setFormMobile(w.mobile);
    setFormDesignation(w.designation);
    setFormDepartment(w.department);
    setFormAssignedArea(w.assignedArea);
    setFormStatus(w.status);
    setAddEditModalOpen(true);
  };

  const handleSaveWorker = async (e) => {
    e.preventDefault();
    if (!formName.trim() || !formMobile.trim()) {
      toast.error('Please enter name and phone number.');
      return;
    }

    if (editingWorker) {
      await departmentApi.updateWorker(editingWorker.id, {
        name: formName,
        mobile: formMobile,
        designation: formDesignation,
        department: formDepartment,
        assignedArea: formAssignedArea,
        status: formStatus
      });
      toast.success(`Worker ${formName} updated!`);
    } else {
      await departmentApi.createWorker({
        name: formName,
        mobile: formMobile,
        designation: formDesignation,
        department: formDepartment,
        assignedArea: formAssignedArea,
        status: formStatus
      });
      toast.success(`New field worker ${formName} enrolled!`);
    }

    setAddEditModalOpen(false);
    loadWorkers();
  };

  const handleToggleStatus = async (worker) => {
    const nextStatus = worker.status === 'Available' ? 'Busy' : worker.status === 'Busy' ? 'On Leave' : 'Available';
    await departmentApi.updateWorker(worker.id, { status: nextStatus });
    toast.success(`${worker.name} status updated to ${nextStatus}`);
    loadWorkers();
  };

  const handleDelete = async (id, name) => {
    if (window.confirm(`Remove ${name} from field staff roster?`)) {
      await departmentApi.deleteWorker(id);
      toast.success('Worker removed.');
      loadWorkers();
    }
  };

  const filteredWorkers = useMemo(() => {
    return workers.filter((w) => {
      if (statusFilter !== 'ALL' && w.status !== statusFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          w.name.toLowerCase().includes(q) ||
          w.designation.toLowerCase().includes(q) ||
          w.assignedArea.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [workers, statusFilter, searchQuery]);

  // Statistics
  const totalCount = workers.length;
  const availableCount = workers.filter((w) => w.status === 'Available').length;
  const busyCount = workers.filter((w) => w.status === 'Busy').length;
  const onLeaveCount = workers.filter((w) => w.status === 'On Leave').length;
  const totalTasksCompleted = workers.reduce((sum, w) => sum + (w.taskCompletionCount || 0), 0);

  return (
    <div className="space-y-6">
      {/* 1. Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <HardHat className="w-6 h-6 text-primary-600 dark:text-primary-400" />
            <span>Field Worker & Crew Management</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Coordinate municipal gang workers, linemen, sanitation staff, and plumbers.
          </p>
        </div>

        <Button
          variant="primary"
          size="sm"
          icon={Plus}
          onClick={handleOpenAdd}
          className="w-full sm:w-auto text-xs font-bold justify-center"
        >
          Enroll Field Worker
        </Button>
      </div>

      {/* 2. Worker Statistics Summary Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        <div className="p-3.5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-[#334155] shadow-soft">
          <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block">Total Staff</span>
          <p className="text-2xl font-black text-slate-900 dark:text-white font-mono mt-0.5">{totalCount}</p>
        </div>
        <div className="p-3.5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-[#334155] shadow-soft">
          <span className="text-[10px] font-black uppercase tracking-wider text-emerald-600 block">Available</span>
          <p className="text-2xl font-black text-emerald-600 font-mono mt-0.5">{availableCount}</p>
        </div>
        <div className="p-3.5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-[#334155] shadow-soft">
          <span className="text-[10px] font-black uppercase tracking-wider text-amber-500 block">Busy On-Site</span>
          <p className="text-2xl font-black text-amber-500 font-mono mt-0.5">{busyCount}</p>
        </div>
        <div className="p-3.5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-[#334155] shadow-soft">
          <span className="text-[10px] font-black uppercase tracking-wider text-rose-500 block">On Leave</span>
          <p className="text-2xl font-black text-rose-500 font-mono mt-0.5">{onLeaveCount}</p>
        </div>
        <div className="p-3.5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-[#334155] shadow-soft col-span-2 sm:col-span-1">
          <span className="text-[10px] font-black uppercase tracking-wider text-primary-600 dark:text-primary-400 block">Tasks Completed</span>
          <p className="text-2xl font-black text-primary-600 dark:text-primary-400 font-mono mt-0.5">{totalTasksCompleted}</p>
        </div>
      </div>

      {/* 3. Search and Filters */}
      <Card className="p-4 bg-white dark:bg-[#111827] border-slate-200 dark:border-[#334155] space-y-3 shadow-soft">
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by worker name, designation, or assigned ward..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-[#080D1A] border border-slate-200 dark:border-[#334155] rounded-xl text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-primary-500"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 bg-slate-50 dark:bg-[#080D1A] border border-slate-200 dark:border-[#334155] rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 w-full sm:w-auto"
            >
              <option value="ALL">All Statuses</option>
              <option value="Available">Available</option>
              <option value="Busy">Busy (Active Task)</option>
              <option value="On Leave">On Leave</option>
            </select>
          </div>
        </div>
      </Card>

      {/* 4. Worker Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredWorkers.map((worker) => (
          <Card key={worker.id} className="p-5 bg-white dark:bg-[#111827] border-slate-200 dark:border-[#334155] shadow-soft space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <img
                  src={worker.photo}
                  alt={worker.name}
                  className="w-14 h-14 rounded-2xl object-cover border-2 border-primary-500 shadow-xs"
                />
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">{worker.name}</h3>
                  <p className="text-xs sm:text-sm text-primary-600 dark:text-primary-400 font-semibold">{worker.designation}</p>
                  <span className="text-xs text-slate-400 font-mono">ID: {worker.id}</span>
                </div>
              </div>

              <button
                onClick={() => handleToggleStatus(worker)}
                className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider transition ${
                  worker.status === 'Available'
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-300'
                    : worker.status === 'Busy'
                    ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border border-amber-300'
                    : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 border border-rose-300'
                }`}
                title="Click to toggle availability"
              >
                {worker.status}
              </button>
            </div>

            <div className="text-xs space-y-2 border-t border-slate-100 dark:border-[#334155] pt-3 text-slate-600 dark:text-slate-300">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Department:</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200 truncate max-w-[170px]">{worker.department}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Assigned Ward:</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">{worker.assignedArea}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Contact Number:</span>
                <a href={`tel:${worker.mobile}`} className="font-mono text-primary-600 dark:text-primary-400 font-bold hover:underline flex items-center gap-1">
                  <Phone className="w-3 h-3" />
                  <span>{worker.mobile}</span>
                </a>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Current Workload:</span>
                <span className="font-mono font-bold text-amber-500">{worker.currentWorkload || 0} active work orders</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Completed Fixes:</span>
                <span className="font-mono font-bold text-emerald-600">{worker.taskCompletionCount || 0} tasks</span>
              </div>
            </div>

            {/* Card Action Buttons */}
            <div className="flex items-center gap-2 pt-2 border-t border-slate-100 dark:border-[#334155]">
              <button
                onClick={() => setDetailModalWorker(worker)}
                className="flex-1 py-1.5 px-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold text-xs transition flex items-center justify-center gap-1"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Details</span>
              </button>

              <button
                onClick={() => handleOpenEdit(worker)}
                className="p-1.5 rounded-xl border border-slate-200 dark:border-[#334155] hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition"
                title="Edit Worker Profile"
              >
                <Edit2 className="w-4 h-4" />
              </button>

              <button
                onClick={() => handleDelete(worker.id, worker.name)}
                className="p-1.5 rounded-xl border border-slate-200 dark:border-[#334155] hover:bg-rose-50 dark:hover:bg-rose-950/40 text-slate-400 hover:text-rose-500 transition"
                title="Remove Worker"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </Card>
        ))}
      </div>

      {/* 5. Add / Edit Worker Modal */}
      <Modal
        isOpen={addEditModalOpen}
        onClose={() => setAddEditModalOpen(false)}
        title={editingWorker ? `Edit Worker: ${editingWorker.name}` : 'Enroll New Field Worker'}
      >
        <form onSubmit={handleSaveWorker} className="space-y-4 text-xs text-slate-600 dark:text-slate-300">
          <div className="space-y-1">
            <label className="font-semibold text-slate-900 dark:text-white">Full Name</label>
            <input
              type="text"
              required
              value={formName}
              onChange={(e) => setFormName(e.target.value)}
              placeholder="e.g. Jaswinder Singh"
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-xs"
            />
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-slate-900 dark:text-white">Mobile Contact Number</label>
            <input
              type="text"
              required
              value={formMobile}
              onChange={(e) => setFormMobile(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-xs font-mono"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="font-semibold text-slate-900 dark:text-white">Designation / Role</label>
              <input
                type="text"
                value={formDesignation}
                onChange={(e) => setFormDesignation(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-xs"
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-slate-900 dark:text-white">Availability Status</label>
              <select
                value={formStatus}
                onChange={(e) => setFormStatus(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-xs font-bold"
              >
                <option value="Available">Available</option>
                <option value="Busy">Busy</option>
                <option value="On Leave">On Leave</option>
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-slate-900 dark:text-white">Department</label>
            <input
              type="text"
              value={formDepartment}
              onChange={(e) => setFormDepartment(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-xs"
            />
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-slate-900 dark:text-white">Assigned Ward Area</label>
            <input
              type="text"
              value={formAssignedArea}
              onChange={(e) => setFormAssignedArea(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-xs"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-[#334155]">
            <Button variant="ghost" size="sm" onClick={() => setAddEditModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" type="submit" icon={UserCheck}>
              {editingWorker ? 'Update Staff Record' : 'Enroll Worker'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* 6. View Details Modal */}
      <Modal
        isOpen={!!detailModalWorker}
        onClose={() => setDetailModalWorker(null)}
        title="Field Technician Service Record"
      >
        {detailModalWorker && (
          <div className="space-y-4 text-xs text-slate-600 dark:text-slate-300">
            <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-[#080D1A] border border-slate-200 dark:border-[#334155]">
              <img
                src={detailModalWorker.photo}
                alt={detailModalWorker.name}
                className="w-16 h-16 rounded-2xl object-cover border-2 border-primary-500 shadow-sm"
              />
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">{detailModalWorker.name}</h3>
                <p className="text-primary-600 dark:text-primary-400 font-semibold">{detailModalWorker.designation}</p>
                <p className="text-slate-400 font-mono text-[11px]">ID: {detailModalWorker.id} • Enrolled {detailModalWorker.joinedDate}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#080D1A] border border-slate-200 dark:border-[#334155]">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Completed Fixes</span>
                <span className="text-lg font-bold font-mono text-emerald-600 mt-1 block">
                  {detailModalWorker.taskCompletionCount || 0}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#080D1A] border border-slate-200 dark:border-[#334155]">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Quality Rating</span>
                <span className="text-lg font-bold font-mono text-amber-500 mt-1 block flex items-center gap-1">
                  <Star className="w-4 h-4 fill-amber-500" />
                  <span>{detailModalWorker.rating || 4.8} / 5.0</span>
                </span>
              </div>
            </div>

            <div className="space-y-1.5 p-3 rounded-xl bg-slate-50 dark:bg-[#080D1A] border border-slate-200 dark:border-[#334155]">
              <span className="font-bold text-slate-900 dark:text-white block">Assigned Geographic Jurisdiction</span>
              <p>{detailModalWorker.assignedArea} • {detailModalWorker.department}</p>
              <p className="text-primary-600 dark:text-primary-400 font-mono font-bold mt-1">Mobile: {detailModalWorker.mobile}</p>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-[#334155]">
              <Button variant="primary" size="sm" onClick={() => setDetailModalWorker(null)}>
                Close Record
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
