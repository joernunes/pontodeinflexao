import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { bookData } from "@/data/bookData";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { MessageSquare, Heart, CheckCircle, Edit3 } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function Extras() {
  const [reflectionAnswers, setReflectionAnswers] = useLocalStorage<Record<number, string>>('reflection-answers', {});
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [currentAnswer, setCurrentAnswer] = useState("");
  const { toast } = useToast();

  const saveAnswer = (questionIndex: number) => {
    setReflectionAnswers(prev => ({
      ...prev,
      [questionIndex]: currentAnswer
    }));
    
    setEditingIndex(null);
    setCurrentAnswer("");
    
    toast({
      title: "Reflexão salva",
      description: "Sua reflexão foi salva com sucesso!",
    });
  };

  const startEditing = (questionIndex: number) => {
    setEditingIndex(questionIndex);
    setCurrentAnswer(reflectionAnswers[questionIndex] || "");
  };

  const cancelEditing = () => {
    setEditingIndex(null);
    setCurrentAnswer("");
  };

  const answeredCount = Object.keys(reflectionAnswers).length;
  const totalQuestions = bookData.extras.reflections.length;
  const progressPercentage = (answeredCount / totalQuestions) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/20">
      {/* Header */}
      <div className="gradient-hero text-primary-foreground px-6 pt-12 pb-6 rounded-b-3xl shadow-float">
        <div className="text-center fade-in">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <MessageSquare className="h-8 w-8" />
          </div>
          <h1 className="font-playfair text-2xl font-bold mb-2">
            Reflexões Pessoais
          </h1>
          <p className="text-primary-foreground/80 text-sm mb-4">
            Perguntas para aprofundar seu autoconhecimento
          </p>
          
          {/* Progress */}
          <div className="bg-white/10 rounded-xl p-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium">Progresso das reflexões</span>
              <span className="text-sm">{answeredCount}/{totalQuestions}</span>
            </div>
            <div className="w-full bg-white/20 rounded-full h-2">
              <div 
                className="bg-white h-2 rounded-full transition-all duration-500"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 py-6 space-y-6">
        {/* Acknowledgments Card */}
        <Card className="p-6 gradient-card shadow-card">
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <Heart className="h-5 w-5 text-accent" />
            Agradecimentos do autor
          </h3>
          <p className="text-muted-foreground leading-relaxed">
            {bookData.extras.acknowledgments}
          </p>
        </Card>

        {/* Reflection Questions */}
        <div className="space-y-4">
          <h2 className="font-playfair text-xl font-bold">
            Perguntas para reflexão
          </h2>
          
          {bookData.extras.reflections.map((question, index) => {
            const hasAnswer = reflectionAnswers[index];
            const isEditing = editingIndex === index;
            
            return (
              <Card key={index} className="p-6 shadow-card hover-lift transition-spring">
                <div className="space-y-4">
                  {/* Question Header */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-sm font-medium text-primary">
                          Reflexão {index + 1}
                        </span>
                        {hasAnswer && !isEditing && (
                          <CheckCircle className="h-4 w-4 text-green-600" />
                        )}
                      </div>
                      <h4 className="font-medium leading-relaxed">
                        {question}
                      </h4>
                    </div>
                    
                    {!isEditing && (
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => startEditing(index)}
                        className="flex-shrink-0"
                      >
                        <Edit3 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>

                  {/* Answer Display */}
                  {hasAnswer && !isEditing && (
                    <div className="bg-accent/10 rounded-lg p-4 border-l-4 border-accent">
                      <p className="text-sm leading-relaxed whitespace-pre-wrap">
                        {hasAnswer}
                      </p>
                    </div>
                  )}

                  {/* Edit Mode */}
                  {isEditing && (
                    <div className="space-y-3">
                      <Textarea
                        placeholder="Escreva sua reflexão aqui..."
                        value={currentAnswer}
                        onChange={(e) => setCurrentAnswer(e.target.value)}
                        className="min-h-[120px]"
                      />
                      <div className="flex gap-2">
                        <Button
                          onClick={() => saveAnswer(index)}
                          disabled={!currentAnswer.trim()}
                          className="flex-1"
                        >
                          Salvar reflexão
                        </Button>
                        <Button
                          variant="outline"
                          onClick={cancelEditing}
                          className="flex-1"
                        >
                          Cancelar
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* Call to Action */}
                  {!hasAnswer && !isEditing && (
                    <Button
                      variant="outline"
                      onClick={() => startEditing(index)}
                      className="w-full"
                    >
                      Responder reflexão
                    </Button>
                  )}
                </div>
              </Card>
            );
          })}
        </div>

        {/* Completion Message */}
        {answeredCount === totalQuestions && (
          <Card className="p-6 gradient-accent text-accent-foreground shadow-card">
            <div className="text-center">
              <CheckCircle className="h-12 w-12 mx-auto mb-4" />
              <h3 className="font-bold text-lg mb-2">
                Parabéns! 🎉
              </h3>
              <p className="leading-relaxed">
                Você completou todas as reflexões! Este é um grande passo na sua jornada de autoconhecimento e crescimento pessoal.
              </p>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}