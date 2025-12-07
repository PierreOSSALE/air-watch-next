import { Wind, Thermometer, Droplets, Gauge, CloudRain, Sun } from "lucide-react";
import { Header } from "@/components/core/layout/Header";
import { AQIGauge } from "@/components/features/AQIGauge";
import { MetricCard } from "@/components/features/MetricCard";
import { ForecastChart } from "@/components/features/ForecastChart";
import { MapSection } from "@/components/features/MapSection";
import { HealthRecommendations } from "@/components/features/HealthRecommendations";
import { PollutantDetails } from "@/components/features/PollutantDetails";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative py-12 overflow-hidden">
        {/* Background glow */}
        <div 
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] opacity-30 pointer-events-none"
          style={{ background: 'var(--gradient-glow)' }}
        />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-8 animate-fade-in">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
              Qualité de l'Air en{" "}
              <span className="gradient-text">Temps Réel</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Surveillance et prédiction de la qualité de l'air pour la Tunisie. 
              Données actualisées toutes les heures.
            </p>
          </div>
          
          {/* Main AQI Display */}
          <div className="flex justify-center mb-12 animate-fade-in-delay-1">
            <div className="glass-strong rounded-2xl p-8 glow">
              <AQIGauge value={45} label="Tunis Centre · Mis à jour il y a 12 min" />
            </div>
          </div>
          
          {/* Metric Cards */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 animate-fade-in-delay-2">
            <MetricCard
              title="PM2.5"
              value="18"
              unit="µg/m³"
              icon={Wind}
              trend="down"
              trendValue="12%"
              status="good"
            />
            <MetricCard
              title="PM10"
              value="32"
              unit="µg/m³"
              icon={Gauge}
              trend="stable"
              trendValue="2%"
              status="good"
            />
            <MetricCard
              title="Température"
              value="28"
              unit="°C"
              icon={Thermometer}
              trend="up"
              trendValue="3°"
              status="moderate"
            />
            <MetricCard
              title="Humidité"
              value="72"
              unit="%"
              icon={Droplets}
              status="good"
            />
            <MetricCard
              title="UV Index"
              value="6"
              unit=""
              icon={Sun}
              status="warning"
            />
            <MetricCard
              title="Précipitations"
              value="0"
              unit="mm"
              icon={CloudRain}
              status="good"
            />
          </div>
        </div>
      </section>
      
      {/* Charts and Details Section */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <ForecastChart />
            <MapSection />
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <PollutantDetails />
            <HealthRecommendations />
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="border-t border-border py-8 mt-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Wind className="w-5 h-5 text-primary" />
              <span className="font-display font-semibold text-foreground">AirQuality</span>
              <span className="text-muted-foreground">· Tunisie</span>
            </div>
            <p className="text-sm text-muted-foreground text-center">
              Plateforme de prédiction de la qualité de l'air · Données mises à jour toutes les heures
            </p>
            <div className="flex items-center gap-4 text-sm">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">Documentation</a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">API</a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
