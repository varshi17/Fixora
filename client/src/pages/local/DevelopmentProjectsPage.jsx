import React, { useState, useEffect } from 'react';
import { panchayatApi } from '../../api/panchayatApi';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import {
  FolderKanban,
  Plus,
  Search,
  Filter,
  Calendar,
  Building2,
  DollarSign,
  UserCheck,
  CheckCircle2,
  Clock,
  AlertTriangle,
  FileEdit,
  Trash2,
  ExternalLink,
  Upload,
  X,
  Sparkles,
  TrendingUp,
  MapPin
} from 'lucide-react';
import toast from 'react-hot-toast';

export function DevelopmentProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Modals
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);

  // Add/Edit Form State
  const [formData, setFormData] = useState({
    title: '',
    category: 'ROADS',
    ward: 'Ward 1 - Gurdwara Sahib & North Basti',
    budgetLakhs: 10,
    department: 'Public Works Department (PWD)',
    status: 'PROPOSED',
    progressPercentage: 0,
    startDate: '',
    expectedCompletionDate: '',
    inCharge: 'Er. Rajesh Verma',
    contractor: '',
    description: '',
    photo: 'https://images.unsplash.com/photo-1541888946425-d0fbb186c5f8?w=600'
  });

  const loadProjects = async () => {
    try {
      setLoading(true);
      const data = await panchayatApi.getProjects(statusFilter);
      setProjects(data);
    } catch (err) {
      console.error(err);
      toast.error('Failed to load development projects');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProjects();
  }, [statusFilter]);

  const filteredProjects = projects.filter((p) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      p.title?.toLowerCase().includes(q) ||
      p.ward?.toLowerCase().includes(q) ||
      p.department?.toLowerCase().includes(q) ||
      p.inCharge?.toLowerCase().includes(q)
    );
  });

  // KPI calculations
  const totalBudget = projects.reduce((acc, p) => acc + (Number(p.budgetLakhs) || 0), 0);
  const completedCount = projects.filter((p) => p.status === 'COMPLETED').length;
  const inProgressCount = projects.filter((p) => p.status === 'IN_PROGRESS').length;
  const approvedCount = projects.filter((p) => p.status === 'APPROVED').length;

  const handleOpenAdd = () => {
    setFormData({
      title: '',
      category: 'ROADS',
      ward: 'Ward 1 - Gurdwara Sahib & North Basti',
      budgetLakhs: 10,
      department: 'Public Works Department (PWD)',
      status: 'PROPOSED',
      progressPercentage: 0,
      startDate: new Date().toISOString().split('T')[0],
      expectedCompletionDate: '2026-12-31',
      inCharge: 'Er. Rajesh Verma',
      contractor: 'Baddowal Local Cooperative',
      description: '',
      photo: 'https://images.unsplash.com/photo-1541888946425-d0fbb186c5f8?w=600'
    });
    setIsAddModalOpen(true);
  };

  const handleOpenEdit = (project) => {
    setActiveProject(project);
    setFormData({
      title: project.title,
      category: project.category,
      ward: project.ward,
      budgetLakhs: project.budgetLakhs,
      department: project.department,
      status: project.status,
      progressPercentage: project.progressPercentage,
      startDate: project.startDate,
      expectedCompletionDate: project.expectedCompletionDate,
      inCharge: project.inCharge,
      contractor: project.contractor || '',
      description: project.description || '',
      photo: project.photo || 'https://images.unsplash.com/photo-1541888946425-d0fbb186c5f8?w=600'
    });
    setIsEditModalOpen(true);
  };

  const handleSaveAdd = async (e) => {
    e.preventDefault();
    if (!formData.title) return toast.error('Please enter project title');
    try {
      await panchayatApi.createProject(formData);
      toast.success('Panchayat development project added successfully!');
      setIsAddModalOpen(false);
      loadProjects();
    } catch (err) {
      toast.error('Failed to create project');
    }
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    try {
      await panchayatApi.updateProject(activeProject.id, formData);
      toast.success('Project details and progress updated!');
      setIsEditModalOpen(false);
      setActiveProject(null);
      loadProjects();
    } catch (err) {
      toast.error('Failed to update project');
    }
  };

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Are you sure you want to delete "${title}"?`)) return;
    try {
      await panchayatApi.deleteProject(id);
      toast.success('Project deleted from register');
      loadProjects();
    } catch (err) {
      toast.error('Failed to delete project');
    }
  };

  const handleMarkCompleted = async (project) => {
    try {
      await panchayatApi.updateProject(project.id, {
        status: 'COMPLETED',
        progressPercentage: 100
      });
      toast.success(`Marked "${project.title}" as COMPLETED!`);
      loadProjects();
    } catch (err) {
      toast.error('Failed to update project status');
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'COMPLETED':
        return <Badge variant="success">Completed</Badge>;
      case 'IN_PROGRESS':
        return <Badge variant="primary">In Progress</Badge>;
      case 'APPROVED':
        return <Badge variant="info">Approved</Badge>;
      case 'DELAYED':
        return <Badge variant="danger">Delayed</Badge>;
      default:
        return <Badge variant="neutral">Proposed</Badge>;
    }
  };

  return (
    <div className="w-full space-y-6 pb-12">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-primary-600 text-white">
              <FolderKanban className="w-5 h-5" />
            </span>
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                Panchayat Development Projects
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Planning, funding allocation, contractor oversight, and real-time execution tracking
              </p>
            </div>
          </div>
        </div>

        <Button
          variant="primary"
          icon={Plus}
          onClick={handleOpenAdd}
          className="font-bold text-xs shadow-sm self-start sm:self-auto"
        >
          Add Development Project
        </Button>
      </div>

      {/* KPI Overview Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4 space-y-1">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Sanctioned Budget</span>
          <div className="flex items-center justify-between">
            <span className="text-2xl font-black font-mono text-primary-600 dark:text-primary-400">₹{totalBudget.toFixed(1)} L</span>
            <DollarSign className="w-6 h-6 text-primary-500/30" />
          </div>
          <p className="text-[11px] text-slate-400">{projects.length} Total Projects</p>
        </Card>

        <Card className="p-4 space-y-1">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Active Execution</span>
          <div className="flex items-center justify-between">
            <span className="text-2xl font-black font-mono text-blue-600">{inProgressCount}</span>
            <Clock className="w-6 h-6 text-blue-500/30" />
          </div>
          <p className="text-[11px] text-slate-400">On ground in various wards</p>
        </Card>

        <Card className="p-4 space-y-1">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Approved & Tendered</span>
          <div className="flex items-center justify-between">
            <span className="text-2xl font-black font-mono text-amber-600">{approvedCount}</span>
            <TrendingUp className="w-6 h-6 text-amber-500/30" />
          </div>
          <p className="text-[11px] text-slate-400">Ready for ground rollout</p>
        </Card>

        <Card className="p-4 space-y-1">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Delivered & Verified</span>
          <div className="flex items-center justify-between">
            <span className="text-2xl font-black font-mono text-emerald-600">{completedCount}</span>
            <CheckCircle2 className="w-6 h-6 text-emerald-500/30" />
          </div>
          <p className="text-[11px] text-slate-400">100% finished projects</p>
        </Card>
      </div>

      {/* Filter and Search Bar */}
      <Card className="p-4">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          {/* Status Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
            {['ALL', 'IN_PROGRESS', 'APPROVED', 'PROPOSED', 'COMPLETED'].map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition ${
                  statusFilter === status
                    ? 'bg-primary-600 text-white shadow-xs'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {status.replace('_', ' ')}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search project title, ward, dept..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-slate-200 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-xs focus:ring-2 focus:ring-primary-500 outline-hidden"
            />
          </div>
        </div>
      </Card>

      {/* Project Cards Grid */}
      {loading ? (
        <div className="flex items-center justify-center min-h-[300px]">
          <div className="w-8 h-8 border-3 border-primary-600 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : filteredProjects.length === 0 ? (
        <Card className="p-12 text-center space-y-3">
          <FolderKanban className="w-12 h-12 text-slate-400 mx-auto" />
          <h3 className="text-base font-bold text-slate-700 dark:text-slate-300">No Development Projects Found</h3>
          <p className="text-xs text-slate-500">No projects match the selected status or query filter.</p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredProjects.map((project) => (
            <Card key={project.id} className="p-0 overflow-hidden flex flex-col hover:border-primary-500 transition shadow-xs group">
              {/* Photo & Progress Badge */}
              <div className="relative h-44 w-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                <img
                  src={project.photo}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md text-white font-mono font-bold text-xs">
                    {project.id}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-primary-600/90 backdrop-blur-md text-white font-black text-xs uppercase tracking-wider">
                    {project.category}
                  </span>
                </div>
                <div className="absolute top-3 right-3">
                  {getStatusBadge(project.status)}
                </div>
                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-white">
                  <div>
                    <span className="text-xs font-bold text-primary-300 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{project.ward}</span>
                    </span>
                    <span className="text-xs font-semibold block text-slate-200">
                      Dept: {project.department}
                    </span>
                  </div>
                  <span className="text-lg font-black font-mono text-emerald-300">
                    ₹{project.budgetLakhs} L
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="text-base font-bold text-slate-900 dark:text-white line-clamp-2">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Progress Bar */}
                <div className="space-y-1.5 bg-slate-50 dark:bg-[#080D1A] p-3.5 rounded-xl border border-slate-100 dark:border-[#334155]">
                  <div className="flex items-center justify-between text-xs sm:text-sm font-bold">
                    <span className="text-slate-500">Execution Progress</span>
                    <span className="font-mono text-primary-600 dark:text-primary-400">
                      {project.progressPercentage}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-700 h-2.5 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        project.progressPercentage === 100
                          ? 'bg-emerald-500'
                          : project.progressPercentage > 50
                          ? 'bg-primary-500'
                          : 'bg-amber-500'
                      }`}
                      style={{ width: `${project.progressPercentage}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
                    <span>Start: {project.startDate}</span>
                    <span>Target: {project.expectedCompletionDate}</span>
                  </div>
                </div>

                {/* In Charge & Contractor */}
                <div className="text-xs text-slate-500 space-y-1 border-t border-slate-100 dark:border-[#334155] pt-2.5">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Officer In-Charge:</span>
                    <span className="font-bold text-slate-700 dark:text-slate-300">{project.inCharge}</span>
                  </div>
                  {project.contractor && (
                    <div className="flex justify-between">
                      <span className="text-slate-400">Agency / Contractor:</span>
                      <span className="font-semibold text-slate-600 dark:text-slate-400">{project.contractor}</span>
                    </div>
                  )}
                </div>

                {/* Actions Footer */}
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-[#334155]">
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleOpenEdit(project)}
                      className="p-1.5 rounded-lg text-slate-600 hover:text-primary-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                      title="Edit project & progress"
                    >
                      <FileEdit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(project.id, project.title)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition"
                      title="Delete project"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {project.status !== 'COMPLETED' ? (
                    <Button
                      size="sm"
                      variant="outline"
                      icon={CheckCircle2}
                      onClick={() => handleMarkCompleted(project)}
                      className="text-xs font-bold text-emerald-600 border-emerald-300 dark:border-emerald-800 hover:bg-emerald-50 dark:hover:bg-emerald-950"
                    >
                      Mark Completed
                    </Button>
                  ) : (
                    <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Verified Fix</span>
                    </span>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Add Project Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="w-full max-w-2xl bg-white dark:bg-[#111827] rounded-3xl p-6 shadow-2xl border border-slate-200 dark:border-[#334155] space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-[#334155] pb-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <FolderKanban className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                <span>Sanction New Village Development Project</span>
              </h3>
              <button onClick={() => setIsAddModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveAdd} className="space-y-4 text-xs">
              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Project Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Solar Streetlight Installation along Main Canal Road"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-xs focus:ring-2 focus:ring-primary-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-xs"
                  >
                    <option value="ROADS">Village Road Development</option>
                    <option value="DRAINAGE">Drainage Construction</option>
                    <option value="STREETLIGHT">Streetlight Installation</option>
                    <option value="WATER_SUPPLY">Drinking Water Facilities</option>
                    <option value="SANITATION">Public Sanitation</option>
                    <option value="COMMUNITY_INFRA">Community Infrastructure</option>
                  </select>
                </div>

                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Assigned Ward</label>
                  <input
                    type="text"
                    value={formData.ward}
                    onChange={(e) => setFormData({ ...formData, ward: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Budget (₹ Lakhs) *</label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    required
                    value={formData.budgetLakhs}
                    onChange={(e) => setFormData({ ...formData, budgetLakhs: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-xs font-mono"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Initial Status</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-xs"
                  >
                    <option value="PROPOSED">Proposed</option>
                    <option value="APPROVED">Approved</option>
                    <option value="IN_PROGRESS">In Progress</option>
                  </select>
                </div>

                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Progress %</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={formData.progressPercentage}
                    onChange={(e) => setFormData({ ...formData, progressPercentage: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-xs font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Responsible Dept</label>
                  <input
                    type="text"
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-xs"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Officer In-Charge</label>
                  <input
                    type="text"
                    value={formData.inCharge}
                    onChange={(e) => setFormData({ ...formData, inCharge: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Start Date</label>
                  <input
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-xs"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Expected Completion</label>
                  <input
                    type="date"
                    value={formData.expectedCompletionDate}
                    onChange={(e) => setFormData({ ...formData, expectedCompletionDate: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Contractor / Agency</label>
                <input
                  type="text"
                  placeholder="e.g. Apex Infra Projects or Local Sabha"
                  value={formData.contractor}
                  onChange={(e) => setFormData({ ...formData, contractor: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-xs"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Project Description & Scope</label>
                <textarea
                  rows="3"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Detailed engineering scope, beneficiaries, milestone plan..."
                  className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-xs"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-200 dark:border-[#334155]">
                <Button type="button" variant="outline" size="sm" onClick={() => setIsAddModalOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary" size="sm">
                  Sanction & Register Project
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit / Update Progress Modal */}
      {isEditModalOpen && activeProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="w-full max-w-xl bg-white dark:bg-[#111827] rounded-3xl p-6 shadow-2xl border border-slate-200 dark:border-[#334155] space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-[#334155] pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Update Progress: {activeProject.id}
                </h3>
                <p className="text-xs text-slate-500">{activeProject.title}</p>
              </div>
              <button onClick={() => setIsEditModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="space-y-4 text-xs">
              {/* Progress Slider */}
              <div className="p-4 rounded-2xl bg-primary-50 dark:bg-primary-950/40 border border-primary-200 dark:border-primary-800 space-y-2">
                <div className="flex items-center justify-between font-bold">
                  <span className="text-slate-700 dark:text-slate-300">Completion Percentage:</span>
                  <span className="text-lg font-mono text-primary-600 dark:text-primary-400">{formData.progressPercentage}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={formData.progressPercentage}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setFormData({
                      ...formData,
                      progressPercentage: val,
                      status: val === 100 ? 'COMPLETED' : val > 0 ? 'IN_PROGRESS' : formData.status
                    });
                  }}
                  className="w-full accent-primary-600 cursor-pointer"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Project Status</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-xs"
                  >
                    <option value="PROPOSED">Proposed</option>
                    <option value="APPROVED">Approved</option>
                    <option value="IN_PROGRESS">In Progress</option>
                    <option value="DELAYED">Delayed</option>
                    <option value="COMPLETED">Completed</option>
                  </select>
                </div>

                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Budget (₹ Lakhs)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={formData.budgetLakhs}
                    onChange={(e) => setFormData({ ...formData, budgetLakhs: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-xs font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Expected Completion</label>
                  <input
                    type="date"
                    value={formData.expectedCompletionDate}
                    onChange={(e) => setFormData({ ...formData, expectedCompletionDate: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-xs"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Officer In-Charge</label>
                  <input
                    type="text"
                    value={formData.inCharge}
                    onChange={(e) => setFormData({ ...formData, inCharge: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Inspection Notes / Progress Remarks</label>
                <textarea
                  rows="3"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-xs"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-200 dark:border-[#334155]">
                <Button type="button" variant="outline" size="sm" onClick={() => setIsEditModalOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary" size="sm">
                  Save Progress Update
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
