import { Header } from "@/components/core/layout/Header";
import { ForecastChart } from "@/components/features/ForecastChart";
import { Calendar, TrendingUp, Clock, Sun, CloudRain, Wind } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/core/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/core/ui/tabs";

const hourlyData = [
  { time: "06:00", aqi: 42, temp: 24, humidity: 78 },
  { time: "07:00", aqi: 45, temp: 25, humidity: 76 },
  { time: "08:00", aqi: 52, temp: 26, humidity: 72 },
  { time: "09:00", aqi: 58, temp: 27, humidity: 68 },
  { time: "10:00", aqi: 65, temp: 28, humidity: 65 },
  { time: "11:00", aqi: 72, temp: 29, humidity: 62 },
  { time: "12:00", aqi: 78, temp: 30, humidity: 58 },
  { time: "13:00", aqi: 82, temp: 31, humidity: 55 },
  { time: "14:00", aqi: 85, temp: 32, humidity: 52 },
  { time: "15:00", aqi: 82, temp: 31, humidity: 54 },
  { time: "16:00", aqi: 76, temp: 30, humidity: 58 },
  { time: "17:00", aqi: 68, temp: 29, humidity: 62 },
  { time: "18:00", aqi: 58, temp: 28, humidity: 68 },
  { time: "19:00", aqi: 52, temp: 27, humidity: 72 },
  { time: "20:00", aqi: 48, temp: 26, humidity: 75 },
  { time: "21:00", aqi: 45, temp: 25, humidity: 78 },
];

const weeklyForecast = [
  { day: "Lundi", icon: Sun, high: 85, low: 42, temp: 32 },
  { day: "Mardi", icon: Sun, high: 78, low: 45, temp: 31 },
  { day: "Mercredi", icon: CloudRain, high: 65, low: 38, temp: 28 },
  { day: "Jeudi", icon: CloudRain, high: 58, low: 35, temp: 26 },
  { day: "Vendredi", icon: Wind, high: 72, low: 40, temp: 29 },
  { day: "Samedi", icon: Sun, high: 82, low: 48, temp: 31 },
  { day: "Dimanche", icon: Sun, high: 88, low: 52, temp: 33 },
];

const getAQIColor = (aqi: number) => {
  if (aqi <= 50) return "text-aqi-good";
  if (aqi <= 100) return "text-aqi-moderate";
  if (aqi <= 150) return "text-aqi-unhealthy-sensitive";
  return "text-aqi-unhealthy";
};

const getAQIBg = (aqi: number) => {
  if (aqi <= 50) return "bg-aqi-good/10";
  if (aqi <= 100) return "bg-aqi-moderate/10";
  if (aqi <= 150) return "bg-aqi-unhealthy-sensitive/10";
  return "bg-aqi-unhealthy/10";
};

const Forecasts = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold text-foreground mb-2">
            Prévisions de Qualité de l'Air
          </h1>
          <p className="text-muted-foreground">
            Prévisions horaires et hebdomadaires pour Bissau et ses environs
          </p>
        </div>

        <Tabs defaultValue="daily" className="mb-8">
          <TabsList className="glass">
            <TabsTrigger value="daily" className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              24 heures
            </TabsTrigger>
            <TabsTrigger value="weekly" className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              7 jours
            </TabsTrigger>
          </TabsList>

          <TabsContent value="daily" className="mt-6">
            <div className="grid gap-6">
              <ForecastChart />
              
              <Card className="glass border-border/50">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-primary" />
                    Prévisions Horaires Détaillées
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-3">
                    {hourlyData.slice(0, 8).map((hour) => (
                      <div
                        key={hour.time}
                        className={`p-3 rounded-lg text-center ${getAQIBg(hour.aqi)}`}
                      >
                        <p className="text-sm text-muted-foreground mb-1">{hour.time}</p>
                        <p className={`text-2xl font-bold ${getAQIColor(hour.aqi)}`}>
                          {hour.aqi}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">{hour.temp}°C</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="weekly" className="mt-6">
            <Card className="glass border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  Prévisions sur 7 Jours
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {weeklyForecast.map((day) => {
                    const Icon = day.icon;
                    return (
                      <div
                        key={day.day}
                        className="flex items-center justify-between p-4 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors"
                      >
                        <div className="flex items-center gap-4">
                          <Icon className="w-8 h-8 text-primary" />
                          <div>
                            <p className="font-medium text-foreground">{day.day}</p>
                            <p className="text-sm text-muted-foreground">{day.temp}°C</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-6">
                          <div className="text-center">
                            <p className="text-xs text-muted-foreground">Max AQI</p>
                            <p className={`font-bold ${getAQIColor(day.high)}`}>{day.high}</p>
                          </div>
                          <div className="text-center">
                            <p className="text-xs text-muted-foreground">Min AQI</p>
                            <p className={`font-bold ${getAQIColor(day.low)}`}>{day.low}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default Forecasts;
