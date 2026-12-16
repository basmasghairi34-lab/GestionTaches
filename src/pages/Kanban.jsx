import React, { useState, useEffect } from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { motion } from 'framer-motion';
import { Plus, MoreHorizontal, Calendar, MessageSquare, Paperclip } from 'lucide-react';
import { useTasks } from '../contexts/TaskContext';
import TaskModal from '../components/TaskModal';

const defaultColumns = {
  todo: { id: 'todo', title: 'To Do', taskIds: [] },
  inProgress: { id: 'inProgress', title: 'In Progress', taskIds: [] },
  review: { id: 'review', title: 'In Review', taskIds: [] },
  done: { id: 'done', title: 'Done', taskIds: [] },
};

const getCategoryColor = (category) => {
  switch(category) {
    case 'Design': return 'bg-purple-100 text-purple-600 dark:bg-purple-500/20 dark:text-purple-400 relative before:bg-purple-500';
    case 'Development': return 'bg-blue-100 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400 relative before:bg-blue-500';
    case 'Marketing': return 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400 relative before:bg-emerald-500';
    case 'Sales': return 'bg-amber-100 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400 relative before:bg-amber-500';
    default: return 'bg-slate-100 text-slate-600 dark:bg-slate-500/20 dark:text-slate-400 relative before:bg-slate-500';
  }
};

export default function Kanban() {
  const { tasks, update, loading } = useTasks();
  const [columns, setColumns] = useState(defaultColumns);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    // Process flat tasks array into grouped columns
    const initialCols = {
      todo: { id: 'todo', title: 'To Do', taskIds: [] },
      inProgress: { id: 'inProgress', title: 'In Progress', taskIds: [] },
      review: { id: 'review', title: 'In Review', taskIds: [] },
      done: { id: 'done', title: 'Done', taskIds: [] },
    };

    tasks.forEach(task => {
      const status = task.status || 'todo';
      if (initialCols[status]) {
        initialCols[status].taskIds.push(task.id);
      } else {
        initialCols.todo.taskIds.push(task.id);
      }
    });

    setColumns(initialCols);
  }, [tasks]);

  const onDragEnd = async (result) => {
    const { destination, source, draggableId } = result;
    if (!destination) return;
    if (destination.droppableId === source.droppableId && destination.index === source.index) return;

    // Optimistic UI Update
    const start = columns[source.droppableId];
    const finish = columns[destination.droppableId];

    if (start === finish) {
      const newTaskIds = Array.from(start.taskIds);
      newTaskIds.splice(source.index, 1);
      newTaskIds.splice(destination.index, 0, draggableId);
      setColumns({ ...columns, [start.id]: { ...start, taskIds: newTaskIds } });
      return;
    }

    const startTaskIds = Array.from(start.taskIds);
    startTaskIds.splice(source.index, 1);
    
    const finishTaskIds = Array.from(finish.taskIds);
    finishTaskIds.splice(destination.index, 0, draggableId);

    setColumns({
      ...columns,
      [start.id]: { ...start, taskIds: startTaskIds },
      [finish.id]: { ...finish, taskIds: finishTaskIds },
    });

    // Save to Firebase backend
    await update(draggableId, { status: finish.id });
  };

  const getTaskMap = () => {
    return tasks.reduce((acc, t) => { acc[t.id] = t; return acc; }, {});
  };
  const taskMap = getTaskMap();

  return (
    <>
      <div className="h-full flex flex-col pb-10">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-800 to-slate-500 dark:from-white dark:to-slate-400">Task Board</h1>
            <p className="text-slate-500 dark:text-slate-400 mt-1">Manage progress with Kanban</p>
          </div>
          <button onClick={() => setIsModalOpen(true)} className="bg-primary-500 hover:bg-primary-600 text-white px-5 py-2.5 rounded-xl font-medium shadow-lg shadow-primary-500/30 transition-all active:scale-95 flex items-center cursor-pointer">
            <Plus className="w-5 h-5 mr-1" /> New Task
          </button>
        </div>

        {loading ? (
          <div className="flex-1 flex items-center justify-center">
            <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="flex-1 overflow-x-auto min-h-[600px] flex gap-6 pb-4 cursor-grab active:cursor-grabbing scrollbar-hide">
            <DragDropContext onDragEnd={onDragEnd}>
              {Object.values(columns).map((column) => (
                <div key={column.id} className="min-w-[320px] w-[320px] flex flex-col bg-slate-50/50 dark:bg-slate-800/30 rounded-2xl p-4 border border-border/50">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-semibold text-sm uppercase tracking-wider">{column.title} <span className="ml-2 text-slate-400 font-normal">({column.taskIds.length})</span></h3>
                    <button className="p-1 hover:bg-slate-200 dark:hover:bg-slate-700 rounded text-slate-400 transition-colors"><MoreHorizontal className="w-4 h-4"/></button>
                  </div>
                  
                  <Droppable droppableId={column.id}>
                    {(provided, snapshot) => (
                      <div 
                        ref={provided.innerRef} 
                        {...provided.droppableProps}
                        className={`flex-1 flex flex-col gap-3 min-h-[150px] transition-colors rounded-xl ${snapshot.isDraggingOver ? 'bg-primary-50/50 dark:bg-primary-900/10 border-2 border-primary-500/20 border-dashed' : ''}`}
                      >
                        {column.taskIds.map((taskId, index) => {
                          const task = taskMap[taskId];
                          if (!task) return null;
                          return (
                            <Draggable key={task.id} draggableId={task.id} index={index}>
                              {(provided, snapshot) => (
                                <div
                                  ref={provided.innerRef}
                                  {...provided.draggableProps}
                                  {...provided.dragHandleProps}
                                  className={`glass-card rounded-xl p-4 group select-none shadow-sm ${snapshot.isDragging ? 'shadow-xl scale-105 rotate-2 z-50 ring-2 ring-primary-500/50 cursor-grabbing' : 'hover:shadow-md cursor-grab transition-shadow'}`}
                                >
                                  <div className="flex justify-between items-start mb-3">
                                    <span className={`text-[10px] uppercase font-bold px-2 py-1 flex items-center gap-1.5 rounded-full ${getCategoryColor(task.category)}`}>
                                      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-80 block"></span>
                                      {task.category || "General"}
                                    </span>
                                  </div>
                                  <p className="font-medium text-sm leading-relaxed mb-4">{task.content || task.title}</p>
                                  
                                  <div className="flex justify-between items-center text-slate-400 text-xs">
                                    <div className="flex space-x-3">
                                      {task.comments > 0 && <span className="flex items-center space-x-1"><MessageSquare className="w-3.5 h-3.5"/><span>{task.comments}</span></span>}
                                      {task.attachments > 0 && <span className="flex items-center space-x-1"><Paperclip className="w-3.5 h-3.5"/><span>{task.attachments}</span></span>}
                                    </div>
                                    <div className="flex items-center space-x-1 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded text-slate-500">
                                      <Calendar className="w-3 h-3"/> <span>{new Date(task.createdAt || Date.now()).toLocaleDateString('en-US', {month: 'short', day: 'numeric'})}</span>
                                    </div>
                                  </div>
                                </div>
                              )}
                            </Draggable>
                          );
                        })}
                        {provided.placeholder}
                      </div>
                    )}
                  </Droppable>

                  <button onClick={() => setIsModalOpen(true)} className="mt-4 flex items-center justify-center space-x-2 py-3 rounded-xl border-2 border-dashed border-border/60 text-slate-500 hover:text-primary-500 hover:border-primary-500/50 hover:bg-primary-50/50 dark:hover:bg-primary-900/20 transition-all cursor-pointer">
                    <Plus className="w-4 h-4" /> <span>Add Task</span>
                  </button>
                </div>
              ))}
            </DragDropContext>
          </div>
        )}
      </div>

      <TaskModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
