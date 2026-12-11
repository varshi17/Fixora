import React, { useState, useEffect } from 'react';
import { departmentApi } from '../../api/departmentApi';
import { useAuth } from '../../context/AuthContext';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { formatTimeAgo, formatDate } from '../../utils/formatters';
import {
  Megaphone,
  Plus,
  Trash2,
  Edit2,
  Calendar,
  AlertTriangle,
  Send,
  Building2,
  MapPin,
  Clock,
  Radio,
  Clock4
} from 'lucide-react';
import toast from 'react-hot-toast';

export function LocalAnnouncementsPage() {
  const { user } = useAuth();
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modals
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  // Form State
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('MAINTENANCE');
  const [ward, setWard] = useState(user?.ward || 'Ward 12 - Model Town Market');
  const [publishDate, setPublishDate] = useState(new Date().toISOString().split('T')[0]);
  const [expiryDate, setExpiryDate] = useState(new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0]);
  const [priority, setPriority] = useState('NORMAL');
  const [isScheduled, setIsScheduled] = useState(false);

  const loadAnnouncements = async () => {
    setLoading(true);
    try {
      const data = await departmentApi.getAnnouncements();
      setAnnouncements(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAnnouncements();
  }, []);

  const handleOpenCreate = () => {
    setEditingItem(null);
    setTitle('');
    setContent('');
    setCategory('MAINTENANCE');
    setWard(user?.ward || 'Ward 12 - Model Town Market');
    setPublishDate(new Date().toISOString().split('T')[0]);
    setExpiryDate(new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0]);
    setPriority('NORMAL');
    setIsScheduled(false);
    setCreateModalOpen(true);
  };

  const handleOpenEdit = (item) => {
    setEditingItem(item);
    setTitle(item.title);
    setContent(item.content);
    setCategory(item.category || 'MAINTENANCE');
    setWard(item.ward || user?.ward || 'Ward 12');
    setPublishDate(item.publishDate || new Date().toISOString().split('T')[0]);
    setExpiryDate(item.expiryDate || new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0]);
    setPriority(item.priority || 'NORMAL');
    setIsScheduled(item.isScheduled || false);
    setCreateModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      toast.error('Please enter title and description.');
      return;
    }

    if (editingItem) {
      await departmentApi.updateAnnouncement(editingItem.id, {
        title,
        content,
        category,
        ward,
        publishDate,
        expiryDate,
        priority,
        isScheduled,
        author: user?.name || 'Er. Rajesh Verma'
      });
      toast.success('Announcement updated successfully!');
    } else {
      await departmentApi.createAnnouncement({
        title,
        content,
        category,
        ward,
        publishDate,
        expiryDate,
        priority,
        isScheduled,
        author: user?.name || 'Er. Rajesh Verma'
      });
      toast.success(isScheduled ? 'Announcement scheduled for publication!' : 'Announcement published for ward citizens!');
    }

    setCreateModalOpen(false);
    loadAnnouncements();
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this public notice?')) {
      await departmentApi.deleteAnnouncement(id);
      toast.success('Notice removed.');
      loadAnnouncements();
    }
  };

  return (
    <div className="space-y-6">
      {/* 1. Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <Megaphone className="w-6 h-6 text-primary-600 dark:text-primary-400" />
            <span>Ward Notices & Public Civic Announcements</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Broadcast road closures, water supply interruptions, and sanitation schedules to local residents.
          </p>
        </div>

        <Button
          variant="primary"
          size="sm"
          icon={Plus}
          onClick={handleOpenCreate}
          className="text-xs font-bold"
        >
          Draft New Notice
        </Button>
      </div>

      {/* 2. Announcements Stream */}
      <div className="space-y-4">
        {announcements.map((item) => (
          <Card key={item.id} className="p-5 bg-white dark:bg-[#111827] border-slate-200 dark:border-[#334155] shadow-soft space-y-3">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-center gap-2 flex-wrap">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider ${
                    item.category === 'EMERGENCY'
                      ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 border border-rose-300'
                      : item.category === 'MAINTENANCE'
                      ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border border-amber-300'
                      : 'bg-primary-100 text-primary-800 dark:bg-primary-950/40 dark:text-primary-300 border border-primary-300'
                  }`}
                >
                  {item.category}
                </span>

                <span className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 flex items-center gap-1 font-semibold">
                  <MapPin className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                  <span>{item.ward || 'Ward 12 - Model Town'}</span>
                </span>

                {item.isScheduled && (
                  <span className="px-2.5 py-0.5 rounded-md bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300 text-xs font-bold flex items-center gap-1">
                    <Clock4 className="w-3.5 h-3.5" />
                    <span>Scheduled</span>
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span className="font-mono text-xs">{formatTimeAgo(item.publishedAt)}</span>
                <button
                  onClick={() => handleOpenEdit(item)}
                  className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition"
                  title="Edit Notice"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="p-1 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/40 text-slate-400 hover:text-rose-500 transition"
                  title="Delete Notice"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">{item.title}</h3>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line bg-slate-50 dark:bg-[#080D1A] p-3.5 rounded-2xl border border-slate-100 dark:border-[#334155]">
              {item.content}
            </p>

            <div className="text-xs text-slate-500 pt-2 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 dark:border-[#334155]">
              <span>Author: <strong>{item.author || user?.name || 'Zonal Officer'}</strong></span>
              <div className="flex items-center gap-3 font-mono">
                <span>Publish: {formatDate(item.publishedAt)}</span>
                {item.expiryDate && <span>• Valid till: {item.expiryDate}</span>}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* 3. Create / Edit Announcement Modal */}
      <Modal
        isOpen={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        title={editingItem ? 'Edit Civic Notice' : 'Draft Official Civic Announcement'}
      >
        <form onSubmit={handleSave} className="space-y-4 text-xs text-slate-600 dark:text-slate-300">
          <div className="space-y-1">
            <label className="font-semibold text-slate-900 dark:text-white">Announcement Headline</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Water Supply Maintenance on Sunday 8 Nov"
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-xs"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="font-semibold text-slate-900 dark:text-white">Alert Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-xs font-semibold"
              >
                <option value="MAINTENANCE">Scheduled Maintenance</option>
                <option value="EMERGENCY">Emergency Road / Hazard Alert</option>
                <option value="COMMUNITY">Public Advisory / Sanitation</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-slate-900 dark:text-white">Target Ward / Village</label>
              <input
                type="text"
                value={ward}
                onChange={(e) => setWard(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="font-semibold text-slate-900 dark:text-white">Publication Date</label>
              <input
                type="date"
                value={publishDate}
                onChange={(e) => setPublishDate(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-xs font-mono"
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-slate-900 dark:text-white">Expiry Date</label>
              <input
                type="date"
                value={expiryDate}
                onChange={(e) => setExpiryDate(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-xs font-mono"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="font-semibold text-slate-900 dark:text-white">Detailed Description & Public Instructions</label>
            <textarea
              rows={4}
              required
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="State exact timings, alternative traffic diversions, or tanker helpline numbers..."
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-xs"
            />
          </div>

          <div className="flex items-center gap-2 pt-1">
            <input
              type="checkbox"
              id="scheduleNotice"
              checked={isScheduled}
              onChange={(e) => setIsScheduled(e.target.checked)}
              className="w-4 h-4 rounded text-primary-600 focus:ring-primary-500"
            />
            <label htmlFor="scheduleNotice" className="cursor-pointer font-medium text-slate-700 dark:text-slate-300">
              Schedule announcement for future auto-publication (Demo UI)
            </label>
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-[#334155]">
            <Button variant="ghost" size="sm" onClick={() => setCreateModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" type="submit" icon={Send}>
              {editingItem ? 'Update Notice' : isScheduled ? 'Schedule Notice' : 'Publish Notice'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
