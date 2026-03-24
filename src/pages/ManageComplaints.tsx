
import React, { useState } from 'react';
import { MessageSquareWarning, Search, Filter, CheckCircle2, Clock, AlertCircle, Eye, MoreVertical } from 'lucide-react';
import { motion } from 'motion/react';
import { Complaint } from '../types';

export default function ManageComplaints() {
  const [complaints, setComplaints] = useState<Complaint[]>([
    { id: '1', studentId: 'BP-2024-001', studentName: 'Tendai M.', subject: 'Fee Statement Error', description: 'My payment of $500 is not reflecting on my portal.', status: 'Pending', date: '2026-03-03' },
    { id: '2', studentId: 'BP-2023-152', studentName: 'Sarah K.', subject: 'Hostel WiFi Down', description: 'The WiFi in Block C has been down for 3 days.', status: 'In Progress', date: '2026-03-02' },
    { id: '3', studentId: 'BP-2025-089', studentName: 'Blessing N.', subject: 'Library Book Fine', description: 'I returned the book on time but I am being charged.', status: 'Resolved', date: '2026-03-01' },
    { id: '4', studentId: 'BP-2024-221', studentName: 'James O.', subject: 'Result Discrepancy', description: 'My grade for Math is incorrect.', status: 'Pending', date: '2026-03-01' },
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Resolved': return 'bg-green-100 text-green-700 border-green-200';
      case 'In Progress': return 'bg-poly-red/10 text-poly-red border-poly-red/20';
      default: return 'bg-poly-gold/10 text-poly-black border-poly-gold/20';
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-poly-black">Manage Student Complaints</h1>
          <p className="text-gray-500 mt-1">Review and resolve issues submitted by students.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search by student or ID..." 
              className="pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-poly-red/20 focus:border-poly-red outline-none transition-all"
            />
          </div>
          <button className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <Filter className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="p-5 font-bold text-xs uppercase tracking-widest text-gray-500">Student</th>
                <th className="p-5 font-bold text-xs uppercase tracking-widest text-gray-500">Subject</th>
                <th className="p-5 font-bold text-xs uppercase tracking-widest text-gray-500">Date</th>
                <th className="p-5 font-bold text-xs uppercase tracking-widest text-gray-500">Status</th>
                <th className="p-5 font-bold text-xs uppercase tracking-widest text-gray-500 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {complaints.map((complaint) => (
                <tr key={complaint.id} className="hover:bg-gray-50 transition-colors group">
                  <td className="p-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-poly-red/10 rounded-full flex items-center justify-center text-poly-red font-bold">
                        {complaint.studentName[0]}
                      </div>
                      <div>
                        <p className="font-bold text-poly-black">{complaint.studentName}</p>
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{complaint.studentId}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-5">
                    <p className="font-medium text-poly-black">{complaint.subject}</p>
                    <p className="text-xs text-gray-400 line-clamp-1">{complaint.description}</p>
                  </td>
                  <td className="p-5 text-sm text-gray-500">{complaint.date}</td>
                  <td className="p-5">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border flex items-center gap-1.5 w-fit ${getStatusColor(complaint.status)}`}>
                      {complaint.status === 'Resolved' ? <CheckCircle2 className="w-3 h-3" /> :
                       complaint.status === 'In Progress' ? <Clock className="w-3 h-3" /> :
                       <AlertCircle className="w-3 h-3" />}
                      {complaint.status}
                    </span>
                  </td>
                  <td className="p-5 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-2 text-gray-400 hover:text-poly-red hover:bg-poly-red/10 rounded-lg transition-all">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-all">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
