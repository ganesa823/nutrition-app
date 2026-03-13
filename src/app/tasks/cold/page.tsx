"use client";

import { useTaskStore } from "@/stores/task-store";
import { TaskList } from "@/components/tasks/task-list";
import { Snowflake } from "lucide-react";

export default function ColdTasksPage() {
  const coldTasks = useTaskStore((s) => s.getColdTasks());

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <Snowflake className="w-6 h-6 text-blue-400" />
          Cold Tasks
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          期限を14日以上過ぎた非優先タスク。見直して処理してください。
        </p>
      </div>

      <TaskList
        tasks={coldTasks}
        showStatus
        emptyMessage="Cold Tasksはありません"
      />
    </div>
  );
}
