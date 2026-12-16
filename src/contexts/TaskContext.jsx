import React, { createContext, useContext, useEffect, useState } from 'react';
import { subscribeToTasks, createTask, updateTask, deleteTask } from '../services/db';
import { useAuth } from './AuthContext';

const TaskContext = createContext();

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const { currentUser } = useAuth();

  useEffect(() => {
    if (!currentUser) {
      setTasks([]);
      setLoading(false);
      return;
    }
    
    // Subscribe to all real-time tasks from Firebase
    const unsubscribe = subscribeToTasks((fetchedTasks) => {
      setTasks(fetchedTasks);
      setLoading(false);
    });
    
    return unsubscribe;
  }, [currentUser]);

  const add = async (taskData) => {
    if (!currentUser) return;
    return await createTask({ 
      ...taskData, 
      creatorId: currentUser.uid, 
      assignees: taskData.assignees || [currentUser.uid],
      comments: 0,
      attachments: 0
    });
  };
  
  const update = async (id, updates) => {
    return await updateTask(id, updates);
  };
  
  const remove = async (id) => {
    return await deleteTask(id);
  };

  return (
    <TaskContext.Provider value={{ tasks, loading, add, update, remove }}>
      {children}
    </TaskContext.Provider>
  );
}

export const useTasks = () => useContext(TaskContext);
