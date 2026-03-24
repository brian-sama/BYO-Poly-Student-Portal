
import React from 'react';
import { CalendarDays, Clock, MapPin, User, Download } from 'lucide-react';
import { motion } from 'motion/react';
import { TimetableEntry } from '../types';

export default function Timetable() {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  
  const schedule: TimetableEntry[] = [
    { id: '1', subject: 'Advanced Web Development', lecturer: 'Dr. Moyo', room: 'Lab 4', day: 'Monday', time: '08:30 - 10:30' },
    { id: '2', subject: 'Software Engineering', lecturer: 'Mr. Ncube', room: 'Lecture Hall B', day: 'Monday', time: '11:00 - 13:00' },
    { id: '3', subject: 'Database Systems', lecturer: 'Mr. Sibanda', room: 'Lecture Hall A', day: 'Tuesday', time: '11:00 - 13:00' },
    { id: '4', subject: 'Mobile App Dev', lecturer: 'Ms. Gumbo', room: 'Lab 2', day: 'Wednesday', time: '08:30 - 10:30' },
    { id: '5', subject: 'Network Security', lecturer: 'Dr. Phiri', room: 'Lab 1', day: 'Thursday', time: '14:00 - 16:00' },
    { id: '6', subject: 'Project Management', lecturer: 'Mrs. Ndlovu', room: 'Lecture Hall C', day: 'Friday', time: '09:00 - 11:00' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display font-bold text-poly-black">Weekly Timetable</h1>
          <p className="text-gray-500 mt-1">Information Technology - Semester 1, 2026</p>
        </div>
        <button className="poly-button-gold shadow-lg shadow-poly-gold/20">
          <Download className="w-5 h-5" />
          Download PDF
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-poly-red text-white">
                <th className="p-5 font-bold uppercase tracking-wider text-sm">Time</th>
                {days.map(day => (
                  <th key={day} className="p-5 font-bold uppercase tracking-wider text-sm border-l border-white/10">{day}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {['08:30 - 10:30', '11:00 - 13:00', '14:00 - 16:00'].map((timeSlot, idx) => (
                <tr key={timeSlot} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className="p-5 font-bold text-poly-red border-b border-gray-100 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      {timeSlot}
                    </div>
                  </td>
                  {days.map(day => {
                    const entry = schedule.find(s => s.day === day && s.time === timeSlot);
                    return (
                      <td key={day} className="p-5 border-l border-gray-100 border-b border-gray-100 min-w-[200px]">
                        {entry ? (
                          <motion.div 
                            whileHover={{ scale: 1.02 }}
                            className="bg-poly-red/5 border-l-4 border-poly-red p-3 rounded-r-lg"
                          >
                            <h4 className="font-bold text-poly-black text-sm">{entry.subject}</h4>
                            <div className="mt-2 space-y-1">
                              <p className="text-[11px] text-gray-500 flex items-center gap-1">
                                <User className="w-3 h-3" /> {entry.lecturer}
                              </p>
                              <p className="text-[11px] text-gray-500 flex items-center gap-1">
                                <MapPin className="w-3 h-3" /> {entry.room}
                              </p>
                            </div>
                          </motion.div>
                        ) : (
                          <span className="text-gray-300 text-xs italic">No Class</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-poly-black text-white p-6 rounded-2xl flex items-center gap-4">
          <div className="bg-poly-gold p-3 rounded-xl text-poly-black">
            <CalendarDays className="w-6 h-6" />
          </div>
          <div>
            <p className="text-gray-400 text-xs uppercase tracking-widest">Current Week</p>
            <p className="text-xl font-bold">Week 7 of 15</p>
          </div>
        </div>
      </div>
    </div>
  );
}
