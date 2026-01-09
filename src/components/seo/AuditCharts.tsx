import React from "react";
import {
  RadialBarChart,
  RadialBar,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend
} from "recharts";
interface HealthGaugeProps {
  score: number;
}
export function HealthGauge({ score }: HealthGaugeProps) {
  const data = [
    {
      name: "Score",
      value: score,
      fill: score > 80 ? "#10b981" : score > 60 ? "#f59e0b" : "#ef4444",
    },
  ];
  return (
    <div className="relative h-64 w-64 mx-auto">
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-4xl font-bold tracking-tighter">{score}</span>
        <span className="text-xs font-medium text-muted-foreground uppercase">Health Score</span>
      </div>
      <ResponsiveContainer width="100%" height="100%">
        <RadialBarChart
          cx="50%"
          cy="50%"
          innerRadius="70%"
          outerRadius="100%"
          barSize={20}
          data={data}
          startAngle={180}
          endAngle={-180}
        >
          <RadialBar
            background
            dataKey="value"
            cornerRadius={10}
          />
        </RadialBarChart>
      </ResponsiveContainer>
    </div>
  );
}
interface IssueDistributionProps {
  errors: number;
  warnings: number;
  notices: number;
}
export function IssueSeverityChart({ errors, warnings, notices }: IssueDistributionProps) {
  const data = [
    { name: "Errors", value: errors, color: "#ef4444" },
    { name: "Warnings", value: warnings, color: "#f59e0b" },
    { name: "Notices", value: notices, color: "#3b82f6" },
  ];
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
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
            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }}
          />
          <Legend 
            verticalAlign="bottom" 
            align="center"
            formatter={(value) => <span className="text-xs font-semibold text-muted-foreground">{value}</span>}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}