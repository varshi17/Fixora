import React, { useState, useEffect } from 'react';
import { adminApi } from '../../api/adminApi';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { formatTimeAgo, formatDate } from '../../utils/formatters';
import {
  Megaphone,
  Plus,
  Trash2,
  Send,
  Building2,
  MapPin,
  Radio,
  Calendar,
  Users,
  Target,
  Edit2
} from 'lucide-react';
import toast from 'react-hot-toast';

export function AdminAnnouncementsPage() {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  // Form State
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('EMERGENCY');
  const [targetAudience, setTargetAudience] = useState('ALL_CITIZENS');
  const [targetLocation, setTargetLocation] = useState('Citywide Broadcast (All Wards & Panchayats)');

  const loadAnnouncements = async () => {
    setLoading(true);
    try {
      const data = await adminApi.getAnnouncements();
      setAnnouncements(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAnnouncements();
  }, []);

  const handleOpenAdd = () => {
    setEditingItem(null);
    setTitle('');
    setContent('');
    setCategory('EMERGENCY');
    setTargetAudience('ALL_CITIZENS');
    setTargetLocation('Citywide Broadcast (All Wards & Panchayats)');
    setModalOpen(true);
  };

  const handleOpenEdit = (item) => {
    setEditingItem(item);
    setTitle(item.title);
    setContent(item.content);
    setCategory(item.category || 'NOTICE');
    setTargetAudience(item.targetAudience || 'ALL_CITIZENS');
    setTargetLocation(item.ward || 'Citywide');
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      toast.error('Please enter title and notice body.');
      return;
    }
    try {
      if (editingItem) {
        setAnnouncements((prev) =>
          prev.map((a) =>
            a.id === editingItem.id
              ? {
                  ...a,
                  title,
                  content,
                  category,
                  targetAudience,
                  ward: targetLocation
                }
              : a
          )
        );
        toast.success('Public notice updated successfully.');
      } else {
        const created = await adminApi.createAnnouncement({
          title,
          content,
          category,
          targetAudience,
          ward: targetLocation,
          author: 'Office of the Municipal Commissioner, IAS'
        });
        setAnnouncements([created, ...announcements]);
        toast.success('Notice broadcasted to all enrolled citizens & field cadre!');
      }
      setModalOpen(false);
    } catch {
      toast.error('Operation failed.');
    }
  };

  const handleDelete = async (id) => {
    if (confirm('Retract this announcement from the citizen feed?')) {
      await adminApi.deleteAnnouncement(id);
      setAnnouncements((prev) => prev.filter((a) => a.id !== id));
      toast.success('Announcement retracted.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
            <Megaphone className="w-7 h-7 text-primary-600 dark:text-primary-400" />
            <span>Public Notices & Citywide Campaigns</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Broadcast public service announcements, waste management drives, storm advisories, and civic campaigns.
          </p>
        </div>

        <Button
          variant="primary"
          size="sm"
          icon={Radio}
          onClick={handleOpenAdd}
          className="text-xs sm:text-sm font-bold"
        >
          Publish Platform Notice
        </Button>
      </div>

      {/* Announcements Stream */}
      <div className="space-y-4">
        {announcements.map((item) => (
          <Card key={item.id} className="p-5 bg-white dark:bg-[#111827] border-slate-200 dark:border-[#334155] shadow-soft space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5 flex-wrap">
                <span
                  className={`px-2.5 py-0.5 rounded-full text-xs font-black uppercase tracking-wider ${
                    item.category === 'EMERGENCY'
                      ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 border border-rose-200 dark:border-rose-800'
                      : item.category === 'MAINTENANCE'
                      ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border border-amber-200 dark:border-amber-800'
                      : 'bg-primary-100 text-primary-800 dark:bg-primary-950/40 dark:text-primary-300 border border-primary-200 dark:border-primary-800'
                  }`}
                >
                  {item.category || 'PUBLIC ADVISORY'}
                </span>
                <span className="text-xs font-mono text-slate-400">
                  {formatDate(item.publishedAt)} ({formatTimeAgo(item.publishedAt)})
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => handleOpenEdit(item)}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-primary-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                  title="Edit Notice"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                  title="Retract Notice"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
              {item.title}
            </h3>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line">
              {item.content}
            </p>

            <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-[#334155] text-xs text-slate-500 flex-wrap gap-2">
              <span className="flex items-center gap-1.5 font-medium">
                <MapPin className="w-3.5 h-3.5 text-primary-600 dark:text-primary-400" />
                <span>Target: <strong>{item.ward || 'Citywide'}</strong></span>
              </span>
              <span>Published by: <strong>{item.author || 'MC Ludhiana'}</strong></span>
            </div>
          </Card>
        ))}
      </div>

      {/* Broadcast Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingItem ? 'Edit Public Notice' : 'Broadcast Citywide Administrative Notice'}
      >
        <form onSubmit={handleSave} className="space-y-4 text-xs sm:text-sm">
          <div className="space-y-1.5">
            <label className="font-bold text-slate-900 dark:text-white">Notice Headline</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Swachhata Pakhwada 2026: Special Waste Collection Drive"
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-slate-900 dark:text-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="font-bold text-slate-900 dark:text-white">Notice Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-slate-900 dark:text-white font-semibold"
              >
                <option value="EMERGENCY">Emergency Weather / Hazard Alert</option>
                <option value="MAINTENANCE">Road & Infrastructure Maintenance</option>
                <option value="CAMPAIGN">Civic Awareness Campaign</option>
                <option value="SANATION">Waste Management Drive</option>
                <option value="PUBLIC_SERVICE">Public Service Announcement</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-slate-900 dark:text-white">Target Audience Scope</label>
              <select
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-slate-900 dark:text-white font-semibold"
              >
                <option value="ALL_CITIZENS">All Citizens & Cadre (Citywide)</option>
                <option value="WEST_MANDAL">Ludhiana West Mandal Only</option>
                <option value="SOUTH_MANDAL">Ludhiana South Mandal Only</option>
                <option value="PANCHAYATS">Rural Grama Panchayats Only</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="font-bold text-slate-900 dark:text-white">Target Geographical Ward / Body</label>
            <input
              type="text"
              value={targetLocation}
              onChange={(e) => setTargetLocation(e.target.value)}
              placeholder="e.g. Citywide Broadcast (All Wards)"
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-slate-900 dark:text-white"
            />
          </div>

          <div className="space-y-1.5">
            <label className="font-bold text-slate-900 dark:text-white">Notice Full Content</label>
            <textarea
              rows={4}
              required
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write the official notification message..."
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-[#334155] bg-white dark:bg-[#080D1A] text-slate-900 dark:text-white"
            />
          </div>

          <div className="flex justify-end gap-2.5 pt-3 border-t border-slate-100 dark:border-[#334155]">
            <Button variant="ghost" size="sm" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" type="submit" icon={Send}>
              {editingItem ? 'Save Changes' : 'Broadcast to Citizens'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
