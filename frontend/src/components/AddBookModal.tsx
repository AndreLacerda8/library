import { useState } from "react";
import { X, Sparkles, Loader2 } from "lucide-react";
import { GENRES, type Book, type Genre, type GenreEnum } from "@/types/books";
import { Button } from "@/components/ui/button";
import { useGenerateDescription } from '@/hooks/useGenerateDescription'
import { useAddNewBook } from '@/hooks/useAddNewBook'
import { Tooltip, TooltipContent, TooltipTrigger } from './ui/tooltip'

type BookFormData = Omit<Book, 'id'>

interface AddBookModalProps {
  onClose: () => void;
}

export function AddBookModal({ onClose }: AddBookModalProps) {
  const [formData, setFormData] = useState<BookFormData>({
    title: "",
    author: "",
    genre: "science fiction",
    pages: 0,
    imageUrl: "",
    description: "",
  });

  const generateDescriptionMutation = useGenerateDescription((description) => {
    setFormData((prev) => ({ ...prev, description }))
  })

  const addNewBookMutation = useAddNewBook(() => onClose())

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();
    addNewBookMutation.mutate(formData);
    setFormData({
      title: "",
      author: "",
      genre: "science fiction",
      pages: 0,
      imageUrl: "",
      description: "",
    });
  };

  const generateDescription = async () => {
    if (!formData.title || !formData.author) return;

    generateDescriptionMutation.mutate({
      title: formData.title,
      author: formData.author
    })
  };

  const genreMap: Record<Genre, GenreEnum> = {
    'Ficção Científica': 'science fiction',
    'Fantasia': 'fantasy',
    'Mistério': 'mystery',
    'Biografia': 'biography',
    'Romance': 'romance',
  }

  return (
    <div className="modal-overlay animate-fade-in" onClick={onClose}>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-content bg-card rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto animate-scale-in scrollbar scrollbar-thumb-zinc-200 scrollbar-track-white">
          <div className="flex items-center justify-between p-6 border-b border-border">
            <h2 className="text-xl font-display font-semibold text-foreground">
              Cadastrar Novo Livro
            </h2>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-secondary transition-colors"
            >
              <X className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Título
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, title: e.target.value }))
                }
                className="w-full px-4 py-3 rounded-xl bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all duration-200"
                placeholder="Digite o título do livro"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Autor
              </label>
              <input
                type="text"
                required
                value={formData.author}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, author: e.target.value }))
                }
                className="w-full px-4 py-3 rounded-xl bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all duration-200"
                placeholder="Digite o nome do autor"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">
                  Gênero
                </label>
                <select
                  required
                  value={formData.genre}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, genre: e.target.value as GenreEnum }))
                  }
                  className="w-full px-4 py-3 rounded-xl border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all duration-200 bg-card"
                >
                  <option value="">Selecione...</option>
                  {GENRES.map((genre) => (
                    <option key={genre} value={genreMap[genre]}>
                      {genre}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">
                  Páginas
                </label>
                <input
                  type="number"
                  required
                  min="1"
                  value={formData.pages || ""}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      pages: parseInt(e.target.value) || 0,
                    }))
                  }
                  className="w-full px-4 py-3 rounded-xl bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all duration-200"
                  placeholder="Nº de páginas"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                URL da Imagem
              </label>
              <input
                type="url"
                required
                value={formData.imageUrl}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, imageUrl: e.target.value }))
                }
                className="w-full px-4 py-3 rounded-xl bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all duration-200"
                placeholder="https://exemplo.com/imagem.jpg"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-sm font-medium text-foreground">
                  Descrição
                </label>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      type="button"
                      size="sm"
                      onClick={generateDescription}
                      disabled={generateDescriptionMutation.isPending || !formData.title || !formData.author}
                    >
                      {generateDescriptionMutation.isPending ? (
                        <Loader2 className="w-4 h-4 mr-1 animate-spin" />
                      ) : (
                        <Sparkles className="w-4 h-4 mr-1" />
                      )}
                      Gerar descrição
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent side='left'>
                    <p>A IA irá gerar a descrição do livro buscando pelo nome e autor</p>
                  </TooltipContent>
                </Tooltip>
              </div>
              <textarea
                required
                rows={4}
                value={formData.description}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    description: e.target.value,
                  }))
                }
                className="w-full px-4 py-3 rounded-xl bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all duration-200 resize-none"
                placeholder="Digite ou gere uma descrição para o livro..."
              />
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                className="flex-1"
                onClick={onClose}
                disabled={addNewBookMutation.isPending}
              >
                Cancelar
              </Button>
              <Button type="submit" className="flex-1 library-gradient border-0" disabled={addNewBookMutation.isPending}>
                Cadastrar Livro
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
