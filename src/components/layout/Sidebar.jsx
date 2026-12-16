import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  KanbanSquare, 
  Calendar, 
  Users, 
  Settings, 
  LogOut,
  Hexagon
} from 'lucide-react';
import { logoutUser } from '../../services/auth';
import clsx from 'clsx';

const navItems = [
  { icon: LayoutDashboard, label: 'Overview', path: '/' },
  { icon: KanbanSquare, label: 'Tasks', path: '/tasks' },
  { icon: Calendar, label: 'Calendar', path: '/calendar' },
  { icon: Users, label: 'Team', path: '/team' },
  { icon: Settings, label: 'Settings', path: '/settings' },
];

export default function Sidebar() {
  const handleLogout = async () => {
    try {
      await logoutUser();
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <aside className="w-64 border-r border-border bg-card/50 backdrop-blur-xl flex flex-col h-screen fixed left-0 top-0 z-20">
      <div className="p-6 flex items-center space-x-3">
        <div className="bg-primary-500/10 p-2 rounded-xl text-primary-500 flex-shrink-0">
          <Hexagon className="w-8 h-8 fill-primary-500/20" />
        </div>
        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-primary-400">NexTask</span>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => clsx(
              "flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 group relative",
              isActive 
                ? "bg-primary-500 text-white shadow-md shadow-primary-500/20" 
                : "text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-foreground"
            )}
          >
            {({ isActive }) => (
              <>
                <item.icon className={clsx("w-5 h-5 flex-shrink-0", isActive ? "text-white" : "text-slate-400 group-hover:text-primary-500")} />
                <span className="font-medium z-10">{item.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="absolute inset-0 border border-primary-400/30 rounded-xl bg-primary-500"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-border mt-auto">
        <button 
          onClick={handleLogout}
          className="flex flex-row items-center space-x-3 px-4 py-3 w-full rounded-xl text-slate-500 dark:text-slate-400 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-500 transition-colors duration-200"
        >
          <LogOut className="w-5 h-5 flex-shrink-0" />
          <span className="font-medium text-left">Logout</span>
        </button>
      </div>
    </aside>
  );
}
