import React, { useState } from 'react';
import { 
  X, 
  Plus, 
  Users, 
  Lock, 
  Unlock, 
  Hash, 
  Star, 
  Settings, 
  Save, 
  Trash2,
  Crown,
  ShieldCheck,
  User,
  UserPlus,
  UserMinus
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { auth } from '../firebase';

interface GroupManagementProps {
  isOpen: boolean;
  onClose: () => void;
  lang?: 'id' | 'en';
  onCreateGroup?: (groupData: any) => void;
}

interface GroupData {
  name: string;
  description: string;
  category: string;
  is_private: boolean;
  tags: string[];
}

const GroupManagement: React.FC<GroupManagementProps> = ({ 
  isOpen, 
  onClose, 
  lang = 'id',
  onCreateGroup 
}) => {
  const [activeTab, setActiveTab] = useState<'create' | 'manage'>('create');
  const [groupData, setGroupData] = useState<GroupData>({
    name: '',
    description: '',
    category: 'general',
    is_private: false,
    tags: []
  });
  const [tagInput, setTagInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [user] = useState(auth.currentUser);

  const categories = [
    { value: 'general', label: lang === 'id' ? 'Umum' : 'General' },
    { value: 'saham', label: lang === 'id' ? 'Saham' : 'Stocks' },
    { value: 'reksadana', label: lang === 'id' ? 'Reksa Dana' : 'Mutual Funds' },
    { value: 'emas', label: lang === 'id' ? 'Emas' : 'Gold' },
    { value: 'sukuk', label: lang === 'id' ? 'Sukuk' : 'Sukuk' },
    { value: 'analysis', label: lang === 'id' ? 'Analisis' : 'Analysis' },
  ];

  const handleAddTag = () => {
    if (tagInput.trim() && !groupData.tags.includes(tagInput.trim())) {
      setGroupData(prev => ({
        ...prev,
        tags: [...prev.tags, tagInput.trim()]
      }));
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setGroupData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setIsLoading(true);
    try {
      const newGroup = {
        ...groupData,
        creator_id: user.uid,
        created_at: new Date().toISOString(),
        members: 1,
        is_active: true
      };

      if (onCreateGroup) {
        await onCreateGroup(newGroup);
      }

      setGroupData({
        name: '',
        description: '',
        category: 'general',
        is_private: false,
        tags: []
      });
      onClose();
    } catch (error) {
      console.error('Error creating group:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-[var(--bg-primary)] rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-[var(--border-primary)]">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-teal-500/10 rounded-lg">
                <Users className="text-teal-500" size={24} />
              </div>
              <div>
                <h2 className="text-xl font-bold text-[var(--text-primary)]">
                  {lang === 'id' ? 'Manajemen Grup' : 'Group Management'}
                </h2>
                <p className="text-sm text-[var(--text-secondary)]">
                  {lang === 'id' ? 'Buat dan kelola grup komunitas' : 'Create and manage community groups'}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-[var(--bg-secondary)] rounded-lg transition-colors"
            >
              <X size={20} className="text-[var(--text-secondary)]" />
            </button>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-[var(--border-primary)]">
            <button
              onClick={() => setActiveTab('create')}
              className={`flex-1 py-3 px-4 font-medium transition-colors ${
                activeTab === 'create'
                  ? 'text-teal-500 border-b-2 border-teal-500'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Plus size={16} className="inline mr-2" />
              {lang === 'id' ? 'Buat Grup Baru' : 'Create New Group'}
            </button>
            <button
              onClick={() => setActiveTab('manage')}
              className={`flex-1 py-3 px-4 font-medium transition-colors ${
                activeTab === 'manage'
                  ? 'text-teal-500 border-b-2 border-teal-500'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Settings size={16} className="inline mr-2" />
              {lang === 'id' ? 'Kelola Grup' : 'Manage Groups'}
            </button>
          </div>

          {/* Content */}
          <div className="p-6 overflow-y-auto max-h-[60vh]">
            {activeTab === 'create' ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Group Name */}
                <div>
                  <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">
                    {lang === 'id' ? 'Nama Grup' : 'Group Name'} *
                  </label>
                  <input
                    type="text"
                    value={groupData.name}
                    onChange={(e) => setGroupData(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-4 py-2 bg-[var(--bg-secondary)] border border-[var(--border-primary)] rounded-lg text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-teal-500"
                    placeholder={lang === 'id' ? 'Masukkan nama grup' : 'Enter group name'}
                    required
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">
                    {lang === 'id' ? 'Deskripsi' : 'Description'}
                  </label>
                  <textarea
                    value={groupData.description}
                    onChange={(e) => setGroupData(prev => ({ ...prev, description: e.target.value }))}
                    className="w-full px-4 py-2 bg-[var(--bg-secondary)] border border-[var(--border-primary)] rounded-lg text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-teal-500 resize-none"
                    rows={3}
                    placeholder={lang === 'id' ? 'Deskripsikan tujuan grup ini' : 'Describe the purpose of this group'}
                  />
                </div>

                {/* Category */}
                <div>
                  <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">
                    {lang === 'id' ? 'Kategori' : 'Category'}
                  </label>
                  <select
                    value={groupData.category}
                    onChange={(e) => setGroupData(prev => ({ ...prev, category: e.target.value }))}
                    className="w-full px-4 py-2 bg-[var(--bg-secondary)] border border-[var(--border-primary)] rounded-lg text-[var(--text-primary)] focus:outline-none focus:border-teal-500"
                  >
                    {categories.map(cat => (
                      <option key={cat.value} value={cat.value}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Privacy */}
                <div>
                  <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">
                    {lang === 'id' ? 'Privasi' : 'Privacy'}
                  </label>
                  <div className="space-y-2">
                    <label className="flex items-center gap-3 p-3 border border-[var(--border-primary)] rounded-lg cursor-pointer hover:bg-[var(--bg-secondary)]">
                      <input
                        type="radio"
                        name="privacy"
                        checked={!groupData.is_private}
                        onChange={() => setGroupData(prev => ({ ...prev, is_private: false }))}
                        className="text-teal-500"
                      />
                      <Unlock size={16} className="text-green-500" />
                      <div>
                        <div className="font-medium text-[var(--text-primary)]">
                          {lang === 'id' ? 'Publik' : 'Public'}
                        </div>
                        <div className="text-sm text-[var(--text-secondary)]">
                          {lang === 'id' ? 'Siapa pun dapat bergabung' : 'Anyone can join'}
                        </div>
                      </div>
                    </label>
                    <label className="flex items-center gap-3 p-3 border border-[var(--border-primary)] rounded-lg cursor-pointer hover:bg-[var(--bg-secondary)]">
                      <input
                        type="radio"
                        name="privacy"
                        checked={groupData.is_private}
                        onChange={() => setGroupData(prev => ({ ...prev, is_private: true }))}
                        className="text-teal-500"
                      />
                      <Lock size={16} className="text-red-500" />
                      <div>
                        <div className="font-medium text-[var(--text-primary)]">
                          {lang === 'id' ? 'Privat' : 'Private'}
                        </div>
                        <div className="text-sm text-[var(--text-secondary)]">
                          {lang === 'id' ? 'Perlu persetujuan untuk bergabung' : 'Requires approval to join'}
                        </div>
                      </div>
                    </label>
                  </div>
                </div>

                {/* Tags */}
                <div>
                  <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">
                    {lang === 'id' ? 'Tag' : 'Tags'}
                  </label>
                  <div className="flex gap-2 mb-2">
                    <input
                      type="text"
                      value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
                      className="flex-1 px-4 py-2 bg-[var(--bg-secondary)] border border-[var(--border-primary)] rounded-lg text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-teal-500"
                      placeholder={lang === 'id' ? 'Tambah tag...' : 'Add tags...'}
                    />
                    <button
                      type="button"
                      onClick={handleAddTag}
                      className="px-4 py-2 bg-teal-500 text-white rounded-lg hover:bg-teal-600 transition-colors"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {groupData.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center gap-1 px-3 py-1 bg-teal-500/10 text-teal-500 rounded-full text-sm"
                      >
                        <Hash size={12} />
                        {tag}
                        <button
                          type="button"
                          onClick={() => handleRemoveTag(tag)}
                          className="hover:text-teal-600"
                        >
                          <X size={12} />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Submit Button */}
                <div className="flex justify-end gap-3 pt-4">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-6 py-2 bg-[var(--bg-secondary)] text-[var(--text-primary)] rounded-lg hover:bg-[var(--bg-tertiary)] transition-colors"
                  >
                    {lang === 'id' ? 'Batal' : 'Cancel'}
                  </button>
                  <button
                    type="submit"
                    disabled={isLoading || !groupData.name.trim()}
                    className="px-6 py-2 bg-teal-500 text-white rounded-lg hover:bg-teal-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                  >
                    {isLoading ? (
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    ) : (
                      <Save size={16} />
                    )}
                    {lang === 'id' ? 'Buat Grup' : 'Create Group'}
                  </button>
                </div>
              </form>
            ) : (
              <div className="text-center py-12">
                <Users size={48} className="mx-auto text-[var(--text-muted)] mb-4" />
                <h3 className="text-lg font-medium text-[var(--text-primary)] mb-2">
                  {lang === 'id' ? 'Fitur Manajemen Grup' : 'Group Management Feature'}
                </h3>
                <p className="text-[var(--text-secondary)] mb-6">
                  {lang === 'id' 
                    ? 'Kelola grup yang Anda buat atau moderator di sini' 
                    : 'Manage groups you created or moderate here'
                  }
                </p>
                <div className="space-y-3 max-w-md mx-auto">
                  <div className="p-4 bg-[var(--bg-secondary)] rounded-lg text-left">
                    <div className="flex items-center gap-3 mb-2">
                      <Crown size={16} className="text-yellow-500" />
                      <span className="font-medium text-[var(--text-primary)]">
                        {lang === 'id' ? 'Admin Grup' : 'Group Admin'}
                      </span>
                    </div>
                    <p className="text-sm text-[var(--text-secondary)]">
                      {lang === 'id' 
                        ? 'Kelola pengaturan, anggota, dan peraturan grup' 
                        : 'Manage group settings, members, and rules'
                      }
                    </p>
                  </div>
                  <div className="p-4 bg-[var(--bg-secondary)] rounded-lg text-left">
                    <div className="flex items-center gap-3 mb-2">
                      <ShieldCheck size={16} className="text-blue-500" />
                      <span className="font-medium text-[var(--text-primary)]">
                        {lang === 'id' ? 'Moderator' : 'Moderator'}
                      </span>
                    </div>
                    <p className="text-sm text-[var(--text-secondary)]">
                      {lang === 'id' 
                        ? 'Moderasi konten dan bantu mengelola komunitas' 
                        : 'Moderate content and help manage the community'
                      }
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default GroupManagement;
