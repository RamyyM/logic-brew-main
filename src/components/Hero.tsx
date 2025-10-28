import { GraduationCap } from "lucide-react";

export const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary-glow to-secondary py-24 px-4">
      <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="flex items-center justify-center mb-6">
          <GraduationCap className="w-16 h-16 text-white" />
        </div>
        <h1 className="text-4xl md:text-6xl font-bold text-center text-white mb-6">
          Campus Student Management
        </h1>
        <p className="text-xl md:text-2xl text-center text-white/90 mb-4">
          Système de Gestion avec Architecture Microservices
        </p>
        <div className="flex flex-wrap justify-center gap-4 text-white/80 text-sm md:text-base">
          <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
            Master 1 - Data Science & Intelligent Systems
          </div>
          <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
            Université Abdelhamid Mehri Constantine 2
          </div>
          <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
            2025 - 2026
          </div>
        </div>
      </div>
    </section>
  );
};
