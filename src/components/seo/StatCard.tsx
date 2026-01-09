import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";
interface StatCardProps {
  title: string;
  value: string | number;
  subtext: string;
  trend?: number;
  icon?: React.ReactNode;
  className?: string;
}
export function StatCard({ title, value, subtext, trend, icon, className }: StatCardProps) {
  const isPositive = trend && trend > 0;
  return (
    <Card className={cn("overflow-hidden border-border/50 bg-card hover:border-primary/20 transition-colors", className)}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
          {title}
        </CardTitle>
        <div className="rounded-md bg-accent p-2 text-foreground/80">
          {icon}
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold tracking-tight">{value}</div>
        <div className="mt-1 flex items-center gap-2">
          {trend !== undefined && (
            <span className={cn(
              "flex items-center text-xs font-medium",
              isPositive ? "text-emerald-500" : "text-destructive"
            )}>
              {isPositive ? <TrendingUp className="mr-1 h-3 w-3" /> : <TrendingDown className="mr-1 h-3 w-3" />}
              {Math.abs(trend)}%
            </span>
          )}
          <span className="text-xs text-muted-foreground">{subtext}</span>
        </div>
      </CardContent>
    </Card>
  );
}