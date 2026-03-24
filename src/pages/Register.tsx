
import React, { useState } from 'react';
import { UserPlus, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';

interface RegisterProps {
  onSwitchToLogin: () => void;
}

export default function Register({ onSwitchToLogin }: RegisterProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [studentId, setStudentId] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Registration successful! Please login.');
    onSwitchToLogin();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-poly-bg p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-lg"
      >
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border-t-8 border-poly-red">
          <div className="p-8 text-center bg-gray-50 border-b relative">
            <button 
              onClick={onSwitchToLogin}
              className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 hover:text-poly-red transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <h1 className="text-2xl font-display font-bold text-poly-black">Create Account</h1>
            <p className="text-gray-500 text-sm mt-1">Join the Bulawayo Polytechnic Portal</p>
          </div>

          <form onSubmit={handleSubmit} className="p-8 space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  className="poly-input"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Student ID</label>
                <input
                  type="text"
                  required
                  className="poly-input"
                  placeholder="BP-2026-XXXX"
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Institutional Email</label>
              <input
                type="email"
                required
                className="poly-input"
                placeholder="name@bulawayopoly.ac.zw"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Department</label>
              <select className="poly-input">
                <option>Information Technology</option>
                <option>Applied Science</option>
                <option>Engineering</option>
                <option>Commerce</option>
                <option>Hospitality</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Password</label>
              <input
                type="password"
                required
                className="poly-input"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="flex items-start gap-2 pt-2">
              <input type="checkbox" required className="w-4 h-4 mt-1 accent-poly-red" />
              <p className="text-xs text-gray-500 leading-relaxed">
                I agree to the Bulawayo Polytechnic <a href="#" className="text-poly-red font-bold hover:underline">Terms of Service</a> and <a href="#" className="text-poly-red font-bold hover:underline">Privacy Policy</a>.
              </p>
            </div>

            <button type="submit" className="poly-button w-full py-3 text-lg mt-4">
              <UserPlus className="w-5 h-5" />
              Create Account
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
