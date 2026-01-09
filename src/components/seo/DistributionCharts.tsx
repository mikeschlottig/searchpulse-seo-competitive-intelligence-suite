import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";
import type { TrafficSource, DeviceStat } from "@shared/types";
export function SourceDonut({ data }: { data: TrafficSource[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={80}
          paddingAngle={5}
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip
          contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1)" }}
          itemStyle={{ fontSize: "12px", fontWeight: "bold" }}
        />
        <Legend 
          verticalAlign="bottom" 
          height={36} 
          formatter={(value) => <span className="text-xs font-medium text-muted-foreground">{value}</span>}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}
export function DeviceDistribution({ data }: { data: DeviceStat[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
        layout="vertical"
        data={data}
        margin={{ top: 20, right: 30, left: 40, bottom: 5 }}
      >
        <XAxis type="number" hide />
        <YAxis 
          dataKey="device" 
          type="category" 
          axisLine={false} 
          tickLine={false} 
          tick={{ fontSize: 12, fontWeight: "bold" }}
        />
        <Tooltip
          cursor={{ fill: 'transparent' }}
          contentStyle={{ borderRadius: "12px", border: "none" }}
        />
        <Bar dataKey="percentage" fill="#2C3E50" radius={[0, 4, 4, 0]}>
          {data.map((_, index) => (
            <Cell key={`cell-${index}`} fill={index === 0 ? "#FF642D" : index === 1 ? "#2C3E50" : "#E2E8F0"} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}