
import React from 'react';
import { LucideIcon } from 'lucide-react';
import { motion } from 'motion/react';

interface StatCardProps {
  key?: React.Key;
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  color?: string;
}

export default function StatCard({ title, value, icon: Icon, trend, color = 'poly-red' }: StatCardProps) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="poly-card p-6 flex items-start justify-between"
    >
      <div>
        <p className="text-gray-500 text-sm font-medium uppercase tracking-wider">{title}</p>
        <h3 className="text-3xl font-bold mt-2 text-poly-black">{value}</h3>
        {trend && (
          <p className="text-xs text-green-600 font-medium mt-2 flex items-center gap-1">
            {trend}
          </p>
        )}
      </div>
      <div className={`p-3 rounded-lg bg-poly-gold/10 text-poly-gold`}>
        <Icon className="w-6 h-6" />
      </div>
    </motion.div>
  );
}
