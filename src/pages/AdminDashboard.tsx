
import React from 'react';
import { 
  Users, 
  MessageSquareWarning, 
  Megaphone, 
  TrendingUp,
  CheckCircle2,
  Clock,
  AlertCircle,
  ArrowUpRight
} from 'lucide-react';
import { motion } from 'motion/react';
import StatCard from '../components/StatCard';

export default function AdminDashboard() {
  const stats = [
    { title: 'Total Students', value: '4,250', icon: Users },
    { title: 'Open Complaints', value: 42, icon: MessageSquareWarning },
    { title: 'Active Announcements', value: 8, icon: Megaphone },
    { title: 'Resolution Rate', value: '94%', icon: TrendingUp, trend: '+2.4% this week' },
  ];

  const recentComplaints = [
    { id: '1', student: 'Tendai M.', subject: 'Fee Statement Error', status: 'Pending', time: '10 mins ago' },
    { id: '2', student: 'Sarah K.', subject: 'Hostel WiFi Down', status: 'In Progress', time: '1 hour ago' },
    { id: '3', student: 'Blessing N.', subject: 'Library Book Fine', status: 'Resolved', time: '3 hours ago' },
  ];

  return (
    <div className="space-y-8">
      <div className="bg-poly-red p-8 rounded-2xl text-white shadow-lg">
        <h1 className="text-3xl font-display font-bold">Admin Control Center</h1>
        <p className="text-white/80 mt-2">Overview of Bulawayo Polytechnic student services and operations.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatCard 
            key={index} 
            title={stat.title} 
            value={stat.value} 
            icon={stat.icon} 
            trend={stat.trend} 
          />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Activity */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex items-center justify-between">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <MessageSquareWarning className="text-poly-red w-5 h-5" />
              Recent Complaints
            </h2>
            <button className="text-poly-red text-sm font-bold hover:underline flex items-center gap-1">
              View All <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
          <div className="divide-y divide-gray-100">
            {recentComplaints.map((item) => (
              <div key={item.id} className="p-6 flex items-center justify-between hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-poly-black font-bold">
                    {item.student[0]}
                  </div>
                  <div>
                    <h4 className="font-bold text-poly-black">{item.subject}</h4>
                    <p className="text-gray-500 text-xs">{item.student} • {item.time}</p>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border flex items-center gap-1 ${
                  item.status === 'Resolved' ? 'bg-green-100 text-green-700 border-green-200' :
                  item.status === 'In Progress' ? 'bg-poly-red/10 text-poly-red border-poly-red/20' :
                  'bg-poly-gold/10 text-poly-black border-poly-gold/20'
                }`}>
                  {item.status === 'Resolved' ? <CheckCircle2 className="w-3 h-3" /> :
                   item.status === 'In Progress' ? <Clock className="w-3 h-3" /> :
                   <AlertCircle className="w-3 h-3" />}
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* System Health / Quick Actions */}
        <div className="space-y-6">
          <div className="bg-poly-black text-white p-8 rounded-2xl relative overflow-hidden">
            <h2 className="text-2xl font-bold mb-2">Quick Actions</h2>
            <p className="text-white/60 mb-6">Common administrative tasks.</p>
            <div className="grid grid-cols-2 gap-4">
              <button className="bg-poly-red hover:bg-poly-red/90 p-4 rounded-xl text-center transition-all group">
                <Megaphone className="w-6 h-6 mx-auto mb-2 text-poly-gold group-hover:scale-110 transition-transform" />
                <span className="text-sm font-bold">Post News</span>
              </button>
              <button className="bg-white/10 hover:bg-white/20 p-4 rounded-xl text-center transition-all group">
                <Users className="w-6 h-6 mx-auto mb-2 text-poly-gold group-hover:scale-110 transition-transform" />
                <span className="text-sm font-bold">User Mgmt</span>
              </button>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <h3 className="font-bold mb-4">Complaint Status Distribution</h3>
            <div className="space-y-4">
              {[
                { label: 'Resolved', count: 156, color: 'bg-green-500', total: 200 },
                { label: 'In Progress', count: 32, color: 'bg-poly-red', total: 200 },
                { label: 'Pending', count: 12, color: 'bg-poly-gold', total: 200 },
              ].map((item) => (
                <div key={item.label}>
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span>{item.label}</span>
                    <span>{item.count}</span>
                  </div>
                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${(item.count / item.total) * 100}%` }}
                      className={`h-full ${item.color}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
