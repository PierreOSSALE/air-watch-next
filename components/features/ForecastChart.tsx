"use client"; // <--- Add this line here

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts";

const forecastData = [
  { time: "06:00", aqi: 42, predicted: 45 },
  { time: "09:00", aqi: 58, predicted: 62 },
  { time: "12:00", aqi: 75, predicted: 78 },
  { time: "15:00", aqi: 89, predicted: 92 },
  { time: "18:00", aqi: 72, predicted: 68 },
  { time: "21:00", aqi: 55, predicted: 52 },
  { time: "00:00", aqi: null, predicted: 48 },
  { time: "03:00", aqi: null, predicted: 44 },
];

export const ForecastChart = () => {
  return (
    <div className="glass rounded-xl p-6 card-shadow">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-display text-xl font-semibold text-foreground">
            Prévisions 24h
          </h3>
          <p className="text-muted-foreground text-sm mt-1">
            Indice de qualité de l'air
          </p>
        </div>
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-primary" />
            <span className="text-muted-foreground">Actuel</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-primary/40" />
            <span className="text-muted-foreground">Prédit</span>
          </div>
        </div>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={forecastData}
            margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorAqi" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="hsl(174, 72%, 56%)"
                  stopOpacity={0.3}
                />
                <stop
                  offset="95%"
                  stopColor="hsl(174, 72%, 56%)"
                  stopOpacity={0}
                />
              </linearGradient>
              <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="hsl(174, 72%, 56%)"
                  stopOpacity={0.1}
                />
                <stop
                  offset="95%"
                  stopColor="hsl(174, 72%, 56%)"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="hsl(var(--border))"
              vertical={false}
            />
            <XAxis
              dataKey="time"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
              domain={[0, 150]}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px",
                boxShadow: "var(--shadow-card)",
              }}
              labelStyle={{ color: "hsl(var(--foreground))" }}
            />
            <Area
              type="monotone"
              dataKey="aqi"
              stroke="hsl(174, 72%, 56%)"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorAqi)"
              connectNulls={false}
            />
            <Area
              type="monotone"
              dataKey="predicted"
              stroke="hsl(174, 72%, 56%)"
              strokeWidth={2}
              strokeDasharray="5 5"
              fillOpacity={1}
              fill="url(#colorPredicted)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
