import { cn } from "@/lib/utils";

interface AQIGaugeProps {
  value: number;
  maxValue?: number;
  size?: "sm" | "md" | "lg";
  label?: string;
}

const getAQICategory = (value: number) => {
  if (value <= 50) return { label: "Bon", color: "text-aqi-good", bg: "bg-aqi-good" };
  if (value <= 100) return { label: "Modéré", color: "text-aqi-moderate", bg: "bg-aqi-moderate" };
  if (value <= 150) return { label: "Mauvais (sensibles)", color: "text-aqi-unhealthy-sensitive", bg: "bg-aqi-unhealthy-sensitive" };
  if (value <= 200) return { label: "Mauvais", color: "text-aqi-unhealthy", bg: "bg-aqi-unhealthy" };
  if (value <= 300) return { label: "Très mauvais", color: "text-aqi-very-unhealthy", bg: "bg-aqi-very-unhealthy" };
  return { label: "Dangereux", color: "text-aqi-hazardous", bg: "bg-aqi-hazardous" };
};

export const AQIGauge = ({ value, maxValue = 500, size = "lg", label }: AQIGaugeProps) => {
  const category = getAQICategory(value);
  const percentage = Math.min((value / maxValue) * 100, 100);
  
  const sizeClasses = {
    sm: "w-24 h-24",
    md: "w-36 h-36",
    lg: "w-48 h-48",
  };

  const textSizes = {
    sm: "text-2xl",
    md: "text-4xl",
    lg: "text-6xl",
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div className={cn("relative", sizeClasses[size])}>
        {/* Background circle */}
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="hsl(var(--muted))"
            strokeWidth="8"
          />
          {/* Progress arc */}
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="url(#aqiGradient)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={`${percentage * 2.83} 283`}
            className="transition-all duration-1000 ease-out"
          />
          <defs>
            <linearGradient id="aqiGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="hsl(var(--aqi-good))" />
              <stop offset="25%" stopColor="hsl(var(--aqi-moderate))" />
              <stop offset="50%" stopColor="hsl(var(--aqi-unhealthy-sensitive))" />
              <stop offset="75%" stopColor="hsl(var(--aqi-unhealthy))" />
              <stop offset="100%" stopColor="hsl(var(--aqi-very-unhealthy))" />
            </linearGradient>
          </defs>
        </svg>
        
        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={cn("font-display font-bold", textSizes[size], category.color)}>
            {value}
          </span>
          <span className="text-muted-foreground text-sm">AQI</span>
        </div>
      </div>
      
      {/* Category label */}
      <div className="text-center">
        <span className={cn("inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium", category.bg, "text-background")}>
          {category.label}
        </span>
        {label && <p className="text-muted-foreground text-sm mt-2">{label}</p>}
      </div>
    </div>
  );
};
