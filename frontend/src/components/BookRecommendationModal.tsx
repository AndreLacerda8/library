import { useState } from "react";
import { Sparkles, Loader2, BookOpen } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useBooksRecommendations, type ResponseBooksRecommendations } from '@/hooks/useBooksRecommendations'

interface BookRecommendationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BookRecommendationModal = ({
  isOpen,
  onClose,
}: BookRecommendationModalProps) => {
  const [userPreference, setUserPreference] = useState("");
  const [recommendations, setRecommendations] = useState<ResponseBooksRecommendations | null>();

  const booksRecommendationsMutation = useBooksRecommendations((response) => {
    setRecommendations(response)
  })

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();
    try {
      booksRecommendationsMutation.mutate(userPreference)
    } catch (error) {
      console.error("Error fetching recommendations:", error);
    }
  };

  const handleClose = () => {
    setUserPreference("");
    setRecommendations(null);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-150 max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            Recomendação de Livros com IA
          </DialogTitle>
          <DialogDescription>
            Descreva o tipo de livro que você gostaria de ler e nossa IA irá
            sugerir algumas opções perfeitas para você.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Textarea
              placeholder="Ex: Quero um livro de ficção científica que faça pensar sobre o futuro da humanidade, ou um romance histórico ambientado na Segunda Guerra Mundial..."
              value={userPreference}
              onChange={(e) => setUserPreference(e.target.value)}
              className="min-h-25 resize-none"
              disabled={booksRecommendationsMutation.isPending}
            />
          </div>

          <Button
            type="submit"
            disabled={booksRecommendationsMutation.isPending || !userPreference.trim()}
            className="w-full bg-primary"
          >
            {booksRecommendationsMutation.isPending ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Buscando recomendações...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                Obter Recomendações
              </>
            )}
          </Button>
        </form>

        {recommendations && (
          <div className="mt-6 space-y-4">
            <h3 className="font-semibold text-lg flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-primary" />
              Livros Recomendados
            </h3>
            <div className="space-y-4">
              <p>{recommendations.message}</p>
              {recommendations.recommendations.map((rec, index) => (
                <div
                  key={index}
                  className="p-4 rounded-lg border bg-card animate-fade-in cursor-pointer hover:shadow-md transition-shadow"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <h4 className="font-semibold text-foreground">{rec.title}</h4>
                  <p className="text-sm text-foreground/80">{rec.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};
