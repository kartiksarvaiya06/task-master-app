'use client';

import type { Task } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CalendarIcon, Trash2 } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

interface TaskItemProps {
  task: Task;
  onDelete: (id: string) => void;
  onToggle: (id:string) => void;
}

export default function TaskItem({ task, onDelete, onToggle }: TaskItemProps) {
  const isOverdue = task.dueDate && !task.completed ? new Date(task.dueDate) < new Date() : false;

  const categoryColors: { [key: string]: string } = {
    Work: 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/50 dark:text-blue-300 dark:border-blue-800',
    Personal: 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900/50 dark:text-green-300 dark:border-green-800',
    Shopping: 'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/50 dark:text-yellow-300 dark:border-yellow-800',
    Other: 'bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:border-gray-600',
  }
  
  return (
    <Card 
      className={cn(
        "transition-all hover:shadow-md",
        task.completed && "bg-card/50 opacity-70"
      )}
    >
      <CardContent className="flex items-center gap-4 p-4">
        <Checkbox
          id={`task-${task.id}`}
          checked={task.completed}
          onCheckedChange={() => onToggle(task.id)}
          aria-label={`Mark task "${task.title}" as ${task.completed ? 'incomplete' : 'complete'}`}
          className="w-5 h-5"
        />
        <div className="flex-1 grid gap-1">
          <label 
            htmlFor={`task-${task.id}`}
            className={cn("font-medium cursor-pointer", task.completed && "line-through text-muted-foreground")}
          >
            {task.title}
          </label>
          {task.description && (
            <p className={cn("text-sm text-muted-foreground", task.completed && "line-through")}>
              {task.description}
            </p>
          )}
          <div className="flex items-center gap-4 pt-1 text-xs text-muted-foreground">
             <Badge variant="outline" className={cn("text-xs", categoryColors[task.category])}>
              {task.category}
            </Badge>
            {task.dueDate && (
              <div className={cn(
                  "flex items-center gap-1",
                  isOverdue && "text-destructive font-medium"
              )}>
                <CalendarIcon className="w-3.5 h-3.5" />
                <span>{format(task.dueDate, 'MMM d, yyyy')}</span>
              </div>
            )}
          </div>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onDelete(task.id)}
          aria-label={`Delete task "${task.title}"`}
          className="text-muted-foreground hover:text-destructive shrink-0"
        >
          <Trash2 className="w-4 h-4" />
        </Button>
      </CardContent>
    </Card>
  );
}
