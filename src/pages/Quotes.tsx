import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { bookData } from "@/data/bookData";
import { useFavorites } from "@/hooks/useLocalStorage";
import { Heart, Search, Share2, Star } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function Quotes() {
  const [favorites, setFavorites] = useFavorites();
  const [searchTerm, setSearchTerm] = useState("");
  const { toast } = useToast();

  // Coletar todas as citações de todos os capítulos
  const allQuotes = bookData.chapters.flatMap(chapter => 
    chapter.highlights.map(highlight => ({
      quote: highlight,
      chapterTitle: chapter.title,
      chapterId: chapter.id
    }))
  );

  // Filtrar citações baseado na busca
  const filteredQuotes = allQuotes.filter(item =>
    item.quote.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.chapterTitle.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleFavorite = (quote: string) => {
    setFavorites(prev => {
      const isFavorited = prev.includes(quote);
      if (isFavorited) {
        toast({
          title: "Removido dos favoritos",
          description: "Citação removida da sua lista de favoritos.",
        });
        return prev.filter(fav => fav !== quote);
      } else {
        toast({
          title: "Adicionado aos favoritos",
          description: "Citação salva na sua lista de favoritos!",
        });
        return [...prev, quote];
      }
    });
  };

  const shareQuote = async (quote: string, chapterTitle: string) => {
    const shareText = `"${quote}"\n\n- Ponto de Inflexão\nCapítulo: ${chapterTitle}`;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Citação - Ponto de Inflexão',
          text: shareText,
        });
      } catch (error) {
        navigator.clipboard.writeText(shareText);
        toast({
          title: "Citação copiada!",
          description: "A citação foi copiada para a área de transferência.",
        });
      }
    } else {
      navigator.clipboard.writeText(shareText);
      toast({
        title: "Citação copiada!",
        description: "A citação foi copiada para a área de transferência.",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/20">
      {/* Header */}
      <div className="gradient-hero text-primary-foreground px-6 pt-12 pb-6 rounded-b-3xl shadow-float">
        <div className="text-center fade-in">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Star className="h-8 w-8" />
          </div>
          <h1 className="font-playfair text-2xl font-bold mb-2">
            Citações & Insights
          </h1>
          <p className="text-primary-foreground/80 text-sm">
            Frases marcantes para reflexão
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="px-6 py-6">
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar citações..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Quotes Grid */}
        <div className="space-y-4">
          {filteredQuotes.map((item, index) => {
            const isFavorited = favorites.includes(item.quote);
            
            return (
              <Card key={index} className="p-6 shadow-card hover-lift transition-spring">
                <div className="space-y-4">
                  {/* Quote */}
                  <blockquote className="text-foreground leading-relaxed italic">
                    "{item.quote}"
                  </blockquote>
                  
                  {/* Chapter Reference */}
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      — {item.chapterTitle}
                    </span>
                    
                    {/* Actions */}
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => toggleFavorite(item.quote)}
                        className={isFavorited ? "text-destructive" : "text-muted-foreground"}
                      >
                        <Heart
                          className={`h-4 w-4 ${isFavorited ? "fill-current" : ""}`}
                        />
                      </Button>
                      
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => shareQuote(item.quote, item.chapterTitle)}
                        className="text-muted-foreground"
                      >
                        <Share2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredQuotes.length === 0 && searchTerm && (
          <div className="text-center py-12">
            <Star className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Nenhuma citação encontrada</h3>
            <p className="text-muted-foreground">
              Tente buscar por outras palavras-chave
            </p>
          </div>
        )}

        {/* Favorites Section */}
        {favorites.length > 0 && !searchTerm && (
          <div className="mt-12">
            <h2 className="font-playfair text-xl font-bold mb-6 flex items-center gap-2">
              <Heart className="h-5 w-5 text-destructive fill-current" />
              Suas citações favoritas
            </h2>
            
            <div className="space-y-4">
              {allQuotes
                .filter(item => favorites.includes(item.quote))
                .map((item, index) => (
                  <Card key={index} className="p-6 gradient-card shadow-card border-destructive/20">
                    <blockquote className="text-foreground leading-relaxed italic mb-3">
                      "{item.quote}"
                    </blockquote>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        — {item.chapterTitle}
                      </span>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => shareQuote(item.quote, item.chapterTitle)}
                        className="text-muted-foreground"
                      >
                        <Share2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}