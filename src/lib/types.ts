export type TaskCategory = "Personal" | "Work" | "Shopping" | "Other";

export const taskCategories: TaskCategory[] = ["Personal", "Work", "Shopping", "Other"];

export interface Task {
  id: string;
  title: string;
  description?: string;
  dueDate?: Date;
  completed: boolean;
  category: TaskCategory;
  createdAt: Date;
}
