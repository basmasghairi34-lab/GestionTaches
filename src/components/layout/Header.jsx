import React from 'react';
import { Moon, Sun, Bell, Search } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import { useAuth } from '../../contexts/AuthContext';
import { motion } from 'framer-motion';

export default function Header() {
  const { isDarkMode, toggleTheme } = useTheme();
  const { currentUser } = useAuth();

  return (
    <header className="h-20 px-8 flex items-center justify-between bg-background/80 backdrop-blur-md sticky top-0 z-10 border-b border-border transition-colors duration-300">
      <div className="flex-1 max-w-xl">
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-primary-500 transition-colors" />
          <input 
            type="text" 
            placeholder="Search tasks, projects, or people..." 
            className="w-full bg-slate-100 dark:bg-slate-800/50 border border-transparent focus:border-primary-500/30 rounded-full pl-10 pr-4 py-2.5 text-sm outline-none transition-all shadow-sm focus:shadow-primary-500/10 focus:bg-white dark:focus:bg-slate-800"
          />
        </div>
      </div>

      <div className="flex items-center space-x-6 ml-4">
        <button 
          onClick={toggleTheme}
          className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:focus:ring-offset-background"
        >
          {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>

        <button className="relative p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:focus:ring-offset-background">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-background"></span>
        </button>

        <div className="flex items-center space-x-3 pl-4 border-l border-border">
          <div className="text-right hidden md:block">
            <p className="text-sm font-semibold">{currentUser?.displayName}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 capitalize">{currentUser?.role}</p>
          </div>
          <motion.img 
            whileHover={{ scale: 1.05 }}
            src={currentUser?.photoURL} 
            alt="Profile" 
            className="w-10 h-10 rounded-full border-2 border-primary-500/20 object-cover bg-primary-100"
          />
        </div>
      </div>
    </header>
  );
}
