
import React from 'react';
import { 
  Megaphone, 
  MessageSquareWarning, 
  CalendarDays, 
  Files,
  ArrowRight,
  Clock,
  MapPin
} from 'lucide-react';
import { motion } from 'motion/react';
import StatCard from '../components/StatCard';

export default function Dashboard() {
  const stats = [
    { title: 'Announcements', value: 12, icon: Megaphone },
    { title: 'Pending Complaints', value: 2, icon: MessageSquareWarning },
    { title: 'Classes Today', value: 4, icon: CalendarDays },
    { title: 'New Documents', value: 3, icon: Files },
  ];

  const upcomingClasses = [
    { id: 1, subject: 'Advanced Web Development', time: '08:30 - 10:30', room: 'Lab 4', lecturer: 'Dr. Moyo' },
    { id: 2, subject: 'Database Systems', time: '11:00 - 13:00', room: 'Lecture Hall A', lecturer: 'Mr. Sibanda' },
  ];

  const recentAnnouncements = [
    { id: 1, title: 'End of Semester Examinations', date: '2 hours ago', category: 'Academic' },
    { id: 2, title: 'Graduation Ceremony 2026', date: 'Yesterday', category: 'General' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display font-bold text-poly-black">Welcome back, Student!</h1>
          <p className="text-gray-500 mt-1">Here's what's happening at Bulawayo Polytechnic today.</p>
        </div>
        <div className="bg-poly-gold/10 px-4 py-2 rounded-lg border border-poly-gold/20">
          <p className="text-poly-black font-semibold text-sm">Semester 1, 2026</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatCard 
            key={index} 
            title={stat.title} 
            value={stat.value} 
            icon={stat.icon} 
          />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Upcoming Classes */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <CalendarDays className="text-poly-red w-5 h-5" />
              Today's Schedule
            </h2>
            <button className="text-poly-red text-sm font-semibold hover:underline">View Full Timetable</button>
          </div>
          <div className="space-y-4">
            {upcomingClasses.map((item) => (
              <motion.div 
                key={item.id}
                whileHover={{ x: 5 }}
                className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-poly-red flex items-center justify-between"
              >
                <div className="flex items-center gap-6">
                  <div className="bg-poly-bg p-3 rounded-lg text-poly-red">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{item.subject}</h3>
                    <p className="text-gray-500 text-sm">{item.lecturer}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-poly-red">{item.time}</p>
                  <p className="text-gray-500 text-sm flex items-center justify-end gap-1">
                    <MapPin className="w-3 h-3" /> {item.room}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Recent Announcements */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Megaphone className="text-poly-red w-5 h-5" />
              Latest News
            </h2>
          </div>
          <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
            {recentAnnouncements.map((ann, index) => (
              <div 
                key={ann.id}
                className={`p-5 hover:bg-gray-50 transition-colors cursor-pointer ${
                  index !== recentAnnouncements.length - 1 ? 'border-b' : ''
                }`}
              >
                <span className="text-[10px] uppercase font-bold tracking-widest text-poly-red bg-poly-red/10 px-2 py-0.5 rounded">
                  {ann.category}
                </span>
                <h3 className="font-bold mt-2 hover:text-poly-red transition-colors">{ann.title}</h3>
                <p className="text-gray-400 text-xs mt-1 flex items-center gap-1">
                  <Clock className="w-3 h-3" /> {ann.date}
                </p>
              </div>
            ))}
            <button className="w-full py-4 bg-gray-50 text-poly-red font-bold text-sm hover:bg-poly-red hover:text-white transition-all flex items-center justify-center gap-2">
              View All Announcements <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
