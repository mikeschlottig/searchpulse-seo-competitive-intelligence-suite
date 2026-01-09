import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import type { TrafficDataPoint } from "@shared/types";
interface TrafficChartProps {
  data: TrafficDataPoint[];
}
export function TrafficChart({ data }: TrafficChartProps) {
  return (
    <div className="h-[400px] w-full mt-4">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
        >
          <defs>
            <linearGradient id="colorOrganic" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#FF642D" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#FF642D" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorPaid" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#2C3E50" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#2C3E50" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
          <XAxis 
            dataKey="date" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
            dy={10}
          />
          <YAxis 
            axisLine={false} 
            tickLine={false} 
            tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
            tickFormatter={(value) => `${value / 1000}k`}
          />
          <Tooltip 
            content={({ active, payload, label }) => {
              if (active && payload && payload.length) {
                return (
                  <div className="rounded-lg border bg-background p-3 shadow-xl ring-1 ring-border">
                    <p className="text-xs font-bold text-foreground mb-2">{label}</p>
                    {payload.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs">
                        <div className="h-2 w-2 rounded-full" style={{ backgroundColor: item.color }} />
                        <span className="text-muted-foreground">{item.name}:</span>
                        <span className="font-bold text-foreground">{item.value?.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                );
              }
              return null;
            }}
          />
          <Area
            type="monotone"
            dataKey="organic"
            name="Organic Traffic"
            stroke="#FF642D"
            strokeWidth={3}
            fillOpacity={1}
            fill="url(#colorOrganic)"
          />
          <Area
            type="monotone"
            dataKey="paid"
            name="Paid Traffic"
            stroke="#2C3E50"
            strokeWidth={3}
            fillOpacity={1}
            fill="url(#colorPaid)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}