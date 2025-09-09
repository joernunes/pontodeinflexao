import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { bookData } from "@/data/bookData";
import { useNotes, useReadingProgress } from "@/hooks/useLocalStorage";
import { ArrowLeft, ArrowRight, BookmarkPlus, Heart, Share2, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

export default function ChapterDetail() {
  const { chapterId } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [progress, setProgress] = useReadingProgress();
  const [notes, setNotes] = useNotes();
  const [currentNote, setCurrentNote] = useState("");
  const [readingProgress, setReadingProgress] = useState(0);

  const chapter = bookData.chapters.find(c => c.id === chapterId);
  const currentIndex = bookData.chapters.findIndex(c => c.id === chapterId);
  const nextChapter = currentIndex < bookData.chapters.length - 1 ? bookData.chapters[currentIndex + 1] : null;
  const prevChapter = currentIndex > 0 ? bookData.chapters[currentIndex - 1] : null;

  useEffect(() => {
    if (chapter) {
      setCurrentNote(notes[chapter.id] || "");
      setReadingProgress(progress[chapter.id] || 0);
    }
  }, [chapter, notes, progress]);

  useEffect(() => {
    // Simular progresso de leitura baseado no scroll
    const handleScroll = () => {
      if (!chapter) return;
      
      const scrollTop = window.pageYOffset;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = (scrollTop / docHeight) * 100;
      
      const newProgress = Math.min(100, Math.max(readingProgress, scrollPercent));
      
      if (newProgress > readingProgress) {
        setReadingProgress(newProgress);
        setProgress(prev => ({
          ...prev,
          [chapter.id]: newProgress
        }));
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [chapter, readingProgress, setProgress]);

  const saveNote = () => {
    if (!chapter) return;
    
    setNotes(prev => ({
      ...prev,
      [chapter.id]: currentNote
    }));
    
    toast({
      title: "Anotação salva",
      description: "Sua anotação foi salva com sucesso!",
    });
  };

  const shareChapter = async () => {
    if (!chapter) return;

    const shareData = {
      title: `${chapter.title} - Ponto de Inflexão`,
      text: chapter.summary,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (error) {
        // Fallback para copiar link
        navigator.clipboard.writeText(window.location.href);
        toast({
          title: "Link copiado!",
          description: "O link do capítulo foi copiado para a área de transferência.",
        });
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: "Link copiado!",
        description: "O link do capítulo foi copiado para a área de transferência.",
      });
    }
  };

  if (!chapter) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">Capítulo não encontrado</h1>
          <Link to="/chapters">
            <Button>Voltar aos capítulos</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 bg-card/80 backdrop-blur-lg border-b border-border z-40">
        <div className="flex items-center justify-between p-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          
          <div className="flex-1 mx-4">
            <Progress value={readingProgress} className="h-2" />
            <p className="text-xs text-muted-foreground mt-1 text-center">
              {Math.round(readingProgress)}% concluído
            </p>
          </div>

          <Button
            variant="ghost"
            size="icon"
            onClick={shareChapter}
          >
            <Share2 className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 py-6">
        {/* Chapter Header */}
        <div className="mb-8">
          <h1 className="font-playfair text-3xl font-bold mb-4 leading-tight">
            {chapter.title}
          </h1>
          <p className="text-muted-foreground mb-4">
            {chapter.summary}
          </p>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span>📖 {chapter.readingTime} min de leitura</span>
            <span>⭐ {chapter.highlights.length} destaques</span>
          </div>
        </div>

        {/* Chapter Content */}
        <div className="prose prose-gray dark:prose-invert max-w-none mb-8">
          <div className="whitespace-pre-line text-foreground leading-relaxed">
            {chapter.content}
          </div>
        </div>

        {/* Highlights */}
        <Card className="p-6 mb-8 gradient-card shadow-card">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <Star className="h-5 w-5 text-accent" />
            Destaques do capítulo
          </h3>
          <div className="space-y-4">
            {chapter.highlights.map((highlight, index) => (
              <div
                key={index}
                className="p-4 bg-accent/10 border-l-4 border-accent rounded-r-lg"
              >
                <p className="text-sm italic leading-relaxed">
                  "{highlight}"
                </p>
              </div>
            ))}
          </div>
        </Card>

        {/* Notes Section */}
        <Card className="p-6 mb-8 shadow-card">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <BookmarkPlus className="h-5 w-5 text-primary" />
            Suas anotações
          </h3>
          <Textarea
            placeholder="Adicione suas reflexões sobre este capítulo..."
            value={currentNote}
            onChange={(e) => setCurrentNote(e.target.value)}
            className="mb-4 min-h-[120px]"
            
          />
          <Button onClick={saveNote} className="w-full">
            Salvar anotação
          </Button>
        </Card>

        {/* Navigation */}
        <div className="flex flex-col gap-3 mb-8 px-2">
          {/* Previous Chapter */}
          {prevChapter && (
            <Link to={`/chapter/${prevChapter.id}`} className="w-full">
              <Button variant="outline" className="w-full h-14 p-4 justify-start text-left">
                <div className="flex items-center gap-3 w-full">
                  <ArrowLeft className="h-4 w-4 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="text-xs text-muted-foreground">Anterior</div>
                    <div className="font-medium truncate text-sm">{prevChapter.title}</div>
                  </div>
                </div>
              </Button>
            </Link>
          )}
          
          {/* Next Chapter */}
          {nextChapter && (
            <Link to={`/chapter/${nextChapter.id}`} className="w-full">
              <Button className="w-full h-14 p-4 justify-end text-right">
                <div className="flex items-center gap-3 w-full">
                  <div className="flex-1 min-w-0">
                    <div className="text-xs text-primary-foreground/80">Próximo</div>
                    <div className="font-medium truncate text-sm">{nextChapter.title}</div>
                  </div>
                  <ArrowRight className="h-4 w-4 flex-shrink-0" />
                </div>
              </Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}