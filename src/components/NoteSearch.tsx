import React from 'react';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';

interface NoteSearchProps {
  onSearch: (query: string) => void;
}

export default function NoteSearch({ onSearch }: NoteSearchProps) {
  return (
    <div className="relative max-w-lg mx-auto">
      <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
      <Input
        type="search"
        placeholder="Cari catatan berdasarkan judul..."
        className="pl-11 w-full"
        onChange={(e) => onSearch(e.target.value)}
        aria-label="Cari catatan"
      />
    </div>
  );
}
