import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { bookData } from "@/data/bookData";
import { Search, Book, Star } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

interface SearchResult {
  type: 'chapter' | 'quote';
  id: string;
  title: string;
  content: string;
  link: string;
}

interface SearchModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SearchModal({ open, onOpenChange }: SearchModalProps) {
  const [query, setQuery] = useState("");

  const searchResults: SearchResult[] = [];

  if (query.length >= 2) {
    // Buscar nos capítulos
    bookData.chapters.forEach(chapter => {
      if (
        chapter.title.toLowerCase().includes(query.toLowerCase()) ||
        chapter.content.toLowerCase().includes(query.toLowerCase()) ||
        chapter.summary.toLowerCase().includes(query.toLowerCase())
      ) {
        searchResults.push({
          type: 'chapter',
          id: chapter.id,
          title: chapter.title,
          content: chapter.summary,
          link: `/chapter/${chapter.id}`
        });
      }

      // Buscar nas citações
      chapter.highlights.forEach(highlight => {
        if (highlight.toLowerCase().includes(query.toLowerCase())) {
          searchResults.push({
            type: 'quote',
            id: `${chapter.id}-quote`,
            title: `Citação de "${chapter.title}"`,
            content: highlight,
            link: `/chapter/${chapter.id}`
          });
        }
      });
    });
  }

  const handleResultClick = () => {
    onOpenChange(false);
    setQuery("");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-hidden">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Search className="h-5 w-5" />
            Buscar no livro
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <Input
            placeholder="Digite para buscar capítulos, citações ou conteúdo..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="text-base"
            autoFocus
          />

          <div className="max-h-96 overflow-y-auto space-y-3">
            {query.length < 2 ? (
              <p className="text-muted-foreground text-center py-8">
                Digite pelo menos 2 caracteres para buscar
              </p>
            ) : searchResults.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">
                Nenhum resultado encontrado para "{query}"
              </p>
            ) : (
              searchResults.map((result) => (
                <Link
                  key={result.id}
                  to={result.link}
                  onClick={handleResultClick}
                >
                  <Card className="p-4 hover-lift transition-spring cursor-pointer">
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 mt-1">
                        {result.type === 'chapter' ? (
                          <Book className="h-4 w-4 text-primary" />
                        ) : (
                          <Star className="h-4 w-4 text-accent" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium mb-1 line-clamp-1">
                          {result.title}
                        </h4>
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {result.content}
                        </p>
                      </div>
                    </div>
                  </Card>
                </Link>
              ))
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}