import { Card } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

export const SummarySection = () => {
  const summary = [
    {
      service: "Student Service",
      tech: "Spring Boot",
      features: [
        "CRUD étudiants",
        "Recherche multi-critères",
        "Association avec universités"
      ]
    },
    {
      service: "Course Service",
      tech: "Django",
      features: [
        "CRUD cours",
        "Association étudiants-cours",
        "Gestion horaires"
      ]
    },
    {
      service: "AI Chatbot",
      tech: "Django + Transformers",
      features: [
        "Traduction de texte",
        "Résumé de texte",
        "Assistance IA"
      ]
    },
    {
      service: "Frontend",
      tech: "React",
      features: [
        "UI interactive",
        "Formulaires dynamiques",
        "Interface chatbot"
      ]
    },
    {
      service: "API Gateway",
      tech: "Spring Cloud Gateway",
      features: [
        "Centralisation requêtes",
        "Routage intelligent",
        "GraphQL integration"
      ]
    }
  ];

  return (
    <section className="py-16 px-4 bg-background">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Résumé Technique
          </h2>
          <p className="text-lg text-muted-foreground">
            Vue d'ensemble complète des services et technologies
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {summary.map((item, index) => (
            <Card
              key={index}
              className="p-6 shadow-card hover:shadow-lg transition-all duration-300"
            >
              <div className="mb-4">
                <h3 className="font-bold text-foreground text-lg mb-1">{item.service}</h3>
                <div className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                  {item.tech}
                </div>
              </div>
              <ul className="space-y-2">
                {item.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-secondary mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>

        <Card className="mt-12 p-8 bg-gradient-to-br from-primary via-primary-glow to-secondary text-white">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">Points Clés du Projet</h3>
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-4xl font-bold mb-2">3</div>
                <div className="text-white/90">Microservices Indépendants</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">5</div>
                <div className="text-white/90">Technologies Différentes</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">GraphQL</div>
                <div className="text-white/90">Optimisation des Requêtes</div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};
