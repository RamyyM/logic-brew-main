import { Users, BookOpen, MessageSquare } from "lucide-react";
import { MicroserviceCard } from "./MicroserviceCard";

export const MicroservicesSection = () => {
  const services = [
    {
      title: "Student Service",
      icon: Users,
      color: "from-primary to-primary-glow",
      features: [
        { text: "Ajouter, modifier, supprimer un étudiant" },
        { text: "Lister tous les étudiants" },
        { text: "Rechercher un étudiant par nom, ID ou université" },
        { text: "Filtrer les étudiants par cours ou événements" },
        { text: "Associer les étudiants aux universités" }
      ],
      database: {
        tables: [
          {
            name: "Student",
            fields: [
              { name: "id", type: "int" },
              { name: "first_name", type: "string" },
              { name: "last_name", type: "string" },
              { name: "email", type: "string" },
              { name: "university_id", type: "int" }
            ]
          },
          {
            name: "University",
            fields: [
              { name: "id", type: "int" },
              { name: "name", type: "string" },
              { name: "location", type: "string" }
            ]
          }
        ]
      }
    },
    {
      title: "Course Service",
      icon: BookOpen,
      color: "from-secondary to-teal-400",
      features: [
        { text: "Ajouter, modifier, supprimer un cours" },
        { text: "Lister tous les cours disponibles" },
        { text: "Associer les étudiants aux cours" },
        { text: "Gérer les horaires des cours" },
        { text: "Rechercher des cours par nom, instructeur ou catégorie" }
      ],
      database: {
        tables: [
          {
            name: "Course",
            fields: [
              { name: "id", type: "int" },
              { name: "name", type: "string" },
              { name: "instructor", type: "string" },
              { name: "category", type: "string" },
              { name: "schedule", type: "datetime" }
            ]
          },
          {
            name: "StudentCourse",
            fields: [
              { name: "id", type: "int" },
              { name: "student_id", type: "int" },
              { name: "course_id", type: "int" }
            ]
          }
        ]
      }
    },
    {
      title: "AI Chatbot Service",
      icon: MessageSquare,
      color: "from-accent to-orange-400",
      features: [
        { text: "Traduction de texte multilingue" },
        { text: "Résumé intelligent de texte" },
        { text: "Utilisation de Transformers (Hugging Face)" },
        { text: "Assistance en temps réel pour les étudiants" }
      ]
    }
  ];

  return (
    <section className="py-16 px-4 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Architecture Microservices
          </h2>
          <p className="text-lg text-muted-foreground">
            Trois services indépendants communiquant via API Gateway et GraphQL
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <MicroserviceCard key={index} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};
