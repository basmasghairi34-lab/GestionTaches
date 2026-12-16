import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar
} from 'recharts';
import { CheckCircle2, Clock, Users, Target, MoreVertical, Plus } from 'lucide-react';
import { useTasks } from '../contexts/TaskContext';
import TaskModal from '../components/TaskModal';

const activityData = [
  { name: 'Mon', completed: 4, new: 6 },
  { name: 'Tue', completed: 7, new: 5 },
  { name: 'Wed', completed: 5, new: 8 },
  { name: 'Thu', completed: 9, new: 4 },
  { name: 'Fri', completed: 6, new: 7 },
  { name: 'Sat', completed: 2, new: 2 },
  { name: 'Sun', completed: 3, new: 1 },
];

const teamData = [
  { name: 'Design', score: 85 },
  { name: 'Development', score: 92 },
  { name: 'Marketing', score: 78 },
  { name: 'Sales', score: 88 },
];

const StatCard = ({ title, value, icon: Icon, trend, colorClass, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.4 }}
    className="glass-card rounded-2xl p-6"
  >
    <div className="flex justify-between items-start">
      <div>
        <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">{title}</p>
        <h3 className="text-3xl font-bold mt-2">{value}</h3>
      </div>
      <div className={`p-3 rounded-xl ${colorClass}`}>
        <Icon className="w-6 h-6" />
      </div>
    </div>
    <div className="mt-4 flex items-center text-sm">
      <span className={trend > 0 ? "text-emerald-500 font-medium" : "text-rose-500 font-medium"}>
        {trend > 0 ? '+' : ''}{trend}%
      </span>
      <span className="text-slate-500 dark:text-slate-400 ml-2">vs last week</span>
    </div>
  </motion.div>
);

export default function Dashboard() {
  const { tasks } = useTasks();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.status === 'done').length,
    inProgress: tasks.filter(t => t.status === 'inProgress').length,
  };

  return (
    <>
      <div className="space-y-6 lg:space-y-8 h-full pb-10">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-800 to-slate-500 dark:from-white dark:to-slate-400">Dashboard</h1>
            <p className="text-slate-500 dark:text-slate-400 mt-1">Here's what's happening today.</p>
          </div>
          <button onClick={() => setIsModalOpen(true)} className="bg-primary-500 hover:bg-primary-600 text-white px-5 py-2.5 rounded-xl font-medium shadow-lg shadow-primary-500/30 transition-all active:scale-95 flex items-center cursor-pointer">
            <Plus className="w-5 h-5 mr-1" /> New Task
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard delay={0.1} title="Total Tasks" value={stats.total} icon={Target} trend={12} colorClass="bg-blue-100 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400" />
          <StatCard delay={0.2} title="Completed" value={stats.completed} icon={CheckCircle2} trend={8} colorClass="bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400" />
          <StatCard delay={0.3} title="In Progress" value={stats.inProgress} icon={Clock} trend={-4} colorClass="bg-amber-100 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400" />
          <StatCard delay={0.4} title="Team Members" value="4" icon={Users} trend={2} colorClass="bg-purple-100 text-purple-600 dark:bg-purple-500/20 dark:text-purple-400" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="lg:col-span-2 glass-card rounded-2xl p-6"
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-bold">Activity Overview</h2>
              <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"><MoreVertical className="w-5 h-5"/></button>
            </div>
            <div className="h-[300px] min-h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={activityData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorCompleted" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorNew" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8'}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8'}} />
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#cbd5e1" opacity={0.2} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', border: 'none', borderRadius: '12px', color: '#fff' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Area type="monotone" dataKey="completed" stroke="#0ea5e9" strokeWidth={3} fillOpacity={1} fill="url(#colorCompleted)" />
                  <Area type="monotone" dataKey="new" stroke="#8b5cf6" strokeWidth={3} fillOpacity={1} fill="url(#colorNew)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="glass-card rounded-2xl p-6"
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-bold">Team Performance</h2>
              <button className="text-slate-400 hover:text-slate-600"><MoreVertical className="w-5 h-5"/></button>
            </div>
            <div className="h-[300px] min-h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={teamData} layout="vertical" margin={{ top: 0, right: 0, left: 10, bottom: 0 }}>
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fill: '#94a3b8'}} width={80} />
                  <Tooltip cursor={{fill: 'transparent'}} contentStyle={{ borderRadius: '8px' }} />
                  <Bar dataKey="score" fill="#0ea5e9" radius={[0, 4, 4, 0]} barSize={20} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="glass-card rounded-2xl p-6 overflow-hidden"
        >
          <h2 className="text-lg font-bold mb-4">Recent Tasks</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border/50 text-slate-500 dark:text-slate-400 text-sm">
                  <th className="pb-3 font-medium cursor-pointer hover:text-foreground">Task Name</th>
                  <th className="pb-3 font-medium cursor-pointer hover:text-foreground">Status</th>
                  <th className="pb-3 font-medium cursor-pointer hover:text-foreground">Category</th>
                  <th className="pb-3 font-medium cursor-pointer hover:text-foreground">Created</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {tasks.slice(0, 5).map((task, i) => (
                  <tr key={task.id || i} className="border-b border-border/50 last:border-0 hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="py-4 font-medium">{task.content || task.title}</td>
                    <td className="py-4">
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-secondary text-foreground capitalize border border-border/50">
                        {task.status || "Todo"}
                      </span>
                    </td>
                    <td className="py-4 text-slate-500 font-medium">{task.category || "General"}</td>
                    <td className="py-4 text-slate-500">{new Date(task.createdAt || Date.now()).toLocaleDateString()}</td>
                  </tr>
                ))}
                {tasks.length === 0 && (
                  <tr><td colSpan="4" className="py-8 text-center text-slate-500">No tasks created yet. Click New Task to start!</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>

      <TaskModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
