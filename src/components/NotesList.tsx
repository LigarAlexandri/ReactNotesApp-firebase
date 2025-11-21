import React from 'react';
import { type Note } from '@/lib/data';
import NoteItem from './NoteItem';

interface NotesListProps {
  title: string;
  notes: Note[];
  onDelete: (id: number) => void;
  onArchiveToggle: (id: number) => void;
}

export default function NotesList({ title, notes, onDelete, onArchiveToggle }: NotesListProps) {
  return (
    <section>
      <h2 className="text-2xl font-headline font-bold mb-6 pb-2 border-b-2 border-accent">{title}</h2>
      {notes.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {notes.map(note => (
            <NoteItem 
              key={note.id} 
              note={note} 
              onDelete={onDelete} 
              onArchiveToggle={onArchiveToggle} 
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-10 px-4 border-2 border-dashed rounded-lg">
          <p className="text-muted-foreground">Tidak ada catatan di bagian ini.</p>
        </div>
      )}
    </section>
  );
}
