"use client";

import { useState } from "react";
import { useTaskStore } from "@/stores/task-store";
import { TaskList } from "@/components/tasks/task-list";
import { isColdTask } from "@/lib/utils";
import { ListTodo, Filter } from "lucide-react";
import { cn } from "@/lib/utils";
import type { TaskStatus } from "@/types";

const filters: { key: TaskStatus | "all"; label: string }[] = [
  { key: "all", label: "すべて" },
  { key: "do_next", label: "Do Next" },
  { key: "delegated", label: "Delegated" },
  { key: "someday", label: "Someday" },
  { key: "snoozed", label: "Snoozed" },
  { key: "done", label: "Done" },
];

export default function TasksPage() {
  const [activeFilter, setActiveFilter] = useState<TaskStatus | "all">("all");
  const tasks = useTaskStore((s) => s.tasks);

  // メインビューからCold Tasksを除外
  const activeTasks = tasks.filter((t) => {
    if (t.status === "inbox") return false; // Inboxは別ページ
    if (isColdTask(t)) return false; // Cold Tasksは除外
    if (activeFilter === "all") return true;
    return t.status === activeFilter;
  });

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <ListTodo className="w-6 h-6 text-blue-500" />
          タスク
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Cold Tasksは自動的に除外されます
        </p>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        <Filter className="w-4 h-4 text-gray-400 flex-shrink-0" />
        {filters.map((f) => (
          <button
            key={f.key}
            onClick={() => setActiveFilter(f.key)}
            className={cn(
              "px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors",
              activeFilter === f.key
                ? "bg-brand-100 text-brand-700"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      <TaskList
        tasks={activeTasks}
        showStatus
        emptyMessage="該当するタスクはありません"
      />
    </div>
  );
}
