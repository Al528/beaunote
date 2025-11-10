import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useNotes } from "@/hooks/useNotes";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function NewNote() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const { createNote } = useNotes();
  const navigate = useNavigate();

  const handleCreate = async () => {
    if (!title.trim()) return;
    await createNote(title, content);
    navigate("/");
  };

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-4">
      <h1 className="text-xl font-semibold">New Note</h1>
      <Input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="rounded-none"
      />
      <Textarea
        placeholder="Start writing..."
        rows={10}
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="rounded-none"
      />
      <Button onClick={handleCreate} className="w-full rounded-none">
        Save
      </Button>
    </div>
  );
}
