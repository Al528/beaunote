import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { type Note } from "@/db/db";
import { getFadeLevel } from "@/hooks/fadeLogic";

export function NoteCard({ note }: { note: Note }) {
  const fade = getFadeLevel(note.lastOpened);

  return (
    <Link to={`/note/${note.id}`}>
      <motion.div
        style={{
          opacity: fade,
          filter: `blur(${(1 - fade) * 2.5}px)`,
          transition: "all 0.5s ease",
        }}
        className="p-4 bg-white border border-neutral-200 shadow-sm hover:shadow-md hover:scale-[1.01] transition-transform w-48 rounded-none"
      >
        <h2 className="font-medium text-neutral-900 truncate">
          {note.title || "Untitled"}
        </h2>

        {note.content ? (
          <p className="text-sm text-neutral-500 mt-1 line-clamp-3">
            {note.content}
          </p>
        ) : (
          <>No notes yet.</>
        )}

        <p className="text-[11px] text-neutral-400 mt-3 text-right">
          {new Date(note.createdAt).toLocaleDateString()}
        </p>
      </motion.div>
    </Link>
  );
}
