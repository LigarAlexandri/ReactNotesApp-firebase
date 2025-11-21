import React from 'react';
import { type Note, showFormattedDate } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Archive, ArchiveRestore, Trash2 } from 'lucide-react';

interface NoteItemProps {
  note: Note;
  onDelete: (id: number) => void;
  onArchiveToggle: (id: number) => void;
}

export default function NoteItem({ note, onDelete, onArchiveToggle }: NoteItemProps) {
  return (
    <Card className="flex flex-col h-full transition-all duration-300 hover:shadow-xl animate-in fade-in-0 zoom-in-95">
      <CardHeader>
        <CardTitle className="font-headline break-words">{note.title}</CardTitle>
        <CardDescription>{showFormattedDate(note.createdAt)}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="font-body text-sm text-foreground/90 break-words line-clamp-[8]">{note.body}</p>
      </CardContent>
      <CardFooter className="flex gap-2 justify-end pt-4">
        <Button variant="outline" size="icon" onClick={() => onDelete(note.id)} aria-label="Hapus catatan">
          <Trash2 className="h-4 w-4 text-destructive" />
        </Button>
        <Button variant="outline" size="icon" onClick={() => onArchiveToggle(note.id)} aria-label={note.archived ? "Pindahkan dari arsip" : "Arsipkan catatan"}>
          {note.archived ? <ArchiveRestore className="h-4 w-4 text-accent-foreground" /> : <Archive className="h-4 w-4 text-accent-foreground" />}
        </Button>
      </CardFooter>
    </Card>
  );
}
