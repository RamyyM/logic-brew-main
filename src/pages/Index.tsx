import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, BookOpen, MessageSquare, Database, GraduationCap } from "lucide-react";

const Index = () => {
  const features = [
    {
      icon: Users,
      title: "Gestion des Étudiants",
      description: "Ajoutez, modifiez et gérez les profils des étudiants",
      link: "/students",
      color: "from-primary to-primary-glow"
    },
    {
      icon: BookOpen,
      title: "Gestion des Cours",
      description: "Organisez et planifiez les cours et horaires",
      link: "/courses",
      color: "from-secondary to-teal-400"
    },
    {
      icon: MessageSquare,
      title: "Assistant IA",
      description: "Traduction et résumé de texte avec l'IA",
      link: "/chatbot",
      color: "from-accent to-orange-400"
    }
  ];

  return (
    <div className="min-h-screen">
      <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary-glow to-secondary py-24 px-4">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="container mx-auto max-w-6xl relative z-10 text-center">
          <div className="flex items-center justify-center mb-6">
            <GraduationCap className="w-20 h-20 text-white" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Campus Student Management
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8">
            Système de gestion complet avec architecture microservices
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/students">
              <Button size="lg" variant="secondary">
                Commencer
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-background">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Fonctionnalités Principales
            </h2>
            <p className="text-lg text-muted-foreground">
              Tout ce dont vous avez besoin pour gérer votre campus
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Link key={index} to={feature.link}>
                  <Card className="p-6 h-full shadow-card hover:shadow-lg transition-all duration-300 hover:-translate-y-2 cursor-pointer">
                    <div className={`p-4 rounded-full bg-gradient-to-br ${feature.color} w-fit mb-4`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="font-bold text-xl text-foreground mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-4xl">
          <Card className="p-8 bg-gradient-to-br from-primary/5 to-secondary/5 border-2 border-primary/20">
            <div className="flex items-start gap-4">
              <Database className="w-12 h-12 text-primary flex-shrink-0" />
              <div>
                <h3 className="font-bold text-foreground text-2xl mb-3">
                  À propos du système
                </h3>
                <p className="text-muted-foreground mb-4">
                  Ce système de gestion de campus utilise une architecture microservices moderne pour offrir une solution robuste et scalable. Il permet de :
                </p>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Gérer les profils des étudiants et leurs inscriptions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Organiser les cours, horaires et instructeurs</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Utiliser l'intelligence artificielle pour la traduction et les résumés</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Bénéficier d'une interface moderne et responsive</span>
                  </li>
                </ul>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Index;
