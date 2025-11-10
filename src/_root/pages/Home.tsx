import { useNotes } from "@/hooks/useNotes";
import { NoteCard } from "@/components/NoteCard";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { PlusIcon, FileQuestion } from "lucide-react";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";

export default function Home() {
  const { notes } = useNotes();

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold">Beaunote</h1>
        <Link to="/new">
          <Button className="rounded-none">
            <PlusIcon className="w-4 h-4" />
          </Button>
        </Link>
      </div>

      {notes?.length ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {notes.map((note) => (
            <NoteCard key={note.id} note={note} />
          ))}
        </div>
      ) : (
        <Empty className="border border-dashed rounded-none">
          <EmptyHeader>
            <EmptyMedia>
              <FileQuestion />
            </EmptyMedia>
            <EmptyTitle>Empty</EmptyTitle>
            <EmptyDescription>
              Create a new note to see them here.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      )}
    </div>
  );
}
