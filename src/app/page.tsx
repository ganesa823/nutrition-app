"use client";

import { QuickCapture } from "@/components/capture/quick-capture";
import { TaskList } from "@/components/tasks/task-list";
import { NoteCard } from "@/components/notes/note-card";
import { useTaskStore } from "@/stores/task-store";
import { useNoteStore } from "@/stores/note-store";
import { isWithin24Hours } from "@/lib/utils";
import { Inbox, FileText } from "lucide-react";

export default function HomePage() {
  const inboxTasks = useTaskStore((s) => s.getInboxTasks());
  const inboxNotes = useNoteStore((s) => s.getInboxNotes());

  // 24時間以内のアイテムのみ表示
  const recentTasks = inboxTasks.filter((t) => isWithin24Hours(t.created_at));
  const recentNotes = inboxNotes.filter((n) => isWithin24Hours(n.created_at));

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          クイックキャプチャ
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          思いついたことをすぐにキャプチャ。Inboxに追加されます。
        </p>
      </div>

      <QuickCapture />

      {(recentTasks.length > 0 || recentNotes.length > 0) && (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
            <Inbox className="w-5 h-5 text-amber-500" />
            最近のInboxアイテム
            <span className="text-xs text-gray-400 font-normal">
              (24時間以内)
            </span>
          </h2>

          {recentTasks.length > 0 && (
            <div>
              <h3 className="text-sm font-medium text-gray-600 mb-2">
                タスク ({recentTasks.length})
              </h3>
              <TaskList tasks={recentTasks} showStatus />
            </div>
          )}

          {recentNotes.length > 0 && (
            <div>
              <h3 className="text-sm font-medium text-gray-600 mb-2 flex items-center gap-1">
                <FileText className="w-4 h-4" />
                ノート ({recentNotes.length})
              </h3>
              <div className="space-y-2">
                {recentNotes.map((note) => (
                  <NoteCard key={note.id} note={note} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
