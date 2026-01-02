'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Task, TaskCategory } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

const TASKS_STORAGE_KEY = 'task-master-tasks';

// Helper to revive dates from JSON
const reviveDates = (key: string, value: any) => {
  if (key === 'dueDate' || key === 'createdAt') {
    if (value) return new Date(value);
  }
  return value;
};

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const { toast } = useToast();
  const [isInitialLoad, setIsInitialLoad] = useState(true);

  useEffect(() => {
    try {
      const storedTasks = localStorage.getItem(TASKS_STORAGE_KEY);
      if (storedTasks) {
        const parsedTasks = JSON.parse(storedTasks, reviveDates) as Task[];
        setTasks(parsedTasks);
      }
    } catch (error) {
      console.error('Failed to load tasks from localStorage', error);
      toast({
        title: 'Error',
        description: 'Could not load your tasks. Starting fresh.',
        variant: 'destructive',
      });
    }
    setIsInitialLoad(false);
  }, [toast]);

  useEffect(() => {
    if (!isInitialLoad) {
      try {
        localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
      } catch (error) {
        console.error('Failed to save tasks to localStorage', error);
        toast({
          title: 'Error',
          description: 'Could not save your tasks.',
          variant: 'destructive',
        });
      }
    }
  }, [tasks, isInitialLoad, toast]);

  const addTask = useCallback((title: string, description?: string, dueDate?: Date, category: TaskCategory = 'Other') => {
    if (!title.trim()) {
        toast({
            title: 'Task title is required',
            variant: 'destructive',
        });
        return;
    }
    const newTask: Task = {
      id: crypto.randomUUID(),
      title,
      description,
      dueDate,
      completed: false,
      category,
      createdAt: new Date(),
    };
    setTasks(prevTasks => [newTask, ...prevTasks]);
  }, [toast]);

  const deleteTask = useCallback((id: string) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
    toast({
      description: 'Task has been deleted.',
    });
  }, [toast]);

  const toggleTaskCompletion = useCallback((id: string) => {
    let taskTitle = '';
    setTasks(prevTasks =>
      prevTasks.map(task => {
        if (task.id === id) {
          taskTitle = task.title;
          const updatedTask = { ...task, completed: !task.completed };
          if (updatedTask.completed) {
            toast({
              title: 'Task Completed!',
              description: `Great job on finishing "${taskTitle}".`,
              variant: 'default',
              className: 'bg-accent text-accent-foreground border-accent'
            });
          }
          return updatedTask;
        }
        return task;
      })
    );
  }, [toast]);

  return { tasks, addTask, deleteTask, toggleTaskCompletion };
}
