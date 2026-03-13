"use client";

import { TaskCard } from "./task-card";
import type { Task } from "@/types";

interface TaskListProps {
  tasks: Task[];
  emptyMessage?: string;
  showStatus?: boolean;
}

export function TaskList({
  tasks,
  emptyMessage = "タスクはありません",
  showStatus = false,
}: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <div className="text-center py-12 text-gray-400">
        <p className="text-sm">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} showStatus={showStatus} />
      ))}
    </div>
  );
}
