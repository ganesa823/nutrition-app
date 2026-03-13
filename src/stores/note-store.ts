import { create } from "zustand";
import type { Note } from "@/types";

interface NoteState {
  notes: Note[];
  setNotes: (notes: Note[]) => void;
  addNote: (note: Note) => void;
  updateNote: (id: string, updates: Partial<Note>) => void;
  deleteNote: (id: string) => void;
  getInboxNotes: () => Note[];
  getActiveNotes: () => Note[];
}

export const useNoteStore = create<NoteState>((set, get) => ({
  notes: [],

  setNotes: (notes) => set({ notes }),

  addNote: (note) =>
    set((state) => ({ notes: [note, ...state.notes] })),

  updateNote: (id, updates) =>
    set((state) => ({
      notes: state.notes.map((n) =>
        n.id === id ? { ...n, ...updates, updated_at: new Date().toISOString() } : n
      ),
    })),

  deleteNote: (id) =>
    set((state) => ({ notes: state.notes.filter((n) => n.id !== id) })),

  getInboxNotes: () => get().notes.filter((n) => n.status === "inbox"),

  getActiveNotes: () => get().notes.filter((n) => n.status === "active"),
}));
