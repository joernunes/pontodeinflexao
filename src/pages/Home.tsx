import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { bookData } from "@/data/bookData";
import { Book, Clock, Star, User } from "lucide-react";
import { Link } from "react-router-dom";

export default function Home() {
  const totalChapters = bookData.chapters.length;
  const totalReadingTime = bookData.chapters.reduce((acc, chapter) => acc + chapter.readingTime, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/30">
      {/* Hero Section */}
      <div className="gradient-hero text-primary-foreground px-6 pt-12 pb-8 rounded-b-3xl shadow-float">
        <div className="text-center fade-in">
          <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 shadow-soft">
            <Book className="h-10 w-10" />
          </div>
          
          <h1 className="font-playfair text-3xl font-bold mb-2">
            {bookData.title}
          </h1>
          
          <p className="text-primary-foreground/90 mb-1 font-medium">
            por {bookData.author}
          </p>
          
          <p className="text-primary-foreground/80 text-sm mb-6">
            {bookData.subtitle}
          </p>

          <div className="flex justify-center items-center gap-6 text-sm mb-8">
            <div className="flex items-center gap-2">
              <Book className="h-4 w-4" />
              <span>{totalChapters} capítulos</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>{totalReadingTime} min</span>
            </div>
          </div>

          <Link to="/chapters">
            <Button size="lg" variant="secondary" className="font-semibold px-8 hover-lift">
              Começar Leitura
            </Button>
          </Link>
        </div>
      </div>

      {/* Content Cards */}
      <div className="px-6 py-8 space-y-6">
        {/* Dedicatória Card */}
        <Card className="p-6 gradient-card shadow-card hover-lift transition-spring">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 gradient-accent rounded-full flex items-center justify-center">
              <Star className="h-6 w-6 text-accent-foreground" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold mb-2">Dedicatória</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {bookData.extras.dedication}
              </p>
            </div>
          </div>
        </Card>

        {/* Quick Access */}
        <div className="grid grid-cols-2 gap-4">
          <Link to="/quotes">
            <Card className="p-4 text-center shadow-card hover-lift transition-spring h-full">
              <div className="w-10 h-10 gradient-accent rounded-full flex items-center justify-center mx-auto mb-3">
                <Star className="h-5 w-5 text-accent-foreground" />
              </div>
              <h4 className="font-medium mb-1">Citações</h4>
              <p className="text-muted-foreground text-xs">
                Frases marcantes
              </p>
            </Card>
          </Link>

          <Link to="/extras">
            <Card className="p-4 text-center shadow-card hover-lift transition-spring h-full">
              <div className="w-10 h-10 gradient-accent rounded-full flex items-center justify-center mx-auto mb-3">
                <User className="h-5 w-5 text-accent-foreground" />
              </div>
              <h4 className="font-medium mb-1">Reflexões</h4>
              <p className="text-muted-foreground text-xs">
                Perguntas para pensar
              </p>
            </Card>
          </Link>
        </div>

        {/* Prefácio Card */}
        <Card className="p-6 gradient-card shadow-card">
          <h3 className="font-semibold mb-3">Sobre este livro</h3>
          <p className="text-muted-foreground text-sm leading-relaxed mb-4">
            {bookData.extras.preface}
          </p>
          <Link to="/about">
            <Button variant="outline" size="sm" className="hover-lift">
              Ler mais sobre o autor
            </Button>
          </Link>
        </Card>
      </div>
    </div>
  );
}