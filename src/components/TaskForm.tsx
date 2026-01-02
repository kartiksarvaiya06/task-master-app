'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CalendarIcon, Plus, Sparkles, Wand2 } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import type { TaskCategory } from '@/lib/types';
import { taskCategories } from '@/lib/types';
import { suggestTasksBasedOnInput } from '@/ai/flows/suggest-tasks-based-on-input';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

interface TaskFormProps {
  addTask: (title: string, description?: string, dueDate?: Date, category?: TaskCategory) => void;
}

const getTimeOfDay = () => {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return 'morning';
  if (hour >= 12 && hour < 18) return 'afternoon';
  if (hour >= 18 && hour < 22) return 'evening';
  return 'night';
};

export default function TaskForm({ addTask }: TaskFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState<Date | undefined>();
  const [category, setCategory] = useState<TaskCategory>('Personal');

  const [aiInput, setAiInput] = useState('');
  const [suggestedTasks, setSuggestedTasks] = useState<string[]>([]);
  const [isSuggesting, setIsSuggesting] = useState(false);
  const { toast } = useToast();


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addTask(title, description, dueDate, category);
    setTitle('');
    setDescription('');
    setDueDate(undefined);
  };

  const handleGetSuggestions = async () => {
    if (!aiInput.trim()) return;
    setIsSuggesting(true);
    setSuggestedTasks([]);
    try {
      const result = await suggestTasksBasedOnInput({
        userInput: aiInput,
        timeOfDay: getTimeOfDay(),
      });
      setSuggestedTasks(result.suggestedTasks);
    } catch (error) {
      console.error('AI suggestion failed:', error);
      toast({
        title: 'Suggestion Failed',
        description: 'Could not get AI suggestions at this time.',
        variant: 'destructive',
      });
    } finally {
      setIsSuggesting(false);
    }
  };

  const addSuggestedTask = (taskTitle: string) => {
    addTask(taskTitle, '', undefined, 'Other');
    setSuggestedTasks(prev => prev.filter(t => t !== taskTitle));
    toast({
        title: 'Task Added',
        description: `"${taskTitle}" has been added to your list.`,
    })
  }

  return (
    <div className="grid gap-8 md:grid-cols-5">
      <Card className="md:col-span-3">
        <CardHeader>
          <CardTitle>Create a New Task</CardTitle>
          <CardDescription>What do you need to get done?</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              placeholder="Task title (e.g., Buy groceries)"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="text-base"
            />
            <Textarea
              placeholder="Add a description... (optional)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
            <div className="flex flex-col gap-4 sm:flex-row">
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant={'outline'}
                    className={cn(
                      'w-full justify-start text-left font-normal',
                      !dueDate && 'text-muted-foreground'
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {dueDate ? format(dueDate, 'PPP') : <span>Pick a due date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar mode="single" selected={dueDate} onSelect={setDueDate} initialFocus />
                </PopoverContent>
              </Popover>
              <Select onValueChange={(value: TaskCategory) => setCategory(value)} defaultValue={category}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  {taskCategories.map((cat) => (
                    <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Button type="submit" className="w-full" disabled={!title.trim()}>
              <Plus className="w-4 h-4 mr-2" />
              Add Task
            </Button>
          </form>
        </CardContent>
      </Card>
      
      <Card className="md:col-span-2 bg-primary/10 border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-primary"/>
            Smart Suggestions
          </CardTitle>
          <CardDescription>Not sure what to do? Let AI help you.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="space-y-2">
                <Input 
                    placeholder="e.g., plan my weekend"
                    value={aiInput}
                    onChange={(e) => setAiInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleGetSuggestions()}
                />
                <Button onClick={handleGetSuggestions} disabled={isSuggesting || !aiInput.trim()} className="w-full">
                    <Wand2 className="w-4 h-4 mr-2"/>
                    {isSuggesting ? 'Thinking...' : 'Suggest Tasks'}
                </Button>
            </div>

            {suggestedTasks.length > 0 && (
                <div className="space-y-2">
                    <h4 className="font-medium">Tap to add:</h4>
                    <div className="flex flex-wrap gap-2">
                        {suggestedTasks.map((task, i) => (
                            <Button key={i} variant="outline" size="sm" onClick={() => addSuggestedTask(task)}>
                                {task}
                            </Button>
                        ))}
                    </div>
                </div>
            )}
            {!isSuggesting && suggestedTasks.length === 0 && (
                 <Alert className="bg-background/70">
                    <Sparkles className="h-4 w-4" />
                    <AlertTitle>Get Inspired!</AlertTitle>
                    <AlertDescription>
                        Type a theme like "morning routine" or "project launch" to get task ideas.
                    </AlertDescription>
                </Alert>
            )}
        </CardContent>
      </Card>
    </div>
  );
}
