import { useLiveQuery } from "dexie-react-hooks";
import { db, type Note } from "@/db/db";

export function useNotes() {
  const notes = useLiveQuery(
    () => db.notes.orderBy("createdAt").reverse().toArray(),
    [],
  );

  const createNote = async (title: string, content: string) => {
    const now = Date.now();
    await db.notes.add({ title, content, createdAt: now, lastOpened: now });
  };

  const updateNote = async (id: number, updates: Partial<Note>) => {
    await db.notes.update(id, updates);
  };

  const deleteNote = async (id: number) => {
    await db.notes.delete(id);
  };

  const getNote = async (id: number) => db.notes.get(id);

  return { notes, createNote, updateNote, deleteNote, getNote };
}
