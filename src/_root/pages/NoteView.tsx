import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useNotes } from "@/hooks/useNotes";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { type Note } from "@/db/db";

export default function NoteView() {
  const { id } = useParams();
  const { getNote, updateNote, deleteNote } = useNotes();
  const [note, setNote] = useState<Note | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!id) return;
    getNote(Number(id)).then((n) => {
      if (!n) return;
      setNote(n);
      updateNote(n.id!, { lastOpened: Date.now() }); // refresh decay
    });
  });

  if (!note)
    return <p className="text-center mt-10 text-gray-500">Loading...</p>;

  const handleSave = async () => {
    await updateNote(note.id!, note);
    navigate("/");
  };

  const handleDelete = async () => {
    await deleteNote(note.id!);
    navigate("/");
  };

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-4 rounded-none">
      <Input
        value={note.title}
        onChange={(e) => setNote({ ...note, title: e.target.value })}
        className="rounded-none"
      />
      <Textarea
        rows={10}
        value={note.content}
        onChange={(e) => setNote({ ...note, content: e.target.value })}
        className="rounded-none"
      />
      <div className="flex justify-between">
        <Button
          variant="destructive"
          onClick={handleDelete}
          className="rounded-none"
        >
          Delete
        </Button>
        <Button onClick={handleSave} className="rounded-none">
          Back
        </Button>
      </div>
    </div>
  );
}
