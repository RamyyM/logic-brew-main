import { Link, useLocation } from "react-router-dom";
import { GraduationCap, Users, BookOpen, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";

export const Navigation = () => {
  const location = useLocation();

  const links = [
    { to: "/", label: "Accueil", icon: GraduationCap },
    { to: "/students", label: "Étudiants", icon: Users },
    { to: "/courses", label: "Cours", icon: BookOpen },
    { to: "/chatbot", label: "Assistant IA", icon: MessageSquare }
  ];

  return (
    <nav className="bg-gradient-to-r from-primary to-secondary shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 text-white font-bold text-xl">
            <GraduationCap className="w-8 h-8" />
            <span className="hidden sm:inline">Campus Management</span>
          </Link>
          
          <div className="flex gap-1">
            {links.map((link) => {
              const Icon = link.icon;
              const isActive = location.pathname === link.to;
              
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-lg transition-all",
                    isActive
                      ? "bg-white/20 text-white"
                      : "text-white/80 hover:bg-white/10 hover:text-white"
                  )}
                >
                  <Icon className="w-5 h-5" />
                  <span className="hidden md:inline">{link.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
};