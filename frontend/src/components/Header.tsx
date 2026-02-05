import { BookOpen } from "lucide-react";

export function Header() {
  return (
    <header className="bg-zinc-700 py-5 px-4 sm:px-8 w-full">
      <div className="container mx-auto flex items-center gap-3">
        <BookOpen className="w-8 h-8 text-primary-foreground" />
        <h1 className="text-2xl sm:text-3xl font-display font-bold text-primary-foreground">
          Biblioteca
        </h1>
      </div>
    </header>
  );
}
