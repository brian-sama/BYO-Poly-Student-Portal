
import React, { useState } from 'react';
import { LogIn, UserPlus } from 'lucide-react';
import { motion } from 'motion/react';

interface LoginProps {
  onLogin: (email: string, role: 'student' | 'admin') => void;
  onSwitchToRegister: () => void;
}

export default function Login({ onLogin, onSwitchToRegister }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'student' | 'admin'>('student');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(email, role);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-poly-bg p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border-t-8 border-poly-red">
          <div className="p-8 text-center bg-gray-50 border-b">
            <div className="w-20 h-20 bg-poly-red rounded-full mx-auto flex items-center justify-center text-white font-bold text-3xl border-4 border-poly-gold shadow-lg mb-4">
              BP
            </div>
            <h1 className="text-2xl font-display font-bold text-poly-black">Student Portal</h1>
            <p className="text-gray-500 text-sm mt-1">Bulawayo Polytechnic</p>
            <div className="w-16 h-1 bg-poly-red mx-auto mt-4 rounded-full" />
          </div>

          <form onSubmit={handleSubmit} className="p-8 space-y-6">
            <div className="flex bg-gray-100 p-1 rounded-lg">
              <button
                type="button"
                onClick={() => setRole('student')}
                className={`flex-1 py-2 text-sm font-semibold rounded-md transition-all ${
                  role === 'student' ? 'bg-white text-poly-red shadow-sm' : 'text-gray-500 hover:text-poly-black'
                }`}
              >
                Student
              </button>
              <button
                type="button"
                onClick={() => setRole('admin')}
                className={`flex-1 py-2 text-sm font-semibold rounded-md transition-all ${
                  role === 'admin' ? 'bg-white text-poly-red shadow-sm' : 'text-gray-500 hover:text-poly-black'
                }`}
              >
                Administrator
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Email Address</label>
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
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 accent-poly-red" />
                <span className="text-sm text-gray-600">Remember me</span>
              </label>
              <a href="#" className="text-sm text-poly-red font-semibold hover:text-poly-gold transition-colors">
                Forgot Password?
              </a>
            </div>

            <button type="submit" className="poly-button w-full py-3 text-lg hover:shadow-lg hover:shadow-poly-red/20 group">
              <LogIn className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              Sign In
            </button>

            <div className="text-center pt-4 border-t">
              <p className="text-sm text-gray-600">
                Don't have an account?{' '}
                <button 
                  type="button"
                  onClick={onSwitchToRegister}
                  className="text-poly-red font-bold hover:text-poly-gold transition-colors"
                >
                  Register Now
                </button>
              </p>
            </div>
          </form>
        </div>
        
        <p className="text-center text-gray-400 text-xs mt-8">
          © {new Date().getFullYear()} Bulawayo Polytechnic. All rights reserved.
        </p>
      </motion.div>
    </div>
  );
}
