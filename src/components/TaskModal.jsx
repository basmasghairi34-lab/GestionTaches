import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useTasks } from '../contexts/TaskContext';

export default function TaskModal({ isOpen, onClose }) {
  const { add } = useTasks();
  const [title, setTitle] = useState('');
  const [status, setStatus] = useState('todo');
  const [category, setCategory] = useState('Design');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    setLoading(true);
    await add({
      content: title,
      status,
      category,
    });
    setLoading(false);
    setTitle('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className="bg-card w-full max-w-lg rounded-2xl shadow-2xl border border-border overflow-hidden"
        >
          <div className="flex justify-between items-center p-5 border-b border-border">
            <h3 className="text-xl font-bold">Create New Task</h3>
            <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              <X className="w-5 h-5 text-slate-500" />
            </button>
          </div>
          
          <form onSubmit={handleSubmit} className="p-5 space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Task Title</label>
              <input 
                type="text" autoFocus required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="What needs to be done?"
                className="w-full bg-slate-50 dark:bg-slate-900/50 border border-border focus:border-primary-500 rounded-xl px-4 py-3 text-sm outline-none transition-all shadow-sm focus:ring-4 focus:ring-primary-500/10"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Status</label>
                <select 
                  value={status} onChange={(e) => setStatus(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-900/50 border border-border focus:border-primary-500 rounded-xl px-4 py-3 text-sm outline-none transition-all shadow-sm focus:ring-4 focus:ring-primary-500/10 appearance-none text-foreground cursor-pointer"
                >
                  <option value="todo">To Do</option>
                  <option value="inProgress">In Progress</option>
                  <option value="review">Review</option>
                  <option value="done">Done</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Category</label>
                <select 
                  value={category} onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-900/50 border border-border focus:border-primary-500 rounded-xl px-4 py-3 text-sm outline-none transition-all shadow-sm focus:ring-4 focus:ring-primary-500/10 appearance-none text-foreground cursor-pointer"
                >
                  <option value="Design">Design</option>
                  <option value="Development">Development</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Sales">Sales</option>
                </select>
              </div>
            </div>

            <div className="pt-4 flex justify-end space-x-3">
              <button type="button" onClick={onClose} className="px-5 py-2.5 rounded-xl font-medium hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                Cancel
              </button>
              <button type="submit" disabled={loading} className="bg-primary-500 hover:bg-primary-600 text-white px-6 py-2.5 rounded-xl font-medium shadow-lg shadow-primary-500/30 transition-all active:scale-95 disabled:opacity-70 disabled:active:scale-100">
                {loading ? 'Saving...' : 'Create Task'}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
