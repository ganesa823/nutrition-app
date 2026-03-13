"use client";

import { useTaskStore } from "@/stores/task-store";
import { useNoteStore } from "@/stores/note-store";
import { TaskList } from "@/components/tasks/task-list";
import { NoteCard } from "@/components/notes/note-card";
import { Inbox, ListTodo, FileText } from "lucide-react";

export default function InboxPage() {
  const inboxTasks = useTaskStore((s) => s.getInboxTasks());
  const inboxNotes = useNoteStore((s) => s.getInboxNotes());

  const total = inboxTasks.length + inboxNotes.length;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Inbox className="w-6 h-6 text-amber-500" />
            Inbox
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            未処理のアイテム: {total}件（GTDプロセッシングを行ってください）
          </p>
        </div>
      </div>

      {total === 0 ? (
        <div className="card p-12 text-center">
          <Inbox className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500">Inboxは空です</p>
          <p className="text-sm text-gray-400 mt-1">
            キャプチャページから新しいアイテムを追加しましょう
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {inboxTasks.length > 0 && (
            <section>
              <h2 className="text-base font-semibold text-gray-700 flex items-center gap-2 mb-3">
                <ListTodo className="w-5 h-5 text-blue-500" />
                タスク ({inboxTasks.length})
              </h2>
              <TaskList tasks={inboxTasks} showStatus />
            </section>
          )}

          {inboxNotes.length > 0 && (
            <section>
              <h2 className="text-base font-semibold text-gray-700 flex items-center gap-2 mb-3">
                <FileText className="w-5 h-5 text-emerald-500" />
                ノート ({inboxNotes.length})
              </h2>
              <div className="space-y-2">
                {inboxNotes.map((note) => (
                  <NoteCard key={note.id} note={note} />
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
