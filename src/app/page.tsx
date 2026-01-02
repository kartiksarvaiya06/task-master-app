
'use client';

import { useState, useMemo, useEffect } from 'react';
import { Header } from '@/components/Header';
import TaskForm from '@/components/TaskForm';
import TaskList from '@/components/TaskList';
import TaskFilters from '@/components/TaskFilters';
import { useTasks } from '@/lib/hooks/use-tasks';
import type { TaskCategory } from '@/lib/types';
import { Progress } from '@/components/ui/progress';
import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';

type SortOrder = 'newest' | 'oldest' | 'dueDate';

export default function Home() {
  const { user, loading } = useAuth();
  const { tasks, addTask, deleteTask, toggleTaskCompletion } = useTasks();
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<TaskCategory | 'All'>('All');
  const [sortOrder, setSortOrder] = useState<SortOrder>('newest');
  const router = useRouter();

  const filteredAndSortedTasks = useMemo(() => {
    let filtered = tasks;

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(task =>
        task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.description?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by category
    if (categoryFilter !== 'All') {
      filtered = filtered.filter(task => task.category === categoryFilter);
    }

    // Sort tasks
    const sorted = [...filtered].sort((a, b) => {
      switch (sortOrder) {
        case 'dueDate':
          if (!a.dueDate) return 1;
          if (!b.dueDate) return -1;
          return a.dueDate.getTime() - b.dueDate.getTime();
        case 'oldest':
          return a.createdAt.getTime() - b.createdAt.getTime();
        case 'newest':
        default:
          return b.createdAt.getTime() - a.createdAt.getTime();
      }
    });

    return sorted;
  }, [tasks, searchTerm, categoryFilter, sortOrder]);
  
  const completedTasksCount = useMemo(() => tasks.filter(t => t.completed).length, [tasks]);
  const progressPercentage = tasks.length > 0 ? (completedTasksCount / tasks.length) * 100 : 0;
  
  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);
  
  if (loading || !user) {
    return <div className="flex items-center justify-center h-screen"><p>Loading tasks...</p></div>;
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 w-full max-w-4xl px-4 py-8 mx-auto md:px-6">
        <div className="grid gap-12">
          <TaskForm addTask={addTask} />
          
          <div className="space-y-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <h2 className="text-2xl font-bold font-headline">Your Tasks</h2>
              <TaskFilters
                onSearchChange={setSearchTerm}
                onCategoryChange={setCategoryFilter}
                onSortChange={setSortOrder}
                activeCategory={categoryFilter}
              />
            </div>

            {tasks.length > 0 && (
              <div className="space-y-2">
                  <div className="flex justify-between text-sm text-muted-foreground">
                      <span>Progress</span>
                      <span>{completedTasksCount} of {tasks.length} completed</span>
                  </div>
                  <Progress value={progressPercentage} className="h-2" />
              </div>
            )}

            <TaskList 
              tasks={filteredAndSortedTasks} 
              onDeleteTask={deleteTask}
              onToggleTask={toggleTaskCompletion}
            />
          </div>
        </div>
      </main>
      <footer className="py-6 text-sm text-center border-t text-muted-foreground">
        <p>Created for the modern achiever by Task Master.</p>
      </footer>
    </div>
  );
}
