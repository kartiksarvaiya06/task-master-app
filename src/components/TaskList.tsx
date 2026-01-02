'use client';

import type { Task } from '@/lib/types';
import TaskItem from './TaskItem';
import { FileQuestion } from 'lucide-react';

interface TaskListProps {
  tasks: Task[];
  onDeleteTask: (id: string) => void;
  onToggleTask: (id: string) => void;
}

export default function TaskList({ tasks, onDeleteTask, onToggleTask }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-16 text-center bg-card rounded-lg border-2 border-dashed">
        <FileQuestion className="w-16 h-16 text-muted-foreground" />
        <h3 className="text-xl font-semibold">No tasks found</h3>
        <p className="text-muted-foreground">
          Try adjusting your filters or create a new task to get started!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onDelete={onDeleteTask}
          onToggle={onToggleTask}
        />
      ))}
    </div>
  );
}
