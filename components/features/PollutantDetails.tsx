import { Info } from "lucide-react";
import { cn } from "@/lib/utils";

interface Pollutant {
  name: string;
  value: number;
  unit: string;
  max: number;
  description: string;
}

const pollutants: Pollutant[] = [
  { name: "PM2.5", value: 18, unit: "µg/m³", max: 75, description: "Particules fines" },
  { name: "PM10", value: 32, unit: "µg/m³", max: 150, description: "Particules en suspension" },
  { name: "O₃", value: 45, unit: "ppb", max: 120, description: "Ozone" },
  { name: "NO₂", value: 28, unit: "ppb", max: 100, description: "Dioxyde d'azote" },
  { name: "SO₂", value: 12, unit: "ppb", max: 75, description: "Dioxyde de soufre" },
  { name: "CO", value: 0.8, unit: "ppm", max: 10, description: "Monoxyde de carbone" },
];

const getProgressColor = (value: number, max: number) => {
  const percentage = (value / max) * 100;
  if (percentage <= 33) return "bg-aqi-good";
  if (percentage <= 66) return "bg-aqi-moderate";
  if (percentage <= 85) return "bg-aqi-unhealthy-sensitive";
  return "bg-aqi-unhealthy";
};

export const PollutantDetails = () => {
  return (
    <div className="glass rounded-xl p-6 card-shadow">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-display text-xl font-semibold text-foreground">Détail des Polluants</h3>
          <p className="text-muted-foreground text-sm mt-1">Concentrations actuelles</p>
        </div>
        <button className="text-muted-foreground hover:text-foreground transition-colors">
          <Info className="w-5 h-5" />
        </button>
      </div>
      
      <div className="space-y-5">
        {pollutants.map((pollutant, index) => {
          const percentage = Math.min((pollutant.value / pollutant.max) * 100, 100);
          const progressColor = getProgressColor(pollutant.value, pollutant.max);
          
          return (
            <div
              key={pollutant.name}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-foreground">{pollutant.name}</span>
                  <span className="text-xs text-muted-foreground">({pollutant.description})</span>
                </div>
                <span className="text-foreground">
                  {pollutant.value} <span className="text-muted-foreground text-sm">{pollutant.unit}</span>
                </span>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <div
                  className={cn("h-full rounded-full transition-all duration-1000", progressColor)}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
