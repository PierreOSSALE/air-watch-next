import { Heart, Wind, Activity, ShieldCheck, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

interface Recommendation {
  icon: React.ElementType;
  title: string;
  description: string;
  type: "safe" | "caution" | "warning";
}

const recommendations: Recommendation[] = [
  {
    icon: Activity,
    title: "Activités en extérieur",
    description: "Conditions favorables pour le sport et les activités physiques en plein air.",
    type: "safe",
  },
  {
    icon: Wind,
    title: "Aération recommandée",
    description: "Profitez pour aérer votre domicile pendant les heures de faible pollution.",
    type: "safe",
  },
  {
    icon: Heart,
    title: "Personnes sensibles",
    description: "Les personnes asthmatiques peuvent sortir sans précautions particulières.",
    type: "safe",
  },
  {
    icon: ShieldCheck,
    title: "Masques non requis",
    description: "Qualité de l'air acceptable, pas besoin de protection respiratoire.",
    type: "safe",
  },
];

export const HealthRecommendations = () => {
  return (
    <div className="glass rounded-xl p-6 card-shadow">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-lg bg-aqi-good/10">
          <ShieldCheck className="w-5 h-5 text-aqi-good" />
        </div>
        <div>
          <h3 className="font-display text-xl font-semibold text-foreground">Recommandations Santé</h3>
          <p className="text-muted-foreground text-sm">Basées sur l'indice actuel</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {recommendations.map((rec, index) => {
          const Icon = rec.icon;
          const typeStyles = {
            safe: "border-aqi-good/20 bg-aqi-good/5",
            caution: "border-aqi-moderate/20 bg-aqi-moderate/5",
            warning: "border-aqi-unhealthy/20 bg-aqi-unhealthy/5",
          };
          const iconStyles = {
            safe: "text-aqi-good",
            caution: "text-aqi-moderate",
            warning: "text-aqi-unhealthy",
          };
          
          return (
            <div
              key={index}
              className={cn(
                "p-4 rounded-lg border transition-all duration-300 hover:scale-[1.01]",
                typeStyles[rec.type],
                "animate-fade-in"
              )}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start gap-3">
                <Icon className={cn("w-5 h-5 mt-0.5 flex-shrink-0", iconStyles[rec.type])} />
                <div>
                  <h4 className="font-medium text-foreground mb-1">{rec.title}</h4>
                  <p className="text-sm text-muted-foreground">{rec.description}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
