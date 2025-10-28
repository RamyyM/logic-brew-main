import { Card } from "@/components/ui/card";
import { Target, Lightbulb, Code2, Network } from "lucide-react";

export const ProjectOverview = () => {
  const objectives = [
    "Créer et intégrer des microservices indépendants",
    "Consommer les services via un front-end React",
    "Utiliser une API Gateway et GraphQL pour centraliser les requêtes",
    "Utiliser un assistant IA pour traduire et résumer du texte"
  ];

  const techStack = [
    { name: "Frontend", tech: "React", icon: Code2 },
    { name: "API Gateway", tech: "Spring Cloud Gateway", icon: Network },
    { name: "Student Service", tech: "Spring Boot + MySQL", icon: Code2 },
    { name: "Course & AI Service", tech: "Django + PostgreSQL", icon: Code2 }
  ];

  return (
    <section className="py-16 px-4 bg-background">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-2 gap-8">
          <Card className="p-8 shadow-card hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-3 mb-6">
              <Target className="w-8 h-8 text-primary" />
              <h2 className="text-2xl font-bold text-foreground">Objectifs du Projet</h2>
            </div>
            <ul className="space-y-3">
              {objectives.map((objective, index) => (
                <li key={index} className="flex items-start gap-3">
                  <Lightbulb className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                  <span className="text-muted-foreground">{objective}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="p-8 shadow-card hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-3 mb-6">
              <Code2 className="w-8 h-8 text-secondary" />
              <h2 className="text-2xl font-bold text-foreground">Stack Technique</h2>
            </div>
            <div className="space-y-4">
              {techStack.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div key={index} className="flex items-center gap-4 p-3 bg-muted/50 rounded-lg">
                    <Icon className="w-6 h-6 text-primary" />
                    <div>
                      <div className="font-semibold text-foreground">{item.name}</div>
                      <div className="text-sm text-muted-foreground">{item.tech}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};
