import { Card } from "@/components/ui/card";
import { Network, GitBranch, Workflow, Sparkles } from "lucide-react";

export const ArchitectureSection = () => {
  return (
    <section className="py-16 px-4 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Architecture & Intégration
          </h2>
          <p className="text-lg text-muted-foreground">
            Communication centralisée et optimisée entre les services
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Card className="p-6 shadow-card">
            <div className="flex flex-col items-center text-center">
              <div className="p-4 rounded-full bg-gradient-to-br from-primary to-primary-glow mb-4">
                <GitBranch className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold text-foreground mb-2">Services Indépendants</h3>
              <p className="text-sm text-muted-foreground">
                Chaque service possède ses propres endpoints REST ou GraphQL
              </p>
            </div>
          </Card>

          <Card className="p-6 shadow-card">
            <div className="flex flex-col items-center text-center">
              <div className="p-4 rounded-full bg-gradient-to-br from-secondary to-teal-400 mb-4">
                <Network className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold text-foreground mb-2">API Gateway</h3>
              <p className="text-sm text-muted-foreground">
                Spring Cloud Gateway centralise et route les requêtes vers les services appropriés
              </p>
            </div>
          </Card>

          <Card className="p-6 shadow-card">
            <div className="flex flex-col items-center text-center">
              <div className="p-4 rounded-full bg-gradient-to-br from-accent to-orange-400 mb-4">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold text-foreground mb-2">GraphQL</h3>
              <p className="text-sm text-muted-foreground">
                Récupération optimisée des données nécessaires en une seule requête
              </p>
            </div>
          </Card>
        </div>

        <Card className="p-8 bg-gradient-to-br from-primary/5 to-secondary/5 border-2 border-primary/20">
          <div className="flex items-start gap-4">
            <Workflow className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-foreground text-xl mb-3">
                Fonctionnalités Additionnelles
              </h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Affichage de la liste des étudiants avec leurs cours associés</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>
                    GraphQL pour récupérer les données des services Student et Course en une seule requête
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Filtrage et recherche dynamiques directement dans le front-end</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>UI claire et responsive montrant les relations étudiant-cours</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>
                    Réduction du nombre de requêtes serveur en récupérant uniquement les champs requis
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};
