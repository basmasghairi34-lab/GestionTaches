import React from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import { useTasks } from '../contexts/TaskContext';

export default function CalendarView() {
  const { tasks } = useTasks();

  const events = tasks.map(task => ({
    id: task.id,
    title: task.content || task.title || 'Untitled Task',
    date: task.dueDate ? new Date(task.dueDate).toISOString().split('T')[0] : new Date(task.createdAt || Date.now()).toISOString().split('T')[0],
    backgroundColor: task.category === 'Design' ? '#8b5cf6' : task.category === 'Development' ? '#0ea5e9' : task.category === 'Marketing' ? '#10b981' : '#f59e0b',
    borderColor: 'transparent'
  }));

  return (
    <div className="h-full flex flex-col pb-10">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-800 to-slate-500 dark:from-white dark:to-slate-400">Calendar</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Schedule and view your tasks</p>
        </div>
      </div>
      
      <div className="glass-card flex-1 rounded-2xl p-6 relative overflow-hidden min-h-[600px] z-0">
        <style dangerouslySetInnerHTML={{__html: `
          .fc { --fc-border-color: rgba(148, 163, 184, 0.2); --fc-text-color: inherit; --fc-today-bg-color: rgba(14, 165, 233, 0.05); }
          .dark .fc { --fc-border-color: rgba(51, 65, 85, 0.5); --fc-today-bg-color: rgba(14, 165, 233, 0.1); }
          .fc .fc-toolbar-title { font-size: 1.25rem !important; font-weight: 700; }
          .fc .fc-button-primary { background-color: var(--card) !important; border-color: var(--border) !important; color: var(--foreground) !important; text-transform: capitalize; border-radius: 8px; box-shadow: 0 1px 2px rgba(0,0,0,0.05); transition: all 0.2s;}
          .fc .fc-button-primary:hover { background-color: rgba(148, 163, 184, 0.1) !important; }
          .fc .fc-button-active { background-color: #0ea5e9 !important; border-color: #0ea5e9 !important; color: #fff !important; }
          .fc th { padding: 12px 0 !important; font-weight: 600; font-size: 0.875rem; color: #64748b; }
          .fc-event { border: none !important; border-radius: 4px !important; padding: 3px 6px; font-size: 0.75rem; font-weight: 500; cursor: pointer; transition: transform 0.2s; }
          .fc-event:hover { transform: translateY(-1px); box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1); }
        `}} />
        
        <FullCalendar
          plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
          initialView="dayGridMonth"
          headerToolbar={{
            left: 'prev,next today',
            center: 'title',
            right: 'dayGridMonth,timeGridWeek,timeGridDay'
          }}
          height="100%"
          editable={true}
          selectable={true}
          selectMirror={true}
          dayMaxEvents={true}
          events={events}
        />
      </div>
    </div>
  );
}
