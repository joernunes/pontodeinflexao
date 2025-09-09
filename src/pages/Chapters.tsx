import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { bookData } from "@/data/bookData";
import { useReadingProgress } from "@/hooks/useLocalStorage";
import { Book, Clock, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";

export default function Chapters() {
  const [progress] = useReadingProgress();

  const getChapterProgress = (chapterId: string) => {
    return progress[chapterId] || 0;
  };

  const isChapterCompleted = (chapterId: string) => {
    return getChapterProgress(chapterId) >= 95;
  };

  const totalProgress = bookData.chapters.reduce((acc, chapter) => {
    return acc + getChapterProgress(chapter.id);
  }, 0) / bookData.chapters.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/20">
      {/* Header */}
      <div className="gradient-hero text-primary-foreground px-6 pt-12 pb-6 rounded-b-3xl shadow-float">
        <div className="text-center fade-in">
          <h1 className="font-playfair text-2xl font-bold mb-2">Capítulos</h1>
          <p className="text-primary-foreground/80 text-sm mb-4">
            Sua jornada de transformação
          </p>
          
          {/* Progress Global */}
          <div className="bg-white/10 rounded-2xl p-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium">Progresso geral</span>
              <span className="text-sm">{Math.round(totalProgress)}%</span>
            </div>
            <Progress value={totalProgress} className="bg-white/20" />
          </div>
        </div>
      </div>

      {/* Chapters List */}
      <div className="px-6 py-6 space-y-4">
        {bookData.chapters.map((chapter, index) => {
          const chapterProgress = getChapterProgress(chapter.id);
          const isCompleted = isChapterCompleted(chapter.id);
          
          return (
            <Link key={chapter.id} to={`/chapter/${chapter.id}`}>
              <Card className="p-4 shadow-card  transition-spring">
                <div className="flex items-start gap-4">
                  {/* Chapter Number */}
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold ${
                    isCompleted 
                      ? 'gradient-accent text-accent-foreground' 
                      : 'bg-secondary text-secondary-foreground'
                  }`}>
                    {isCompleted ? (
                      <CheckCircle className="h-6 w-6" />
                    ) : (
                      index + 1
                    )}
                  </div>

                  {/* Chapter Content */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-lg mb-1 line-clamp-2">
                      {chapter.title}
                    </h3>
                    
                    <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
                      {chapter.summary}
                    </p>

                    {/* Chapter Stats */}
                    <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        <span>{chapter.readingTime} min</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Book className="h-3 w-3" />
                        <span>{chapter.highlights.length} destaques</span>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    {chapterProgress > 0 && (
                      <div className="space-y-1">
                        <div className="flex justify-between items-center">
                          <span className="text-xs text-muted-foreground">
                            {isCompleted ? 'Concluído' : 'Progresso'}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {Math.round(chapterProgress)}%
                          </span>
                        </div>
                        <Progress value={chapterProgress} className="h-2" />
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}