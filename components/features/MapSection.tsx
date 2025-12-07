// components/features/MapSection.tsx

"use client";

import { useState } from "react";
import { MapPin, Navigation, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/core/ui/dialog";
import { cn } from "@/lib/utils";

const stations = [
  { id: 1, name: "Tunis Centre", aqi: 45, lat: "36.8065", lng: "10.1815", pm25: 18, pm10: 32, temp: 28 },
  { id: 2, name: "La Marsa", aqi: 62, lat: "36.8892", lng: "10.3229", pm25: 24, pm10: 42, temp: 29 },
  { id: 3, name: "Sfax", aqi: 78, lat: "34.7406", lng: "10.7603", pm25: 32, pm10: 55, temp: 30 },
  { id: 4, name: "Sousse", aqi: 35, lat: "35.8256", lng: "10.6084", pm25: 12, pm10: 25, temp: 27 },
];

const getAQIColor = (aqi: number) => {
  if (aqi <= 50) return "bg-aqi-good";
  if (aqi <= 100) return "bg-aqi-moderate";
  if (aqi <= 150) return "bg-aqi-unhealthy-sensitive";
  return "bg-aqi-unhealthy";
};

const getAQILabel = (aqi: number) => {
  if (aqi <= 50) return "Bon";
  if (aqi <= 100) return "Modéré";
  if (aqi <= 150) return "Mauvais (sensibles)";
  return "Mauvais";
};

export const MapSection = () => {
  const [selectedStation, setSelectedStation] = useState<typeof stations[0] | null>(null);
  const [locating, setLocating] = useState(false);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);

  const handleLocateMe = () => {
    if (!navigator.geolocation) {
      toast.error("La géolocalisation n'est pas supportée par votre navigateur");
      return;
    }

    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setUserLocation({ lat: latitude, lng: longitude });
        
        // Find nearest station
        let nearestStation = stations[0];
        let minDistance = Infinity;
        
        stations.forEach(station => {
          const distance = Math.sqrt(
            Math.pow(parseFloat(station.lat) - latitude, 2) +
            Math.pow(parseFloat(station.lng) - longitude, 2)
          );
          if (distance < minDistance) {
            minDistance = distance;
            nearestStation = station;
          }
        });
        
        setSelectedStation(nearestStation);
        toast.success(`Station la plus proche: ${nearestStation.name}`);
        setLocating(false);
      },
      (error) => {
        toast.error("Impossible d'obtenir votre position");
        setLocating(false);
      }
    );
  };

  return (
    <div className="glass rounded-xl p-6 card-shadow">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-display text-xl font-semibold text-foreground">Stations de Monitoring</h3>
          <p className="text-muted-foreground text-sm mt-1">Tunisie · 4 stations actives</p>
        </div>
        <button 
          className="flex items-center gap-2 text-primary text-sm hover:underline disabled:opacity-50"
          onClick={handleLocateMe}
          disabled={locating}
        >
          {locating ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Navigation className="w-4 h-4" />
          )}
          Ma position
        </button>
      </div>
      
      {/* Placeholder Map */}
      <div className="relative h-64 bg-secondary/50 rounded-lg overflow-hidden mb-4">
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2340E0D0' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        
        {/* User location marker */}
        {userLocation && (
          <div
            className="absolute w-4 h-4 bg-blue-500 rounded-full border-2 border-white animate-pulse"
            style={{ left: "50%", top: "50%", transform: "translate(-50%, -50%)" }}
          />
        )}
        
        {/* Map markers */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative w-full h-full">
            {stations.map((station, index) => (
              <div
                key={station.id}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
                style={{
                  left: `${25 + (index % 2) * 50}%`,
                  top: `${30 + Math.floor(index / 2) * 40}%`,
                }}
                onClick={() => setSelectedStation(station)}
              >
                <div className={cn(
                  "w-4 h-4 rounded-full animate-pulse-slow transition-transform hover:scale-150",
                  getAQIColor(station.aqi)
                )} />
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="bg-card px-3 py-2 rounded-lg shadow-lg whitespace-nowrap text-sm">
                    <p className="font-medium text-foreground">{station.name}</p>
                    <p className="text-muted-foreground">AQI: {station.aqi}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Legend */}
        <div className="absolute bottom-3 left-3 glass-strong rounded-lg px-3 py-2 text-xs">
          <p className="text-muted-foreground mb-1">Échelle AQI</p>
          <div className="h-2 w-32 rounded-full aqi-gradient" />
        </div>
      </div>
      
      {/* Station list */}
      <div className="space-y-2">
        {stations.map((station) => (
          <div
            key={station.id}
            onClick={() => setSelectedStation(station)}
            className={cn(
              "flex items-center justify-between p-3 rounded-lg transition-colors cursor-pointer",
              selectedStation?.id === station.id
                ? "bg-primary/10 border border-primary/30"
                : "bg-secondary/30 hover:bg-secondary/50"
            )}
          >
            <div className="flex items-center gap-3">
              <MapPin className="w-4 h-4 text-muted-foreground" />
              <span className="text-foreground">{station.name}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${getAQIColor(station.aqi)}`} />
              <span className="text-foreground font-medium">{station.aqi}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Station Detail Dialog */}
      <Dialog open={!!selectedStation} onOpenChange={() => setSelectedStation(null)}>
        <DialogContent className="glass-strong">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-primary" />
              {selectedStation?.name}
            </DialogTitle>
          </DialogHeader>
          
          {selectedStation && (
            <div className="space-y-4">
              <div className="flex items-center justify-center py-4">
                <div className="text-center">
                  <div className={cn(
                    "text-6xl font-bold",
                    selectedStation.aqi <= 50 ? "text-aqi-good" :
                    selectedStation.aqi <= 100 ? "text-aqi-moderate" :
                    "text-aqi-unhealthy-sensitive"
                  )}>
                    {selectedStation.aqi}
                  </div>
                  <div className={cn(
                    "inline-flex px-3 py-1 rounded-full text-sm mt-2",
                    getAQIColor(selectedStation.aqi),
                    "text-background"
                  )}>
                    {getAQILabel(selectedStation.aqi)}
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-3 rounded-lg bg-secondary/30">
                  <p className="text-sm text-muted-foreground">PM2.5</p>
                  <p className="text-xl font-bold text-foreground">{selectedStation.pm25}</p>
                  <p className="text-xs text-muted-foreground">µg/m³</p>
                </div>
                <div className="text-center p-3 rounded-lg bg-secondary/30">
                  <p className="text-sm text-muted-foreground">PM10</p>
                  <p className="text-xl font-bold text-foreground">{selectedStation.pm10}</p>
                  <p className="text-xs text-muted-foreground">µg/m³</p>
                </div>
                <div className="text-center p-3 rounded-lg bg-secondary/30">
                  <p className="text-sm text-muted-foreground">Temp</p>
                  <p className="text-xl font-bold text-foreground">{selectedStation.temp}</p>
                  <p className="text-xs text-muted-foreground">°C</p>
                </div>
              </div>
              
              <div className="text-center text-sm text-muted-foreground">
                <p>Coordonnées: {selectedStation.lat}, {selectedStation.lng}</p>
                <p className="mt-1">Dernière mise à jour: il y a 12 min</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};
