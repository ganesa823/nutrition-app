"use client";

import { FileText, Clock } from "lucide-react";
import { useNoteStore } from "@/stores/note-store";
import { cn } from "@/lib/utils";
import type { Note, NoteStatus } from "@/types";
import { format, parseISO } from "date-fns";
import { ja } from "date-fns/locale";

const statusLabels: Record<NoteStatus, string> = {
  inbox: "Inbox",
  active: "Active",
  archived: "Archived",
};

interface NoteCardProps {
  note: Note;
}

export function NoteCard({ note }: NoteCardProps) {
  const updateNote = useNoteStore((s) => s.updateNote);

  const cycleStatus = () => {
    const order: NoteStatus[] = ["inbox", "active", "archived"];
    const idx = order.indexOf(note.status);
    const next = order[(idx + 1) % order.length];
    updateNote(note.id, { status: next });
  };

  return (
    <div className="card p-3 hover:shadow-md transition-all">
      <div className="flex items-start gap-3">
        <FileText className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-gray-900 truncate">
            {note.title}
          </p>
          {note.content && (
            <p className="text-xs text-gray-500 mt-1 line-clamp-2">
              {note.content}
            </p>
          )}
          <div className="flex items-center gap-2 mt-2">
            <button
              onClick={cycleStatus}
              className={cn(
                "badge cursor-pointer",
                note.status === "inbox" && "bg-amber-100 text-amber-800",
                note.status === "active" && "bg-green-100 text-green-800",
                note.status === "archived" && "bg-gray-100 text-gray-600"
              )}
            >
              {statusLabels[note.status]}
            </button>
            {note.is_fleeting && (
              <span className="badge bg-orange-50 text-orange-600">
                Fleeting
              </span>
            )}
            <span className="flex items-center gap-1 text-xs text-gray-400">
              <Clock className="w-3 h-3" />
              {format(parseISO(note.updated_at), "M/d HH:mm", { locale: ja })}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
