import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import Kanban from './pages/Kanban';
import CalendarView from './pages/CalendarView';
import Login from './pages/Login';
import Register from './pages/Register';

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="tasks" element={<Kanban />} />
        <Route path="calendar" element={<CalendarView />} />
        <Route path="team" element={<div className="h-full flex flex-col items-center justify-center text-slate-400"><div className="text-6xl mb-4">👥</div><h2 className="text-xl font-bold">Team Page</h2><p>Coming Soon</p></div>} />
        <Route path="settings" element={<div className="h-full flex flex-col items-center justify-center text-slate-400"><div className="text-6xl mb-4">⚙️</div><h2 className="text-xl font-bold">Settings</h2><p>Coming Soon</p></div>} />
      </Route>
    </Routes>
  );
}
