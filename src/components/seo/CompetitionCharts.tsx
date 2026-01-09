import React from "react";
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  ZAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  Legend
} from "recharts";
import type { CompetitivePosition } from "@shared/types";
export function MarketPositionBubbleChart({ data }: { data: CompetitivePosition[] }) {
  return (
    <div className="h-full w-full">
      <ResponsiveContainer width="100%" height="100%">
        <ScatterChart
          margin={{ top: 20, right: 20, bottom: 20, left: 20 }}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
          <XAxis 
            type="number" 
            dataKey="keywords" 
            name="Keywords" 
            unit="" 
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
            label={{ value: 'Total Keywords', position: 'insideBottom', offset: -5, fontSize: 12 }}
          />
          <YAxis 
            type="number" 
            dataKey="traffic" 
            name="Traffic" 
            unit="" 
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
            tickFormatter={(v) => `${v / 1000}k`}
            label={{ value: 'Monthly Traffic', angle: -90, position: 'insideLeft', fontSize: 12 }}
          />
          <ZAxis type="number" dataKey="authority" range={[50, 400]} name="Authority" />
          <Tooltip 
            cursor={{ strokeDasharray: '3 3' }}
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                const item = payload[0].payload as CompetitivePosition;
                return (
                  <div className="rounded-xl border bg-background p-4 shadow-2xl ring-1 ring-border min-w-[200px]">
                    <p className="text-sm font-bold text-foreground mb-3">{item.domain}</p>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs">
                        <span className="text-muted-foreground">Traffic:</span>
                        <span className="font-bold">{item.traffic.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-muted-foreground">Keywords:</span>
                        <span className="font-bold">{item.keywords.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-muted-foreground">Authority:</span>
                        <span className="font-bold text-primary">{item.authority}</span>
                      </div>
                    </div>
                  </div>
                );
              }
              return null;
            }}
          />
          <Legend verticalAlign="top" height={36}/>
          <Scatter name="Domain Positioning" data={data} fill="#FF642D">
            {data.map((entry, index) => (
              <Cell 
                key={`cell-${index}`} 
                fill={entry.isMain ? "#FF642D" : "#2C3E50"} 
                fillOpacity={entry.isMain ? 1 : 0.6}
              />
            ))}
          </Scatter>
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  );
}