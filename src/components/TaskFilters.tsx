'use client';

import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ListFilter, Search } from 'lucide-react';
import type { TaskCategory } from '@/lib/types';
import { taskCategories } from '@/lib/types';

interface TaskFiltersProps {
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: TaskCategory | 'All') => void;
  onSortChange: (value: 'newest' | 'oldest' | 'dueDate') => void;
  activeCategory: TaskCategory | 'All';
}

export default function TaskFilters({ 
  onSearchChange, 
  onCategoryChange,
  onSortChange,
  activeCategory
}: TaskFiltersProps) {
  const allCategories: (TaskCategory | 'All')[] = ['All', ...taskCategories];
  return (
    <div className="flex flex-col w-full gap-4 md:flex-row md:w-auto">
      <div className="relative md:w-64">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input 
          placeholder="Search tasks..." 
          className="pl-10"
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
      <Tabs 
        defaultValue="All" 
        onValueChange={(value) => onCategoryChange(value as TaskCategory | 'All')}
        value={activeCategory}
      >
        <TabsList className="grid w-full grid-cols-5 md:w-auto">
          {allCategories.map(cat => (
            <TabsTrigger key={cat} value={cat} className="capitalize">{cat}</TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
      <Select onValueChange={(value: 'newest' | 'oldest' | 'dueDate') => onSortChange(value)} defaultValue="newest">
        <SelectTrigger className="md:w-48">
            <ListFilter className="w-4 h-4 mr-2" />
          <SelectValue placeholder="Sort by" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="newest">Newest First</SelectItem>
          <SelectItem value="oldest">Oldest First</SelectItem>
          <SelectItem value="dueDate">By Due Date</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
