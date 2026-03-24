import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User, UserRole } from './types';

// Components
import Sidebar from './components/Sidebar';
import Header from './components/Header';

// Pages
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Announcements from './pages/Announcements';
import Complaints from './pages/Complaints';
import Timetable from './pages/Timetable';
import Documents from './pages/Documents';
import AdminDashboard from './pages/AdminDashboard';
import ManageComplaints from './pages/ManageComplaints';
import PostAnnouncement from './pages/PostAnnouncement';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [isRegistering, setIsRegistering] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate initial loading
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleLogin = (email: string, role: UserRole) => {
    const mockUser: User = {
      id: '1',
      name: role === 'admin' ? 'Admin User' : 'Student User',
      email: email,
      role: role,
      studentId: role === 'student' ? 'BP-2026-0001' : undefined,
      department: 'Information Technology'
    };
    setUser(mockUser);
    setActiveTab(role === 'admin' ? 'admin-dashboard' : 'dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setActiveTab('dashboard');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-poly-bg">
        <div className="w-20 h-20 bg-poly-red rounded-full flex items-center justify-center text-white font-bold text-3xl border-4 border-poly-gold animate-bounce shadow-xl">
          BP
        </div>
        <p className="mt-4 text-poly-black font-display font-bold text-xl tracking-widest animate-pulse">
          BULAWAYO POLYTECHNIC
        </p>
      </div>
    );
  }

  if (!user) {
    return isRegistering ? (
      <Register onSwitchToLogin={() => setIsRegistering(false)} />
    ) : (
      <Login 
        onLogin={handleLogin} 
        onSwitchToRegister={() => setIsRegistering(true)} 
      />
    );
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'announcements': return <Announcements />;
      case 'complaints': return <Complaints />;
      case 'timetable': return <Timetable />;
      case 'documents': return <Documents />;
      case 'admin-dashboard': return <AdminDashboard />;
      case 'manage-complaints': return <ManageComplaints />;
      case 'post-announcement': return <PostAnnouncement />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-poly-bg">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        role={user.role} 
        onLogout={handleLogout}
      />
      
      <div className="ml-64 min-h-screen flex flex-col">
        <Header user={user} />
        
        <main className="flex-1 p-8 mt-16 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </main>

        <footer className="p-8 border-t border-gray-200 text-center text-gray-400 text-sm">
          <p>© {new Date().getFullYear()} Bulawayo Polytechnic Student Portal. All rights reserved.</p>
          <p className="mt-1">Designed for Excellence in Education and Training.</p>
        </footer>
      </div>
    </div>
  );
}
