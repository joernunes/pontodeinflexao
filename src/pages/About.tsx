import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { bookData } from "@/data/bookData";
import { User, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/20">
      {/* Header */}
      <div className="gradient-hero text-primary-foreground px-6 pt-12 pb-6 rounded-b-3xl shadow-float">
        <div className="text-center fade-in">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <User className="h-8 w-8" />
          </div>
          <h1 className="font-playfair text-2xl font-bold mb-2">
            Sobre o Autor
          </h1>
          <p className="text-primary-foreground/80 text-sm">
            Conheça Flávio Augusto da Silva
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 py-6 space-y-6">
        {/* Back Button */}
        <Link to="/">
          <Button variant="ghost" className="mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Voltar ao início
          </Button>
        </Link>

        {/* About Author */}
        <Card className="p-6 gradient-card shadow-card">
          <h3 className="font-semibold mb-4">Biografia</h3>
          <p className="text-muted-foreground leading-relaxed">
            {bookData.about}
          </p>
        </Card>

        {/* Book Info */}
        <Card className="p-6 shadow-card">
          <h3 className="font-semibold mb-4">Sobre o livro</h3>
          <div className="space-y-3">
            <div>
              <span className="font-medium">Título:</span>
              <span className="ml-2 text-muted-foreground">{bookData.title}</span>
            </div>
            <div>
              <span className="font-medium">Subtítulo:</span>
              <span className="ml-2 text-muted-foreground">{bookData.subtitle}</span>
            </div>
            <div>
              <span className="font-medium">Autor:</span>
              <span className="ml-2 text-muted-foreground">{bookData.author}</span>
            </div>
            <div>
              <span className="font-medium">Capítulos:</span>
              <span className="ml-2 text-muted-foreground">{bookData.chapters.length}</span>
            </div>
          </div>
        </Card>

        {/* Preface */}
        <Card className="p-6 gradient-card shadow-card">
          <h3 className="font-semibold mb-4">Prefácio</h3>
          <p className="text-muted-foreground leading-relaxed">
            {bookData.extras.preface}
          </p>
        </Card>

        {/* Acknowledgments */}
        <Card className="p-6 shadow-card">
          <h3 className="font-semibold mb-4">Agradecimentos</h3>
          <p className="text-muted-foreground leading-relaxed">
            {bookData.extras.acknowledgments}
          </p>
        </Card>

        {/* App Info */}
        <Card className="p-6 gradient-card shadow-card">
          <h3 className="font-semibold mb-4">Sobre este aplicativo</h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Este aplicativo foi desenvolvido para oferecer uma experiência de leitura 
            interativa e personalizada do livro "Ponto de Inflexão". Com recursos como 
            anotações pessoais, citações favoritas, reflexões guiadas e controle de 
            progresso, você pode extrair o máximo valor dos ensinamentos apresentados.
          </p>
          
          <div className="space-y-2 text-sm">
            <h4 className="font-medium">Funcionalidades:</h4>
            <ul className="list-disc list-inside text-muted-foreground space-y-1">
              <li>Leitura offline com progresso salvo localmente</li>
              <li>Sistema de favoritos para citações importantes</li>
              <li>Anotações pessoais por capítulo</li>
              <li>Reflexões guiadas baseadas no conteúdo</li>
              <li>Tema claro/escuro e ajuste de fonte</li>
              <li>Compartilhamento de citações</li>
              <li>Backup e exportação de dados</li>
            </ul>
          </div>
        </Card>
      </div>
    </div>
  );
}