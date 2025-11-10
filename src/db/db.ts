import Dexie, { type Table } from "dexie";

export interface Note {
  id?: number;
  title: string;
  content: string;
  createdAt: number;
  lastOpened: number;
}

export class NotesDB extends Dexie {
  notes!: Table<Note>;

  constructor() {
    super("BeaunoteDB");
    this.version(1).stores({
      notes: "++id, title, createdAt, lastOpened",
    });
  }
}

export const db = new NotesDB();
