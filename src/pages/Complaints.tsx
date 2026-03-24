
import React, { useState } from 'react';
import { MessageSquareWarning, Send, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { Complaint } from '../types';

export default function Complaints() {
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  
  const [complaints, setComplaints] = useState<Complaint[]>([
    {
      id: '1',
      studentId: 'ST123',
      studentName: 'John Doe',
      subject: 'Missing Results',
      description: 'My results for Web Dev are not showing.',
      status: 'Pending',
      date: '2026-03-01'
    },
    {
      id: '2',
      studentId: 'ST123',
      studentName: 'John Doe',
      subject: 'Hostel Maintenance',
      description: 'Leaking pipe in Block C Room 12.',
      status: 'In Progress',
      date: '2026-02-25'
    }
  ]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newComplaint: Complaint = {
      id: Math.random().toString(36).substr(2, 9),
      studentId: 'ST123',
      studentName: 'John Doe',
      subject,
      description,
      status: 'Pending',
      date: new Date().toISOString().split('T')[0]
    };
    setComplaints([newComplaint, ...complaints]);
    setSubject('');
    setDescription('');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Resolved': return 'bg-green-100 text-green-700 border-green-200';
      case 'In Progress': return 'bg-poly-red/10 text-poly-red border-poly-red/20';
      default: return 'bg-poly-gold/10 text-poly-black border-poly-gold/20';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Resolved': return <CheckCircle2 className="w-4 h-4" />;
      case 'In Progress': return <Clock className="w-4 h-4" />;
      default: return <AlertCircle className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-8">
      <div className="bg-poly-red p-8 rounded-2xl text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-3xl font-display font-bold">Complaints & Feedback</h1>
          <p className="text-white/80 mt-2">Submit your concerns directly to the administration.</p>
        </div>
        <MessageSquareWarning className="absolute right-8 bottom-[-20px] w-48 h-48 text-white/10 rotate-12" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* New Complaint Form */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 sticky top-24">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Send className="text-poly-red w-5 h-5" />
              New Complaint
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Subject</label>
                <input
                  type="text"
                  required
                  className="poly-input"
                  placeholder="What is the issue?"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Detailed Description</label>
                <textarea
                  required
                  rows={5}
                  className="poly-input resize-none"
                  placeholder="Provide as much detail as possible..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>
              <button type="submit" className="poly-button w-full py-3">
                Submit Complaint
              </button>
            </form>
          </div>
        </div>

        {/* Complaint History */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Clock className="text-poly-red w-5 h-5" />
            Your History
          </h2>
          <div className="space-y-4">
            {complaints.map((complaint) => (
              <motion.div 
                key={complaint.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:border-poly-red/30 transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-lg text-poly-black">{complaint.subject}</h3>
                    <p className="text-gray-400 text-xs mt-1">Submitted on {complaint.date}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold border flex items-center gap-1.5 ${getStatusColor(complaint.status)}`}>
                    {getStatusIcon(complaint.status)}
                    {complaint.status}
                  </span>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed bg-gray-50 p-4 rounded-lg italic">
                  "{complaint.description}"
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
