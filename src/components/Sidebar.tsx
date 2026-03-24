
import React from 'react';
import { 
  LayoutDashboard, 
  Megaphone, 
  MessageSquareWarning, 
  CalendarDays, 
  Files, 
  LogOut, 
  UserCircle,
  ShieldCheck
} from 'lucide-react';
import { motion } from 'motion/react';
import { UserRole } from '../types';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  role: UserRole;
  onLogout: () => void;
}

export default function Sidebar({ activeTab, setActiveTab, role, onLogout }: SidebarProps) {
  const studentLinks = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'announcements', label: 'Announcements', icon: Megaphone },
    { id: 'complaints', label: 'Complaints', icon: MessageSquareWarning },
    { id: 'timetable', label: 'Timetable', icon: CalendarDays },
    { id: 'documents', label: 'Documents', icon: Files },
  ];

  const adminLinks = [
    { id: 'admin-dashboard', label: 'Admin Dashboard', icon: ShieldCheck },
    { id: 'manage-complaints', label: 'Manage Complaints', icon: MessageSquareWarning },
    { id: 'post-announcement', label: 'Post Announcement', icon: Megaphone },
  ];

  const links = role === 'admin' ? adminLinks : studentLinks;

  return (
    <aside className="w-64 bg-poly-black h-screen fixed left-0 top-0 text-white flex flex-col z-20">
      <div className="p-6 flex items-center gap-3 border-b border-white/10">
        <div className="w-10 h-10 bg-poly-red rounded-full flex items-center justify-center text-white font-bold text-xl border-2 border-poly-gold">
          BP
        </div>
        <div>
          <h1 className="font-display font-bold text-sm leading-tight">BULAWAYO</h1>
          <p className="text-[10px] text-poly-gold tracking-widest uppercase">Polytechnic</p>
        </div>
      </div>

      <nav className="flex-1 py-6 px-4 space-y-2">
        {links.map((link) => (
          <button
            key={link.id}
            onClick={() => setActiveTab(link.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
              activeTab === link.id
                ? 'bg-poly-red text-white border-r-4 border-poly-gold'
                : 'text-gray-400 hover:bg-white/5 hover:text-poly-gold'
            }`}
          >
            <link.icon className={`w-5 h-5 ${activeTab === link.id ? 'text-poly-gold' : 'group-hover:text-poly-gold'}`} />
            <span className="font-medium">{link.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-white/10">
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-400 hover:bg-red-900/20 hover:text-red-500 transition-all duration-200"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </aside>
  );
}
