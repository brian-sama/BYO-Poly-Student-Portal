
import React from 'react';
import { Bell, User as UserIcon, ChevronDown } from 'lucide-react';
import { User } from '../types';

interface HeaderProps {
  user: User;
}

export default function Header({ user }: HeaderProps) {
  return (
    <header className="h-16 bg-poly-red fixed top-0 right-0 left-64 z-10 flex items-center justify-between px-8 shadow-md">
      <div className="flex items-center gap-2 text-white">
        <span className="font-display font-semibold text-lg">Student Portal</span>
        <span className="text-white/60 text-sm">| Bulawayo Polytechnic</span>
      </div>

      <div className="flex items-center gap-6">
        <button className="relative p-2 text-white hover:bg-white/10 rounded-full transition-all group">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-poly-gold rounded-full border border-poly-red animate-pulse" />
        </button>

        <div className="flex items-center gap-3 pl-6 border-l border-white/20">
          <div className="text-right">
            <p className="text-white font-medium text-sm leading-none">{user.name}</p>
            <p className="text-white/70 text-[11px] uppercase tracking-wider mt-1">{user.role}</p>
          </div>
          <button className="flex items-center gap-1 group">
            <div className="w-9 h-9 bg-poly-gold rounded-full flex items-center justify-center text-poly-black font-bold border-2 border-white/20 overflow-hidden">
              <UserIcon className="w-5 h-5" />
            </div>
            <ChevronDown className="w-4 h-4 text-white/70 group-hover:text-white transition-colors" />
          </button>
        </div>
      </div>
    </header>
  );
}
