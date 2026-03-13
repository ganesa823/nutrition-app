"use client";

import { useState } from "react";
import {
  Circle,
  CheckCircle2,
  Clock,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Calendar,
  Tag,
  User,
} from "lucide-react";
import { useTaskStore } from "@/stores/task-store";
import { cn, isColdTask } from "@/lib/utils";
import type { Task, TaskStatus, Priority } from "@/types";
import { format, parseISO } from "date-fns";
import { ja } from "date-fns/locale";

const statusConfig: Record<TaskStatus, { label: string; class: string }> = {
  inbox: { label: "Inbox", class: "badge-inbox" },
  do_next: { label: "Do Next", class: "badge-do-next" },
  delegated: { label: "Delegated", class: "badge-delegated" },
  someday: { label: "Someday", class: "badge-someday" },
  snoozed: { label: "Snoozed", class: "badge-snoozed" },
  done: { label: "Done", class: "badge-done" },
};

const priorityConfig: Record<Priority, { label: string; color: string }> = {
  none: { label: "", color: "" },
  low: { label: "Low", color: "text-gray-400" },
  medium: { label: "Medium", color: "text-amber-500" },
  high: { label: "High", color: "text-red-500" },
};

interface TaskCardProps {
  task: Task;
  showStatus?: boolean;
}

export function TaskCard({ task, showStatus = false }: TaskCardProps) {
  const [expanded, setExpanded] = useState(false);
  const updateTask = useTaskStore((s) => s.updateTask);
  const cold = isColdTask(task);

  const toggleDone = () => {
    if (task.status === "done") {
      updateTask(task.id, { status: "inbox", completed_at: null });
    } else {
      updateTask(task.id, {
        status: "done",
        completed_at: new Date().toISOString(),
      });
    }
  };

  const changeStatus = (status: TaskStatus) => {
    updateTask(task.id, {
      status,
      completed_at: status === "done" ? new Date().toISOString() : null,
    });
  };

  const changePriority = (priority: Priority) => {
    updateTask(task.id, { priority });
  };

  return (
    <div
      className={cn(
        "card p-3 transition-all hover:shadow-md",
        task.status === "done" && "opacity-60",
        cold && "border-l-4 border-l-blue-300"
      )}
    >
      <div className="flex items-start gap-3">
        <button
          onClick={toggleDone}
          className="mt-0.5 flex-shrink-0 text-gray-400 hover:text-green-500 transition-colors"
        >
          {task.status === "done" ? (
            <CheckCircle2 className="w-5 h-5 text-green-500" />
          ) : (
            <Circle className="w-5 h-5" />
          )}
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <p
              className={cn(
                "text-sm font-medium text-gray-900",
                task.status === "done" && "line-through text-gray-500"
              )}
            >
              {task.title}
            </p>
            {task.priority !== "none" && (
              <AlertTriangle
                className={cn("w-3.5 h-3.5", priorityConfig[task.priority].color)}
              />
            )}
          </div>

          <div className="flex items-center gap-2 mt-1 flex-wrap">
            {showStatus && (
              <span className={statusConfig[task.status].class}>
                {statusConfig[task.status].label}
              </span>
            )}
            {task.due_date && (
              <span className="flex items-center gap-1 text-xs text-gray-500">
                <Calendar className="w-3 h-3" />
                {format(parseISO(task.due_date), "M/d(E)", { locale: ja })}
              </span>
            )}
            {task.context && (
              <span className="flex items-center gap-1 text-xs text-gray-500">
                <Tag className="w-3 h-3" />
                {task.context}
              </span>
            )}
            {task.delegated_to && (
              <span className="flex items-center gap-1 text-xs text-purple-600">
                <User className="w-3 h-3" />
                {task.delegated_to}
              </span>
            )}
            {cold && (
              <span className="badge bg-blue-50 text-blue-600">Cold</span>
            )}
          </div>
        </div>

        <button
          onClick={() => setExpanded(!expanded)}
          className="flex-shrink-0 text-gray-400 hover:text-gray-600"
        >
          {expanded ? (
            <ChevronUp className="w-4 h-4" />
          ) : (
            <ChevronDown className="w-4 h-4" />
          )}
        </button>
      </div>

      {expanded && (
        <div className="mt-3 pt-3 border-t border-gray-100 space-y-3">
          {task.body && (
            <p className="text-sm text-gray-600">{task.body}</p>
          )}

          <div>
            <label className="text-xs font-medium text-gray-500 mb-1 block">
              ステータス変更
            </label>
            <div className="flex flex-wrap gap-1">
              {(
                Object.entries(statusConfig) as [TaskStatus, typeof statusConfig.inbox][]
              ).map(([key, cfg]) => (
                <button
                  key={key}
                  onClick={() => changeStatus(key)}
                  className={cn(
                    "px-2 py-1 rounded text-xs font-medium transition-colors",
                    task.status === key
                      ? "bg-brand-100 text-brand-700"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  )}
                >
                  {cfg.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-medium text-gray-500 mb-1 block">
              優先度
            </label>
            <div className="flex gap-1">
              {(Object.keys(priorityConfig) as Priority[]).map((p) => (
                <button
                  key={p}
                  onClick={() => changePriority(p)}
                  className={cn(
                    "px-2 py-1 rounded text-xs font-medium transition-colors",
                    task.priority === p
                      ? "bg-brand-100 text-brand-700"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  )}
                >
                  {p === "none" ? "None" : priorityConfig[p].label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
