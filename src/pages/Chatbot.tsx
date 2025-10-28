import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Languages, FileText, Send, Loader2 } from "lucide-react";

export default function Chatbot() {
  const [text, setText] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAction = async (action: 'translate' | 'summarize') => {
    if (!text.trim()) {
      toast.error("Veuillez entrer du texte");
      return;
    }

    setLoading(true);
    setResult("");

    try {
      const { data, error } = await supabase.functions.invoke('ai-assistant', {
        body: { action, text }
      });

      if (error) {
        if (error.message.includes('429')) {
          toast.error("Limite de taux dépassée. Réessayez plus tard.");
        } else if (error.message.includes('402')) {
          toast.error("Crédit insuffisant. Ajoutez des crédits dans les paramètres.");
        } else {
          toast.error("Erreur lors du traitement");
        }
        throw error;
      }

      if (data?.error) {
        toast.error(data.error);
        return;
      }

      setResult(data.result);
      toast.success(action === 'translate' ? "Traduction réussie" : "Résumé généré");
    } catch (error: any) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto py-8 px-4 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Assistant IA</h1>
        <p className="text-muted-foreground">
          Utilisez l'intelligence artificielle pour traduire et résumer du texte
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="p-6 shadow-card">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-lg bg-gradient-to-br from-primary to-primary-glow">
              <Languages className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-foreground">Traduction</h3>
              <p className="text-sm text-muted-foreground">Traduire le texte automatiquement</p>
            </div>
          </div>
          <p className="text-sm text-muted-foreground mb-4">
            Le texte sera traduit en français s'il est dans une autre langue, ou en anglais s'il est en français.
          </p>
          <Button
            onClick={() => handleAction('translate')}
            disabled={loading || !text.trim()}
            className="w-full"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Traduction en cours...
              </>
            ) : (
              <>
                <Send className="w-4 h-4 mr-2" />
                Traduire
              </>
            )}
          </Button>
        </Card>

        <Card className="p-6 shadow-card">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-lg bg-gradient-to-br from-secondary to-teal-400">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-foreground">Résumé</h3>
              <p className="text-sm text-muted-foreground">Générer un résumé concis</p>
            </div>
          </div>
          <p className="text-sm text-muted-foreground mb-4">
            L'IA générera un résumé clair et concis du texte fourni.
          </p>
          <Button
            onClick={() => handleAction('summarize')}
            disabled={loading || !text.trim()}
            className="w-full"
            variant="secondary"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Résumé en cours...
              </>
            ) : (
              <>
                <Send className="w-4 h-4 mr-2" />
                Résumer
              </>
            )}
          </Button>
        </Card>
      </div>

      <Card className="mt-6 p-6 shadow-card">
        <h3 className="font-bold text-foreground mb-4">Texte à traiter</h3>
        <Textarea
          placeholder="Entrez votre texte ici..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={8}
          className="mb-4"
        />
        
        {result && (
          <div className="mt-6 p-4 bg-muted/50 rounded-lg border border-border">
            <h4 className="font-semibold text-foreground mb-2">Résultat :</h4>
            <p className="text-foreground whitespace-pre-wrap">{result}</p>
          </div>
        )}
      </Card>

      <div className="mt-6 p-4 bg-accent/10 border border-accent/20 rounded-lg">
        <p className="text-sm text-muted-foreground">
          <strong>Note :</strong> L'assistant IA utilise des modèles avancés pour fournir des traductions et résumés de haute qualité. Les résultats sont générés en temps réel.
        </p>
      </div>
    </div>
  );
}