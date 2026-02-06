import { Plus, Sparkles } from 'lucide-react'
import { Header } from './components/Header'
import { SearchBar } from './components/SearchBar'
import { GenreFilter } from './components/GenreFilter'
import { Button } from './components/ui/button'
import { BookCard } from './components/BookCard'
import { Pagination } from './components/Pagination'
import { useGetBooks } from './hooks/useGetBooks'
import { useState } from 'react'
import type { GenreEnum } from './types/books'
import { useDebounce } from './hooks/useDebounce'
import { AddBookModal } from './components/AddBookModal'
import { BookRecommendationModal } from './components/BookRecommendationModal'

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isRecommendationModalOpen, setIsRecommendationModalOpen] = useState(false)
  const [page, setPage] = useState(1)
  const [perPage] = useState(10)
  const [selectedGenre, setSelectedGenre] = useState<GenreEnum | null>(null)
  const [searchTitle, setSearchTitle] = useState('')
  const debouncedTitle = useDebounce(searchTitle, 500)

  const query = useGetBooks({
    page,
    perPage,
    genre: selectedGenre,
    title: debouncedTitle
  })

  return (
    <div className="min-h-screen w-full library-gradient-subtle">
      <Header />

      <main className="container mx-auto px-4 sm:px-8 py-8">
        <section className="mb-8 space-y-4">
          {/* TODO: adicionar botão para pedir recomendação para a IA */}
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <SearchBar value={searchTitle} onChange={(value) => {setSearchTitle(value)}} />
            <div className="flex gap-2">
              <Button
                onClick={() => setIsRecommendationModalOpen(true)}
                variant="outline"
                className="gap-2"
              >
                <Sparkles className="w-4 h-4" />
                Recomendações IA
              </Button>
              <Button
                onClick={() => setIsModalOpen(true)}
                className="library-gradient border-0 gap-2"
              >
                <Plus className="w-4 h-4" />
                Novo Livro
              </Button>
            </div>
          </div>

          <GenreFilter selected={selectedGenre} onChange={(genre) => {setSelectedGenre(genre)}} />
        </section>

        {query.isLoading && <p>Carregando...</p>}

        {!query.isLoading && query.data && query.data.data.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {query.data.data.map((book, index) => (
              <div
                key={book.id}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <BookCard book={book} />
              </div>
            ))}
          </div>
        )}

        {!query.isLoading && query.data && query.data.data.length <= 0 && (
          <div className="text-center py-16">
            <p className="text-lg text-muted-foreground">
              Nenhum livro encontrado com os filtros selecionados.
            </p>
          </div>
        )}

        <Pagination
          currentPage={page}
          totalPages={query.data?.totalPages || 1}
          onPageChange={(page) => {setPage(page)}}
        />
      </main>

      {isModalOpen && (
        <AddBookModal
          onClose={() => setIsModalOpen(false)}
        />
      )}

      <BookRecommendationModal
        isOpen={isRecommendationModalOpen}
        onClose={() => setIsRecommendationModalOpen(false)}
      />
    </div>
  )
}

export default App
