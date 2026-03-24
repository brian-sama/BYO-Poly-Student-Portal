
import React from 'react';
import { Files, Download, FileText, FileImage, FileCode, Search, Filter } from 'lucide-react';
import { motion } from 'motion/react';
import { Document } from '../types';

export default function Documents() {
  const documents: Document[] = [
    { id: '1', name: 'Semester 1 Exam Timetable.pdf', type: 'PDF', size: '1.2 MB', date: '2026-03-01' },
    { id: '2', name: 'Student Handbook 2026.pdf', type: 'PDF', size: '4.5 MB', date: '2026-01-15' },
    { id: '3', name: 'Campus Map.jpg', type: 'Image', size: '2.1 MB', date: '2026-01-10' },
    { id: '4', name: 'Web Dev Project Guidelines.docx', type: 'Word', size: '850 KB', date: '2026-02-20' },
    { id: '5', name: 'Fee Structure S1 2026.pdf', type: 'PDF', size: '500 KB', date: '2026-01-05' },
  ];

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'PDF': return <FileText className="w-8 h-8 text-red-500" />;
      case 'Image': return <FileImage className="w-8 h-8 text-blue-500" />;
      default: return <FileCode className="w-8 h-8 text-poly-gold" />;
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-poly-black">Document Repository</h1>
          <p className="text-gray-500 mt-1">Access official forms, guides, and academic materials.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search documents..." 
              className="pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-poly-red/20 focus:border-poly-red outline-none transition-all"
            />
          </div>
          <button className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <Filter className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {documents.map((doc, index) => (
          <motion.div
            key={doc.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            className="poly-card p-6 group"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-gray-50 rounded-xl group-hover:bg-poly-red/5 transition-colors">
                {getFileIcon(doc.type)}
              </div>
              <button className="p-2 text-gray-400 hover:text-poly-red hover:bg-poly-red/10 rounded-full transition-all">
                <Download className="w-5 h-5" />
              </button>
            </div>
            
            <h3 className="font-bold text-poly-black line-clamp-2 mb-2 group-hover:text-poly-red transition-colors">
              {doc.name}
            </h3>
            
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{doc.size}</span>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{doc.date}</span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-poly-black rounded-2xl p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 bg-poly-gold rounded-full flex items-center justify-center text-poly-black">
            <Files className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-2xl font-bold">Need a specific form?</h2>
            <p className="text-white/60">Contact the registry office if you can't find what you're looking for.</p>
          </div>
        </div>
        <button className="poly-button-gold px-8 py-3 text-lg">
          Contact Registry
        </button>
      </div>
    </div>
  );
}
