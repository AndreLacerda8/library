import type { Book } from "@/types/books";

interface BookCardProps {
  book: Book;
}

export function BookCard({ book }: BookCardProps) {
  const genreMap = {
    'science fiction': "Ficção Científica",
    fantasy: "Fantasia",
    mystery: "Mistério",
    biography: "Biografia",
    romance: "Romance",
  }

  return (
    // TODO: esse a deve ser um link pra outra página passando o id do livro
    <a href="#" className="block">
      <article className="relative bg-card rounded-xl overflow-hidden transition-all duration-300 ease-out shadow hover:shadow-2xl group cursor-pointer">
        <div className="aspect-2/3 overflow-hidden">
          <img
            src={book.imageUrl}
            alt={`Capa do livro ${book.title}`}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            onError={(e) => {
              e.currentTarget.src = "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&h=600&fit=crop";
            }}
          />
        </div>
        <div className="p-4 h-40 flex flex-col items-left justify-stretch">
          <span className="inline-block px-2 py-1 text-xs font-medium rounded-full bg-secondary text-secondary-foreground mb-2 self-start">
            {genreMap[book.genre]}
          </span>
          <h3 className="font-display font-semibold text-lg text-foreground line-clamp-2 mb-1 group-hover:text-primary transition-colors">
            {book.title}
          </h3>
          <p className="text-sm text-muted-foreground">{book.author}</p>
        </div>
      </article>
    </a>
  );
}
