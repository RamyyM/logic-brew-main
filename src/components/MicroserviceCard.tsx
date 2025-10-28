import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LucideIcon } from "lucide-react";

interface Feature {
  text: string;
}

interface DatabaseField {
  name: string;
  type: string;
}

interface MicroserviceCardProps {
  title: string;
  icon: LucideIcon;
  color: string;
  features: Feature[];
  database?: {
    tables: {
      name: string;
      fields: DatabaseField[];
    }[];
  };
}

export const MicroserviceCard = ({
  title,
  icon: Icon,
  color,
  features,
  database
}: MicroserviceCardProps) => {
  return (
    <Card className="p-6 shadow-card hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      <div className="flex items-center gap-3 mb-6">
        <div className={`p-3 rounded-lg bg-gradient-to-br ${color}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        <h3 className="text-xl font-bold text-foreground">{title}</h3>
      </div>

      <div className="mb-6">
        <h4 className="font-semibold text-foreground mb-3 text-sm uppercase tracking-wide">
          Fonctionnalités
        </h4>
        <ul className="space-y-2">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
              <span className="text-primary mt-1">•</span>
              <span>{feature.text}</span>
            </li>
          ))}
        </ul>
      </div>

      {database && (
        <div>
          <h4 className="font-semibold text-foreground mb-3 text-sm uppercase tracking-wide">
            Schéma Base de Données
          </h4>
          <div className="space-y-3">
            {database.tables.map((table, index) => (
              <div key={index} className="bg-muted/50 p-3 rounded-lg">
                <div className="font-semibold text-foreground text-sm mb-2">{table.name}</div>
                <div className="flex flex-wrap gap-1.5">
                  {table.fields.map((field, fieldIndex) => (
                    <Badge key={fieldIndex} variant="secondary" className="text-xs">
                      {field.name}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
};
