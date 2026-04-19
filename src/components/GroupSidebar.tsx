import React, { useState } from 'react';
import { 
  X, 
  Users, 
  Crown, 
  ShieldCheck, 
  User, 
  Search,
  MoreVertical,
  UserPlus,
  UserMinus,
  MessageCircle,
  Settings,
  Bell,
  Eye,
  EyeOff
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface GroupSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'members' | 'announcements';
  lang?: 'id' | 'en';
  members?: any[];
  announcements?: any[];
}

interface Member {
  id: string;
  username: string;
  avatar?: string;
  role: 'admin' | 'moderator' | 'member';
  joined_at: string;
  is_online: boolean;
}

interface Announcement {
  id: string;
  title: string;
  content: string;
  creator_id: string;
  creator_name: string;
  created_at: string;
  is_pinned: boolean;
  priority: 'low' | 'medium' | 'high';
}

const GroupSidebar: React.FC<GroupSidebarProps> = ({ 
  isOpen, 
  onClose, 
  type, 
  lang = 'id',
  members = [],
  announcements = []
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);

  const mockMembers: Member[] = [
    { id: '1', username: 'Admin', avatar: '', role: 'admin', joined_at: '2024-01-01T00:00:00Z', is_online: true },
    { id: '2', username: 'Moderator1', avatar: '', role: 'moderator', joined_at: '2024-01-02T00:00:00Z', is_online: true },
    { id: '3', username: 'InvestorPro', avatar: '', role: 'member', joined_at: '2024-01-03T00:00:00Z', is_online: false },
    { id: '4', username: 'SahamExpert', avatar: '', role: 'member', joined_at: '2024-01-04T00:00:00Z', is_online: true },
    { id: '5', username: 'NewbieTrader', avatar: '', role: 'member', joined_at: '2024-01-05T00:00:00Z', is_online: false },
    { id: '6', username: 'CryptoKing', avatar: '', role: 'member', joined_at: '2024-01-06T00:00:00Z', is_online: true },
    { id: '7', username: 'GoldDigger', avatar: '', role: 'member', joined_at: '2024-01-07T00:00:00Z', is_online: false },
    { id: '8', username: 'BondTrader', avatar: '', role: 'member', joined_at: '2024-01-08T00:00:00Z', is_online: true },
  ];

  const mockAnnouncements: Announcement[] = [
    {
      id: '1',
      title: lang === 'id' ? 'Selamat Datang di Grup' : 'Welcome to the Group',
      content: lang === 'id' ? 'Baca peraturan grup sebelum memulai diskusi. Hormati sesama anggota dan jaga etika berkomunikasi.' : 'Read the group rules before starting discussions. Respect fellow members and maintain communication ethics.',
      creator_id: '1',
      creator_name: 'Admin',
      created_at: '2024-01-01T00:00:00Z',
      is_pinned: true,
      priority: 'high'
    },
    {
      id: '2',
      title: lang === 'id' ? 'Update Fitur Baru' : 'New Feature Update',
      content: lang === 'id' ? 'Sekarang Anda bisa membuat grup privat dan mengelola anggota dengan lebih baik!' : 'You can now create private groups and manage members better!',
      creator_id: '1',
      creator_name: 'Admin',
      created_at: '2024-01-15T00:00:00Z',
      is_pinned: false,
      priority: 'medium'
    },
    {
      id: '3',
      title: lang === 'id' ? 'Event: Webinar Analisis Saham' : 'Event: Stock Analysis Webinar',
      content: lang === 'id' ? 'Bergabunglah dengan webinar analisis saham syariah minggu ini. Gratis untuk semua anggota!' : 'Join this week\'s shariah stock analysis webinar. Free for all members!',
      creator_id: '2',
      creator_name: 'Moderator1',
      created_at: '2024-01-20T00:00:00Z',
      is_pinned: true,
      priority: 'high'
    },
    {
      id: '4',
      title: lang === 'id' ? 'Pengumuman Maintenance' : 'Maintenance Announcement',
      content: lang === 'id' ? 'Sistem akan maintenance pada hari Sabtu pukul 02:00 - 04:00 WIB.' : 'System will be under maintenance on Saturday from 02:00 - 04:00 WIB.',
      creator_id: '1',
      creator_name: 'Admin',
      created_at: '2024-01-25T00:00:00Z',
      is_pinned: false,
      priority: 'low'
    }
  ];

  const displayMembers = members.length > 0 ? members : mockMembers;
  const displayAnnouncements = announcements.length > 0 ? announcements : mockAnnouncements;

  const filteredMembers = displayMembers.filter(member =>
    member.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredAnnouncements = displayAnnouncements.filter(announcement =>
    announcement.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    announcement.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'admin': return <Crown size={12} className="text-yellow-500" />;
      case 'moderator': return <ShieldCheck size={12} className="text-blue-500" />;
      default: return <User size={12} className="text-gray-500" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-500';
      case 'medium': return 'bg-yellow-500';
      default: return 'bg-gray-500';
    }
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / 86400000);

    if (days === 0) return lang === 'id' ? 'Hari ini' : 'Today';
    if (days === 1) return lang === 'id' ? 'Kemarin' : 'Yesterday';
    if (days < 7) return `${days} ${lang === 'id' ? 'hari lalu' : 'days ago'}`;
    return date.toLocaleDateString(lang === 'id' ? 'id-ID' : 'en-US');
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ x: 300, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: 300, opacity: 0 }}
        className="fixed right-0 top-0 h-full w-80 bg-[var(--bg-primary)] border-l border-[var(--border-primary)] shadow-2xl z-40 flex flex-col"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-[var(--border-primary)]">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-teal-500/10 rounded-lg">
              {type === 'members' ? (
                <Users className="text-teal-500" size={20} />
              ) : (
                <MessageCircle className="text-teal-500" size={20} />
              )}
            </div>
            <div>
              <h3 className="font-semibold text-[var(--text-primary)]">
                {type === 'members' 
                  ? (lang === 'id' ? 'Anggota Grup' : 'Group Members')
                  : (lang === 'id' ? 'Pengumuman' : 'Announcements')
                }
              </h3>
              <p className="text-xs text-[var(--text-secondary)]">
                {type === 'members' 
                  ? `${displayMembers.length} ${lang === 'id' ? 'anggota' : 'members'}`
                  : `${displayAnnouncements.length} ${lang === 'id' ? 'pengumuman' : 'announcements'}`
                }
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-[var(--bg-secondary)] rounded-lg transition-colors"
          >
            <X size={18} className="text-[var(--text-secondary)]" />
          </button>
        </div>

        {/* Search */}
        <div className="p-4 border-b border-[var(--border-primary)]">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                type === 'members' 
                  ? (lang === 'id' ? 'Cari anggota...' : 'Search members...')
                  : (lang === 'id' ? 'Cari pengumuman...' : 'Search announcements...')
              }
              className="w-full pl-10 pr-4 py-2 bg-[var(--bg-secondary)] border border-[var(--border-primary)] rounded-lg text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-teal-500"
            />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {type === 'members' ? (
            <div className="p-4 space-y-2">
              {/* Online Status Summary */}
              <div className="mb-4 p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-green-500">
                    {lang === 'id' ? 'Online' : 'Online'}
                  </span>
                  <span className="text-sm text-green-500">
                    {filteredMembers.filter(m => m.is_online).length} / {filteredMembers.length}
                  </span>
                </div>
              </div>

              {filteredMembers.map((member) => (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center justify-between p-3 bg-[var(--bg-secondary)] rounded-lg hover:bg-[var(--bg-tertiary)] transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-blue-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-sm font-bold">
                          {member.username.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      {member.is_online && (
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-[var(--bg-primary)] rounded-full"></div>
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-[var(--text-primary)] truncate">
                          {member.username}
                        </span>
                        {getRoleIcon(member.role)}
                      </div>
                      <p className="text-xs text-[var(--text-secondary)]">
                        {lang === 'id' ? 'Bergabung' : 'Joined'} {formatTime(member.joined_at)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-1.5 hover:bg-[var(--bg-primary)] rounded transition-colors">
                      <MessageCircle size={14} className="text-[var(--text-secondary)]" />
                    </button>
                    <button className="p-1.5 hover:bg-[var(--bg-primary)] rounded transition-colors">
                      <MoreVertical size={14} className="text-[var(--text-secondary)]" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="p-4 space-y-3">
              {filteredAnnouncements.map((announcement) => (
                <motion.div
                  key={announcement.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`p-4 rounded-lg border ${
                    announcement.is_pinned 
                      ? 'bg-yellow-500/10 border-yellow-500/20' 
                      : 'bg-[var(--bg-secondary)] border-[var(--border-primary)]'
                  }`}
                >
                  {/* Priority Indicator */}
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${getPriorityColor(announcement.priority)}`}></div>
                      {announcement.is_pinned && (
                        <div className="p-1 bg-yellow-500/20 rounded">
                          <MessageCircle size={10} className="text-yellow-500" />
                        </div>
                      )}
                      <span className={`text-xs px-2 py-0.5 rounded-full ${getPriorityColor(announcement.priority)} text-white`}>
                        {announcement.priority}
                      </span>
                    </div>
                    <span className="text-xs text-[var(--text-muted)]">
                      {formatTime(announcement.created_at)}
                    </span>
                  </div>

                  {/* Title */}
                  <h4 className="font-semibold text-[var(--text-primary)] mb-2">
                    {announcement.title}
                  </h4>

                  {/* Content */}
                  <p className="text-sm text-[var(--text-secondary)] mb-3">
                    {announcement.content}
                  </p>

                  {/* Creator */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-gradient-to-br from-teal-500 to-blue-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-xs font-bold">
                          {announcement.creator_name.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <span className="text-xs text-[var(--text-secondary)]">
                        {announcement.creator_name}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <button className="p-1 hover:bg-[var(--bg-tertiary)] rounded transition-colors">
                        <Eye size={12} className="text-[var(--text-muted)]" />
                      </button>
                      <button className="p-1 hover:bg-[var(--bg-tertiary)] rounded transition-colors">
                        <MoreVertical size={12} className="text-[var(--text-muted)]" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[var(--border-primary)]">
          <div className="flex items-center justify-between">
            <button className="flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">
              <Settings size={14} />
              {lang === 'id' ? 'Pengaturan' : 'Settings'}
            </button>
            <button className="flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">
              <Bell size={14} />
              {lang === 'id' ? 'Notifikasi' : 'Notifications'}
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default GroupSidebar;
