"use client";

import React, { useState, useMemo } from 'react';
import { getInitialData, type Note } from '@/lib/data';
import NoteInput from '@/components/NoteInput';
import NotesList from '@/components/NotesList';
import NoteSearch from '@/components/NoteSearch';

export default function Home() {
  const [notes, setNotes] = useState<Note[]>(getInitialData());
  const [searchQuery, setSearchQuery] = useState('');

  const handleAddNote = ({ title, body }: { title: string; body: string }) => {
    const newNote: Note = {
      id: +new Date(),
      title,
      body,
      createdAt: new Date().toISOString(),
      archived: false,
    };
    setNotes(prevNotes => [newNote, ...prevNotes]);
  };

  const handleDeleteNote = (id: number) => {
    setNotes(notes.filter(note => note.id !== id));
  };

  const handleArchiveToggle = (id: number) => {
    setNotes(notes.map(note => note.id === id ? { ...note, archived: !note.archived } : note));
  };

  const filteredNotes = useMemo(() => {
    if (!searchQuery) return notes;
    return notes.filter(note => 
      note.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [notes, searchQuery]);

  const activeNotes = filteredNotes.filter(note => !note.archived);
  const archivedNotes = filteredNotes.filter(note => note.archived);
  
  return (
    <>
      <header className="py-6 md:py-8 border-b border-border/50 bg-card/80 backdrop-blur-sm shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-headline font-bold text-center text-foreground mb-4">
            Aplikasi Catatan Pribadi
          </h1>
          <NoteSearch onSearch={setSearchQuery} />
        </div>
      </header>
      <main className="container mx-auto px-4 py-8 md:py-12">
        <div className="flex flex-col gap-12">
          <NoteInput onAddNote={handleAddNote} />
          <NotesList title="Catatan Aktif" notes={activeNotes} onDelete={handleDeleteNote} onArchiveToggle={handleArchiveToggle} />
          <NotesList title="Arsip" notes={archivedNotes} onDelete={handleDeleteNote} onArchiveToggle={handleArchiveToggle} />
        </div>
      </main>
    </>
  );
}
