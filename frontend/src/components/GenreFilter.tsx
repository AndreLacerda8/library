import { cn } from '@/lib/utils'
import { GENRES, type Genre, type GenreEnum } from "@/types/books";

interface GenreFilterProps {
  selected: string | null;
  onChange: (genre: GenreEnum | null) => void;
}

export function GenreFilter({ selected, onChange }: GenreFilterProps) {
  const genreMap: Record<Genre, GenreEnum> = {
    'Ficção Científica': 'science fiction',
    'Fantasia': 'fantasy',
    'Mistério': 'mystery',
    'Biografia': 'biography',
    'Romance': 'romance',
  }

  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onChange(null)}
        className={cn("px-4 py-2 rounded-full text-sm font-medium transition-all duration-200", selected === null ? "bg-primary text-primary-foreground" : "bg-zinc-200/60 text-secondary-foreground hover:bg-zinc-200")}
      >
        Todos
      </button>
      {GENRES.map((genre) => (
        <button
          key={genre}
          onClick={() => onChange(genreMap[genre])}
          className={cn("px-4 py-2 rounded-full text-sm font-medium transition-all duration-200", selected === genreMap[genre] ? "bg-primary text-primary-foreground" : "bg-zinc-200/60 text-secondary-foreground hover:bg-zinc-200")}
        >
          {genre}
        </button>
      ))}
    </div>
  );
}
