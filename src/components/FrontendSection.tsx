import { Card } from "@/components/ui/card";
import { Monitor, Zap, Filter, FormInput, Bot, Route } from "lucide-react";

export const FrontendSection = () => {
  const features = [
    {
      icon: Monitor,
      title: "Interfaces Interactives",
      description: "Construction d'interfaces utilisateur pour tous les services"
    },
    {
      icon: Zap,
      title: "Consommation API",
      description: "Endpoints REST et GraphQL depuis les microservices"
    },
    {
      icon: Filter,
      title: "Filtrage Dynamique",
      description: "Affichage et filtrage de données (étudiants, cours, événements)"
    },
    {
      icon: FormInput,
      title: "Gestion de Formulaires",
      description: "Soumission de formulaires pour ajout/modification d'enregistrements"
    },
    {
      icon: Bot,
      title: "Interface Chatbot",
      description: "Intégration d'assistance en temps réel pour les étudiants"
    },
    {
      icon: Route,
      title: "Navigation Cohérente",
      description: "Système de navigation unifié (liens, boutons, barres de recherche)"
    }
  ];

  return (
    <section className="py-16 px-4 bg-background">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-primary to-secondary text-white px-4 py-2 rounded-full mb-4">
            <Monitor className="w-5 h-5" />
            <span className="font-semibold">Frontend React</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Interface Utilisateur Moderne
          </h2>
          <p className="text-lg text-muted-foreground">
            React avec hooks (useState, useEffect) pour une gestion d'état efficace
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="p-6 shadow-card hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="p-4 rounded-full bg-gradient-to-br from-primary/10 to-secondary/10 mb-4">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
