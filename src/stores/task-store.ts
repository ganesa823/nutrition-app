import { create } from "zustand";
import type { Task, TaskStatus, Priority } from "@/types";

interface TaskState {
  tasks: Task[];
  setTasks: (tasks: Task[]) => void;
  addTask: (task: Task) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  getInboxTasks: () => Task[];
  getDoNextTasks: () => Task[];
  getColdTasks: () => Task[];
  getDoneTasks: () => Task[];
}

export const useTaskStore = create<TaskState>((set, get) => ({
  tasks: [],

  setTasks: (tasks) => set({ tasks }),

  addTask: (task) =>
    set((state) => ({ tasks: [task, ...state.tasks] })),

  updateTask: (id, updates) =>
    set((state) => ({
      tasks: state.tasks.map((t) =>
        t.id === id ? { ...t, ...updates, updated_at: new Date().toISOString() } : t
      ),
    })),

  deleteTask: (id) =>
    set((state) => ({ tasks: state.tasks.filter((t) => t.id !== id) })),

  getInboxTasks: () => get().tasks.filter((t) => t.status === "inbox"),

  getDoNextTasks: () => get().tasks.filter((t) => t.status === "do_next"),

  getColdTasks: () => {
    const now = new Date();
    const cutoff = new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000);
    return get().tasks.filter(
      (t) =>
        t.status !== "done" &&
        t.due_date &&
        new Date(t.due_date) < cutoff &&
        t.priority !== "high"
    );
  },

  getDoneTasks: () => get().tasks.filter((t) => t.status === "done"),
}));
