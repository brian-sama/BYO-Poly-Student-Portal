
import React, { useState } from 'react';
import { Megaphone, Send, Image, Link, Clock, Trash2, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function PostAnnouncement() {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('General');
  const [content, setContent] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Announcement posted successfully!');
    setTitle('');
    setContent('');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display font-bold text-poly-black">Post New Announcement</h1>
          <p className="text-gray-500 mt-1">Broadcast official news to the entire student body.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 space-y-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Announcement Title</label>
                <input
                  type="text"
                  required
                  className="poly-input text-lg font-semibold"
                  placeholder="e.g., End of Semester Exam Dates"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Category</label>
                  <select 
                    className="poly-input"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                  >
                    <option>General</option>
                    <option>Academic</option>
                    <option>Event</option>
                    <option>Emergency</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Priority</label>
                  <select className="poly-input">
                    <option>Normal</option>
                    <option>High</option>
                    <option>Urgent</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Content</label>
                <textarea
                  required
                  rows={10}
                  className="poly-input resize-none"
                  placeholder="Write the full announcement details here..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                />
              </div>
            </div>

            <div className="flex items-center gap-4 pt-4 border-t">
              <button type="button" className="p-2 text-gray-500 hover:text-poly-red hover:bg-poly-red/10 rounded-lg transition-all">
                <Image className="w-5 h-5" />
              </button>
              <button type="button" className="p-2 text-gray-500 hover:text-poly-red hover:bg-poly-red/10 rounded-lg transition-all">
                <Link className="w-5 h-5" />
              </button>
              <div className="flex-1" />
              <button type="submit" className="poly-button px-8 py-3">
                <Send className="w-5 h-5" />
                Publish Now
              </button>
            </div>
          </form>
        </div>

        <div className="space-y-6">
          <div className="bg-poly-gold/10 p-6 rounded-2xl border border-poly-gold/30">
            <h3 className="font-bold text-poly-black flex items-center gap-2 mb-4">
              <AlertCircle className="w-5 h-5 text-poly-red" />
              Posting Tips
            </h3>
            <ul className="space-y-3 text-sm text-gray-700">
              <li className="flex gap-2">
                <span className="text-poly-red font-bold">•</span>
                Keep titles concise and descriptive.
              </li>
              <li className="flex gap-2">
                <span className="text-poly-red font-bold">•</span>
                Use categories correctly for better filtering.
              </li>
              <li className="flex gap-2">
                <span className="text-poly-red font-bold">•</span>
                Double check dates and times before publishing.
              </li>
            </ul>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5 text-poly-red" />
              Recent Posts
            </h3>
            <div className="space-y-4">
              {[1, 2].map((i) => (
                <div key={i} className="group cursor-pointer">
                  <h4 className="text-sm font-bold group-hover:text-poly-red transition-colors line-clamp-1">Graduation Ceremony 2026 Update</h4>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-[10px] text-gray-400">Yesterday</span>
                    <button className="text-gray-300 hover:text-red-500 transition-colors">
                      <Trash2 className="w-3 h-3" />
                    </button>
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
