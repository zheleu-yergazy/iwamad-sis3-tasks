import { createContext, useContext, useState, type ReactNode } from 'react';
import { initialTasks, type Task } from '../data/tasks';

type TasksContextValue = {
  tasks: Task[];
  addTask: (title: string) => void;
  deleteTask: (id: number) => void;
};

const TasksContext = createContext<TasksContextValue | null>(null);

export function TasksProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  function addTask(title: string) {
    const newId = Math.max(0, ...tasks.map((t) => t.id)) + 1;
    const newTask: Task = { id: newId, title, done: false };
    setTasks((prev) => [newTask, ...prev]);
  }

  function deleteTask(id: number) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <TasksContext.Provider value={{ tasks, addTask, deleteTask }}>
      {children}
    </TasksContext.Provider>
  );
}

export function useTasks(): TasksContextValue {
  const ctx = useContext(TasksContext);
  if (!ctx) {
    throw new Error('useTasks must be used inside TasksProvider');
  }
  return ctx;
}