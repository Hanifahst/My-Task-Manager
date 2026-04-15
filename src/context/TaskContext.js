import React, { createContext, useState } from "react";

// Inisialisasi Context
export const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);

  // Fungsi untuk menambah tugas baru
  const addTask = (title) => {
    const newTask = { id: Date.now(), title, completed: false };
    setTasks([...tasks, newTask]);
  };

  // Fungsi untuk menandai tugas selesai
  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  // Fungsi untuk menghapus satu tugas
  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  // Fungsi untuk menghapus semua tugas
  const clearAll = () => setTasks([]);

  return (
    <TaskContext.Provider value={{ tasks, addTask, toggleTask, deleteTask, clearAll }}>
      {children}
    </TaskContext.Provider>
  );
};
