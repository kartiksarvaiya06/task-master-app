
'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Task, TaskCategory } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { db, auth } from '@/lib/firebase';
import { collection, query, where, onSnapshot, addDoc, updateDoc, doc, deleteDoc, Timestamp } from 'firebase/firestore';
import { useAuth } from '@/hooks/use-auth';

// Helper to convert Firestore Timestamps to Dates
const fromFirestore = (taskData: any): Task => {
    const { createdAt, dueDate, ...rest } = taskData;
    return {
        ...rest,
        createdAt: createdAt instanceof Timestamp ? createdAt.toDate() : new Date(),
        dueDate: dueDate instanceof Timestamp ? dueDate.toDate() : undefined,
    } as Task;
}

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const { toast } = useToast();
  const { user } = useAuth();

  useEffect(() => {
    if (!user) {
        setTasks([]);
        return;
    };

    const tasksCollection = collection(db, 'tasks');
    // Query only by userId, removing the orderBy to avoid needing a composite index.
    // Sorting will be handled on the client.
    const q = query(tasksCollection, where('userId', '==', user.uid));

    const unsubscribe = onSnapshot(q, (querySnapshot) => {
        const tasksFromFirestore: Task[] = [];
        querySnapshot.forEach((doc) => {
            tasksFromFirestore.push({ id: doc.id, ...fromFirestore(doc.data()) });
        });
        setTasks(tasksFromFirestore);
    }, (error) => {
        console.error('Failed to load tasks from Firestore', error);
        toast({
            title: 'Error',
            description: 'Could not load your tasks.',
            variant: 'destructive',
        });
    });

    return () => unsubscribe();

  }, [user, toast]);


  const addTask = useCallback(async (title: string, description?: string, dueDate?: Date, category: TaskCategory = 'Other') => {
    if (!user) {
        toast({ title: 'You must be logged in to add tasks', variant: 'destructive' });
        return;
    }
    if (!title.trim()) {
        toast({ title: 'Task title is required', variant: 'destructive' });
        return;
    }
    
    const newTask = {
      userId: user.uid,
      title,
      description: description || '',
      dueDate: dueDate || null,
      completed: false,
      category,
      createdAt: new Date(),
    };
    try {
        await addDoc(collection(db, 'tasks'), newTask);
    } catch (error) {
        console.error("Error adding document: ", error);
        toast({ title: 'Error', description: 'Could not save the task.', variant: 'destructive' });
    }

  }, [user, toast]);

  const deleteTask = useCallback(async (id: string) => {
    try {
        await deleteDoc(doc(db, 'tasks', id));
        toast({ description: 'Task has been deleted.' });
    } catch (error) {
        console.error("Error deleting document: ", error);
        toast({ title: 'Error', description: 'Could not delete the task.', variant: 'destructive' });
    }
  }, [toast]);

  const toggleTaskCompletion = useCallback(async (id: string) => {
    const task = tasks.find(t => t.id === id);
    if (!task) return;

    const taskRef = doc(db, 'tasks', id);
    const newCompletedStatus = !task.completed;
    
    try {
        await updateDoc(taskRef, { completed: newCompletedStatus });
        if (newCompletedStatus) {
            toast({
              title: 'Task Completed!',
              description: `Great job on finishing "${task.title}".`,
              variant: 'default',
              className: 'bg-accent text-accent-foreground border-accent'
            });
          }
    } catch (error) {
        console.error("Error updating document: ", error);
        toast({ title: 'Error', description: 'Could not update the task status.', variant: 'destructive' });
    }
  }, [tasks, toast]);

  return { tasks, addTask, deleteTask, toggleTaskCompletion };
}
