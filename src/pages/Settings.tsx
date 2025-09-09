import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useTheme } from "@/components/ui/theme-provider";
import { useSettings } from "@/hooks/useLocalStorage";
import { Moon, Sun, Monitor, Type, Download, Trash2, Settings as SettingsIcon } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Settings() {
  const { theme, setTheme } = useTheme();
  const [settings, setSettings] = useSettings();
  const { toast } = useToast();

  const clearAllData = () => {
    if (confirm("Tem certeza que deseja limpar todos os dados? Esta ação não pode ser desfeita.")) {
      localStorage.clear();
      window.location.reload();
      toast({
        title: "Dados limpos",
        description: "Todos os dados foram removidos com sucesso.",
      });
    }
  };

  const exportData = () => {
    const data = {
      favorites: JSON.parse(localStorage.getItem('book-favorites') || '[]'),
      notes: JSON.parse(localStorage.getItem('book-notes') || '{}'),
      progress: JSON.parse(localStorage.getItem('reading-progress') || '{}'),
      reflections: JSON.parse(localStorage.getItem('reflection-answers') || '{}'),
      settings: JSON.parse(localStorage.getItem('app-settings') || '{}'),
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ponto-de-inflexao-dados-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    toast({
      title: "Dados exportados",
      description: "Seus dados foram exportados com sucesso!",
    });
  };

  const updateSettings = (key: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const getThemeIcon = () => {
    switch (theme) {
      case 'light': return <Sun className="h-4 w-4" />;
      case 'dark': return <Moon className="h-4 w-4" />;
      default: return <Monitor className="h-4 w-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/20">
      {/* Header */}
      <div className="gradient-hero text-primary-foreground px-6 pt-12 pb-6 rounded-b-3xl shadow-float">
        <div className="text-center fade-in">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <SettingsIcon className="h-8 w-8" />
          </div>
          <h1 className="font-playfair text-2xl font-bold mb-2">
            Configurações
          </h1>
          <p className="text-primary-foreground/80 text-sm">
            Personalize sua experiência de leitura
          </p>
        </div>
      </div>

      {/* Settings */}
      <div className="px-6 py-6 space-y-6">
        {/* Appearance */}
        <Card className="p-6 shadow-card">
          <h3 className="font-semibold mb-4">Aparência</h3>
          
          <div className="space-y-4">
            {/* Theme */}
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Tema</div>
                <div className="text-sm text-muted-foreground">
                  Escolha entre claro, escuro ou automático
                </div>
              </div>
              <Select value={theme} onValueChange={setTheme}>
                <SelectTrigger className="w-32">
                  <SelectValue>
                    <div className="flex items-center gap-2">
                      {getThemeIcon()}
                      <span className="capitalize">{theme === 'system' ? 'Auto' : theme}</span>
                    </div>
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="light">
                    <div className="flex items-center gap-2">
                      <Sun className="h-4 w-4" />
                      <span>Claro</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="dark">
                    <div className="flex items-center gap-2">
                      <Moon className="h-4 w-4" />
                      <span>Escuro</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="system">
                    <div className="flex items-center gap-2">
                      <Monitor className="h-4 w-4" />
                      <span>Automático</span>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Font Size */}
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Tamanho da fonte</div>
                <div className="text-sm text-muted-foreground">
                  Ajuste o tamanho do texto para melhor leitura
                </div>
              </div>
              <Select 
                value={settings.fontSize} 
                onValueChange={(value) => updateSettings('fontSize', value)}
              >
                <SelectTrigger className="w-32">
                  <SelectValue>
                    <div className="flex items-center gap-2">
                      <Type className="h-4 w-4" />
                      <span className="capitalize">{settings.fontSize}</span>
                    </div>
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="small">Pequeno</SelectItem>
                  <SelectItem value="medium">Médio</SelectItem>
                  <SelectItem value="large">Grande</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </Card>

        {/* Reading */}
        <Card className="p-6 shadow-card">
          <h3 className="font-semibold mb-4">Leitura</h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Marcação automática</div>
                <div className="text-sm text-muted-foreground">
                  Salvar progresso automaticamente durante a leitura
                </div>
              </div>
              <Switch
                checked={settings.autoBookmark}
                onCheckedChange={(value) => updateSettings('autoBookmark', value)}
              />
            </div>
          </div>
        </Card>

        {/* Data Management */}
        <Card className="p-6 shadow-card">
          <h3 className="font-semibold mb-4">Gerenciar dados</h3>
          
          <div className="space-y-3">
            <Button
              variant="outline"
              onClick={exportData}
              className="w-full justify-start"
            >
              <Download className="h-4 w-4 mr-2" />
              Exportar meus dados
            </Button>
            
            <Button
              variant="destructive"
              onClick={clearAllData}
              className="w-full justify-start"
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Limpar todos os dados
            </Button>
          </div>
          
          <p className="text-xs text-muted-foreground mt-3">
            Todos os dados são armazenados localmente no seu dispositivo. 
            O backup permite restaurar seus dados em outro dispositivo.
          </p>
        </Card>

        {/* About */}
        <Card className="p-6 shadow-card">
          <h3 className="font-semibold mb-4">Sobre o aplicativo</h3>
          
          <div className="space-y-2 text-sm text-muted-foreground">
            <p><strong>Versão:</strong> 1.0.0</p>
            <p><strong>Livro:</strong> Ponto de Inflexão</p>
            <p><strong>Autor:</strong> Flávio Augusto da Silva</p>
            <p className="mt-4 leading-relaxed">
              Este aplicativo foi desenvolvido para proporcionar uma experiência de leitura 
              interativa e personalizada, permitindo que você aproveite ao máximo os 
              ensinamentos do livro.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}