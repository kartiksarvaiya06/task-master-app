
export type TaskCategory = "Personal" | "Work" | "Shopping" | "Other";

export const taskCategories: TaskCategory[] = ["Personal", "Work", "Shopping", "Other"];

export interface Task {
  id: string;
  userId?: string; // Add userId to associate task with a user
  title: string;
  description?: string;
  dueDate?: Date;
  completed: boolean;
  category: TaskCategory;
  createdAt: Date;
}
