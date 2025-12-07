// app/(admin)/History/page.tsx

"use client"; // 👈 Nécessaire pour utiliser useState

import { useState } from "react";
import { Header } from "@/components/core/layout/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/core/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/core/ui/select";
import { Calendar, BarChart3, Download, Filter } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from "recharts";
import { Button } from "@/components/core/ui/button";

// Définition des types pour aider TypeScript
type MonthlyDataType = { month: string; aqi: number; pm25: number; pm10: number };
type DailyDataType = { day: string; aqi: number; pm25: number; pm10: number };
type CombinedData = MonthlyDataType | DailyDataType;

const monthlyData: MonthlyDataType[] = [
  { month: "Jan", aqi: 45, pm25: 18, pm10: 32 },
  { month: "Fév", aqi: 52, pm25: 22, pm10: 38 },
  { month: "Mar", aqi: 68, pm25: 28, pm10: 45 },
  { month: "Avr", aqi: 75, pm25: 32, pm10: 52 },
  { month: "Mai", aqi: 82, pm25: 38, pm10: 58 },
  { month: "Juin", aqi: 78, pm25: 35, pm10: 55 },
  { month: "Juil", aqi: 65, pm25: 28, pm10: 48 },
  { month: "Août", aqi: 58, pm25: 24, pm10: 42 },
  { month: "Sep", aqi: 62, pm25: 26, pm10: 44 },
  { month: "Oct", aqi: 55, pm25: 22, pm10: 38 },
  { month: "Nov", aqi: 48, pm25: 19, pm10: 34 },
  { month: "Déc", aqi: 42, pm25: 16, pm10: 30 },
];

const dailyData: DailyDataType[] = Array.from({ length: 30 }, (_, i) => ({
  day: `${i + 1}`,
  aqi: Math.floor(Math.random() * 60) + 30,
  pm25: Math.floor(Math.random() * 30) + 10,
  pm10: Math.floor(Math.random() * 40) + 20,
}));

const History = () => {
  const [period, setPeriod] = useState("monthly");
  const [station, setStation] = useState("all");

  // Détermination de la source de données
  const monthly = period === "monthly";
  const data: CombinedData[] = monthly ? monthlyData : dailyData;

  const handleExport = () => {
    // Détermination des étiquettes d'exportation
    const periodLabel = monthly ? "Période" : "Jour";

    const csvContent = [
      [periodLabel, "AQI", "PM2.5", "PM10"].join(","),
      
      ...data.map(row => {
        let periodValue: string;
        
        // Utilisation de la discrimination de type pour accéder aux propriétés spécifiques ('month' ou 'day')
        if (monthly) {
            // TypeScript sait que 'row' est de type MonthlyDataType
            periodValue = (row as MonthlyDataType).month; 
        } else {
            // TypeScript sait que 'row' est de type DailyDataType
            periodValue = `Jour ${(row as DailyDataType).day}`; 
        }

        return [
          periodValue,
          row.aqi,
          row.pm25,
          row.pm10
        ].join(",");
      })
      
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `air_quality_${period}_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Nous supposons que le Header est géré par la mise en page racine ou incluse ici */}
      <Header /> 
      
      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="font-display text-3xl font-bold text-foreground mb-2">
              Historique des Données
            </h1>
            <p className="text-muted-foreground">
              Analyse des tendances de qualité de l'air
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <Select value={period} onValueChange={setPeriod}>
              <SelectTrigger className="w-40 glass">
                <Calendar className="w-4 h-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="daily">30 derniers jours</SelectItem>
                <SelectItem value="monthly">12 derniers mois</SelectItem>
              </SelectContent>
            </Select>
            
            <Select value={station} onValueChange={setStation}>
              <SelectTrigger className="w-40 glass">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Toutes stations</SelectItem>
                <SelectItem value="centre">Bissau Centre</SelectItem>
                <SelectItem value="bandim">Bandim</SelectItem>
                <SelectItem value="airport">Aéroport</SelectItem>
              </SelectContent>
            </Select>
            
            <Button variant="outline" className="glass" onClick={handleExport}>
              <Download className="w-4 h-4 mr-2" />
              Exporter
            </Button>
          </div>
        </div>

        <div className="grid gap-6">
          {/* AQI Trend Chart */}
          <Card className="glass border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-primary" />
                Évolution de l'Indice AQI
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis 
                      dataKey={monthly ? "month" : "day"} // Utilisation de 'monthly'
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                    />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px',
                      }}
                    />
                    <Legend />
                    <Line 
                      type="monotone" 
                      dataKey="aqi" 
                      stroke="hsl(174, 72%, 56%)" 
                      strokeWidth={2}
                      dot={{ fill: 'hsl(174, 72%, 56%)', strokeWidth: 2 }}
                      name="AQI"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Pollutants Comparison (BarChart) */}
          <Card className="glass border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-primary" />
                Comparaison des Polluants
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis 
                      dataKey={monthly ? "month" : "day"} // Utilisation de 'monthly'
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                    />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px',
                      }}
                    />
                    <Legend />
                    <Bar dataKey="pm25" fill="hsl(174, 72%, 56%)" name="PM2.5 (µg/m³)" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="pm10" fill="hsl(174, 72%, 40%)" name="PM10 (µg/m³)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Statistics Summary */}
          {/* ... (Le reste des cartes de résumé reste inchangé) ... */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {/* ... (Cards) ... */}
            <Card className="glass border-border/50">
              <CardContent className="p-4 text-center">
                <p className="text-sm text-muted-foreground">AQI Moyen</p>
                <p className="text-3xl font-bold text-aqi-moderate">
                  {Math.round(data.reduce((a, b) => a + b.aqi, 0) / data.length)}
                </p>
              </CardContent>
            </Card>
            <Card className="glass border-border/50">
              <CardContent className="p-4 text-center">
                <p className="text-sm text-muted-foreground">AQI Max</p>
                <p className="text-3xl font-bold text-aqi-unhealthy-sensitive">
                  {Math.max(...data.map(d => d.aqi))}
                </p>
              </CardContent>
            </Card>
            <Card className="glass border-border/50">
              <CardContent className="p-4 text-center">
                <p className="text-sm text-muted-foreground">AQI Min</p>
                <p className="text-3xl font-bold text-aqi-good">
                  {Math.min(...data.map(d => d.aqi))}
                </p>
              </CardContent>
            </Card>
            <Card className="glass border-border/50">
              <CardContent className="p-4 text-center">
                <p className="text-sm text-muted-foreground">Jours "Bon"</p>
                <p className="text-3xl font-bold text-aqi-good">
                  {data.filter(d => d.aqi <= 50).length}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default History;