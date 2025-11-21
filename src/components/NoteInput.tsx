"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus } from 'lucide-react';

const TITLE_LIMIT = 50;

interface NoteInputProps {
  onAddNote: ({ title, body }: { title: string; body: string }) => void;
}

export default function NoteInput({ onAddNote }: NoteInputProps) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  const handleTitleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.value.length <= TITLE_LIMIT) {
      setTitle(event.target.value);
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (title.trim() && body.trim()) {
      onAddNote({ title, body });
      setTitle('');
      setBody('');
    }
  };

  const remainingChars = TITLE_LIMIT - title.length;

  return (
    <section className="max-w-xl mx-auto">
      <form onSubmit={handleSubmit}>
        <Card className="shadow-md hover:shadow-lg transition-shadow duration-300">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Buat Catatan Baru</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Input
                placeholder="Judul catatan..."
                value={title}
                onChange={handleTitleChange}
                required
                aria-label="Judul Catatan"
              />
              <p className="text-right text-sm text-muted-foreground" aria-live="polite">
                Sisa karakter: {remainingChars}
              </p>
            </div>
            <Textarea
              placeholder="Tuliskan catatanmu di sini..."
              value={body}
              onChange={(e) => setBody(e.target.value)}
              required
              rows={5}
              aria-label="Isi Catatan"
            />
          </CardContent>
          <div className="p-6 pt-0">
             <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
              <Plus className="mr-2 h-4 w-4" />
              Tambah Catatan
            </Button>
          </div>
        </Card>
      </form>
    </section>
  );
}
