"use client";

import { useState } from "react";
import { Plus, FileText, ListTodo, Zap } from "lucide-react";
import { useTaskStore } from "@/stores/task-store";
import { useNoteStore } from "@/stores/note-store";
import { cn } from "@/lib/utils";

type CaptureType = "task" | "note";

export function QuickCapture() {
  const [input, setInput] = useState("");
  const [type, setType] = useState<CaptureType>("task");
  const [isExpanded, setIsExpanded] = useState(false);
  const addTask = useTaskStore((s) => s.addTask);
  const addNote = useNoteStore((s) => s.addNote);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const now = new Date().toISOString();

    if (type === "task") {
      addTask({
        id: crypto.randomUUID(),
        user_id: "",
        title: input.trim(),
        body: null,
        status: "inbox",
        priority: "none",
        context: null,
        delegated_to: null,
        snooze_until: null,
        due_date: null,
        project_id: null,
        area_id: null,
        is_routine: false,
        completed_at: null,
        created_at: now,
        updated_at: now,
      });
    } else {
      addNote({
        id: crypto.randomUUID(),
        user_id: "",
        title: input.trim(),
        content: null,
        status: "inbox",
        is_fleeting: true,
        created_at: now,
        updated_at: now,
      });
    }

    setInput("");
    setIsExpanded(false);
  };

  return (
    <div className="card p-4">
      <div className="flex items-center gap-2 mb-3">
        <Zap className="w-5 h-5 text-amber-500" />
        <h2 className="text-base font-semibold text-gray-900">
          クイックキャプチャ
        </h2>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="flex gap-2 mb-3">
          <button
            type="button"
            onClick={() => setType("task")}
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors",
              type === "task"
                ? "bg-blue-100 text-blue-700"
                : "bg-gray-100 text-gray-500 hover:bg-gray-200"
            )}
          >
            <ListTodo className="w-4 h-4" />
            タスク
          </button>
          <button
            type="button"
            onClick={() => setType("note")}
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors",
              type === "note"
                ? "bg-emerald-100 text-emerald-700"
                : "bg-gray-100 text-gray-500 hover:bg-gray-200"
            )}
          >
            <FileText className="w-4 h-4" />
            ノート
          </button>
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              if (e.target.value) setIsExpanded(true);
            }}
            placeholder={
              type === "task"
                ? "タスクを入力... (Inboxに追加されます)"
                : "メモを入力... (Fleeting Noteとして保存)"
            }
            className="input-base flex-1"
            onFocus={() => setIsExpanded(true)}
          />
          <button
            type="submit"
            disabled={!input.trim()}
            className="btn-primary flex items-center gap-1 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Plus className="w-4 h-4" />
            追加
          </button>
        </div>
      </form>
    </div>
  );
}
