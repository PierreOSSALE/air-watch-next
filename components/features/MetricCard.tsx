import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/core/ui/tooltip";

interface MetricCardProps {
  title: string;
  value: string | number;
  unit: string;
  icon: LucideIcon;
  trend?: "up" | "down" | "stable";
  trendValue?: string;
  status?: "good" | "moderate" | "warning" | "danger";
  className?: string;
}

const statusDescriptions = {
  good: "Niveau excellent - Pas de risque pour la santé",
  moderate: "Niveau acceptable - Surveillance recommandée",
  warning: "Niveau élevé - Personnes sensibles à risque",
  danger: "Niveau dangereux - Évitez les activités extérieures",
};

const metricDescriptions: Record<string, string> = {
  "PM2.5": "Particules fines de diamètre inférieur à 2.5 micromètres.",
  "PM10": "Particules en suspension de diamètre inférieur à 10 micromètres.",
  "Température": "Température de l'air ambiant mesurée à l'ombre.",
  "Humidité": "Pourcentage d'humidité relative dans l'air.",
  "UV Index": "Indice UV. Au-dessus de 6: protection recommandée.",
  "Précipitations": "Quantité de pluie sur la dernière heure.",
};

export const MetricCard = ({
  title,
  value,
  unit,
  icon: Icon,
  trend,
  trendValue,
  status = "good",
  className,
}: MetricCardProps) => {
  const statusColors = {
    good: "border-aqi-good/30 hover:border-aqi-good/50",
    moderate: "border-aqi-moderate/30 hover:border-aqi-moderate/50",
    warning: "border-aqi-unhealthy-sensitive/30 hover:border-aqi-unhealthy-sensitive/50",
    danger: "border-aqi-unhealthy/30 hover:border-aqi-unhealthy/50",
  };

  const iconColors = {
    good: "text-aqi-good bg-aqi-good/10",
    moderate: "text-aqi-moderate bg-aqi-moderate/10",
    warning: "text-aqi-unhealthy-sensitive bg-aqi-unhealthy-sensitive/10",
    danger: "text-aqi-unhealthy bg-aqi-unhealthy/10",
  };

  const trendIcons = {
    up: "↑",
    down: "↓",
    stable: "→",
  };

  const trendColors = {
    up: "text-aqi-unhealthy",
    down: "text-aqi-good",
    stable: "text-muted-foreground",
  };

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div
          className={cn(
            "glass rounded-xl p-5 transition-all duration-300 hover:scale-[1.02] card-shadow cursor-pointer",
            statusColors[status],
            className
          )}
        >
          <div className="flex items-start justify-between mb-4">
            <div className={cn("p-2.5 rounded-lg", iconColors[status])}>
              <Icon className="w-5 h-5" />
            </div>
            {trend && trendValue && (
              <span className={cn("text-sm font-medium flex items-center gap-1", trendColors[trend])}>
                {trendIcons[trend]} {trendValue}
              </span>
            )}
          </div>
          
          <div>
            <p className="text-muted-foreground text-sm mb-1">{title}</p>
            <div className="flex items-baseline gap-1.5">
              <span className="font-display text-3xl font-bold text-foreground">{value}</span>
              <span className="text-muted-foreground text-sm">{unit}</span>
            </div>
          </div>
        </div>
      </TooltipTrigger>
      <TooltipContent side="bottom" className="max-w-xs">
        <p className="font-medium">{title}</p>
        <p className="text-sm text-muted-foreground mt-1">
          {metricDescriptions[title] || "Métrique de qualité de l'air"}
        </p>
        <p className={cn("text-sm mt-2", iconColors[status].split(" ")[0])}>
          {statusDescriptions[status]}
        </p>
      </TooltipContent>
    </Tooltip>
  );
};
