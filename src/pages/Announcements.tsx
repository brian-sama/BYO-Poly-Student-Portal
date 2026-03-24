
import React from 'react';
import { Megaphone, Calendar, User, ArrowRight, Tag } from 'lucide-react';
import { motion } from 'motion/react';
import { Announcement } from '../types';

export default function Announcements() {
  const announcements: Announcement[] = [
    {
      id: '1',
      title: 'End of Semester Examinations Schedule',
      content: 'The official examination timetable for Semester 1, 2026 has been released. Please check your department notice boards or download the PDF from the documents section.',
      date: '2026-03-02',
      author: 'Academic Registry',
      category: 'Academic'
    },
    {
      id: '2',
      title: 'Bulawayo Polytechnic Graduation 2026',
      content: 'Preparations for the 2026 Graduation Ceremony are underway. All prospective graduands are advised to clear their fees by the end of this month.',
      date: '2026-03-01',
      author: 'Administration',
      category: 'General'
    },
    {
      id: '3',
      title: 'Inter-College Sports Day',
      content: 'Join us this Friday for the annual inter-college sports day. Various sporting activities will be held at the main sports grounds.',
      date: '2026-02-28',
      author: 'Sports Department',
      category: 'Event'
    }
  ];

  return (
    <div className="space-y-8">
      <div className="bg-poly-red h-48 rounded-2xl flex items-center px-12 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-4xl font-display font-bold">Announcements</h1>
          <p className="text-white/80 mt-2 text-lg">Stay updated with the latest news from Bulawayo Polytechnic.</p>
        </div>
        <Megaphone className="absolute right-12 top-1/2 -translate-y-1/2 w-48 h-48 text-white/10 rotate-12" />
      </div>

      <div className="grid grid-cols-1 gap-6">
        {announcements.map((ann, index) => (
          <motion.div
            key={ann.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="poly-card p-0 overflow-hidden flex flex-col md:flex-row"
          >
            <div className="w-full md:w-48 bg-gray-50 flex flex-col items-center justify-center p-6 border-r border-gray-100">
              <div className="bg-poly-red/10 p-4 rounded-full text-poly-red mb-3">
                <Calendar className="w-8 h-8" />
              </div>
              <p className="text-poly-black font-bold">{new Date(ann.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</p>
              <p className="text-gray-400 text-xs uppercase tracking-widest">{new Date(ann.date).getFullYear()}</p>
            </div>
            
            <div className="flex-1 p-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="flex items-center gap-1 text-[10px] uppercase font-bold tracking-widest text-poly-red bg-poly-red/10 px-2 py-1 rounded">
                  <Tag className="w-3 h-3" /> {ann.category}
                </span>
                <span className="flex items-center gap-1 text-[10px] uppercase font-bold tracking-widest text-gray-500 bg-gray-100 px-2 py-1 rounded">
                  <User className="w-3 h-3" /> {ann.author}
                </span>
              </div>
              
              <h2 className="text-2xl font-bold text-poly-black mb-3 group-hover:text-poly-red transition-colors">{ann.title}</h2>
              <p className="text-gray-600 leading-relaxed mb-6">{ann.content}</p>
              
              <button className="poly-button group">
                Read Full Details
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
