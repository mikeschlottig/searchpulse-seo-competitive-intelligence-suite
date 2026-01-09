import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Area, AreaChart, ResponsiveContainer } from "recharts";
import type { KeywordDetail, IntentType } from "@shared/types";
import { cn } from "@/lib/utils";
interface KeywordMagicTableProps {
  keywords: KeywordDetail[];
}
const intentColors: Record<IntentType, string> = {
  Informational: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  Commercial: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
  Transactional: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  Navigational: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
};
const getKDColor = (kd: number) => {
  if (kd < 30) return "bg-emerald-500";
  if (kd < 60) return "bg-amber-500";
  return "bg-destructive";
};
export function KeywordMagicTable({ keywords }: KeywordMagicTableProps) {
  return (
    <div className="rounded-xl border border-border/50 bg-card overflow-hidden">
      <Table>
        <TableHeader className="bg-muted/50">
          <TableRow>
            <TableHead className="w-[280px]">Keyword</TableHead>
            <TableHead>Intent</TableHead>
            <TableHead className="text-right">Volume</TableHead>
            <TableHead className="text-right">Trend</TableHead>
            <TableHead className="text-right">KD %</TableHead>
            <TableHead className="text-right">CPC</TableHead>
            <TableHead className="text-right">Potential</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {keywords.map((kw, i) => (
            <TableRow key={i} className="group hover:bg-accent/50">
              <TableCell className="font-semibold text-foreground/90">{kw.term}</TableCell>
              <TableCell>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger>
                      <Badge variant="secondary" className={cn("px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider", intentColors[kw.intent])}>
                        {kw.intent[0]}
                      </Badge>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="text-xs font-medium">{kw.intent} Intent</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </TableCell>
              <TableCell className="text-right">
                <div className="flex flex-col items-end">
                  <span className="font-mono text-xs font-bold">{kw.volume.toLocaleString()}</span>
                  <span className={cn("text-[10px]", kw.searchVolumeGrowth > 0 ? "text-emerald-500" : "text-destructive")}>
                    {kw.searchVolumeGrowth > 0 ? '+' : ''}{kw.searchVolumeGrowth}%
                  </span>
                </div>
              </TableCell>
              <TableCell className="w-[100px]">
                <div className="h-8 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={kw.trend.map(v => ({ v }))}>
                      <Area type="monotone" dataKey="v" stroke="#FF642D" fill="#FF642D" fillOpacity={0.1} strokeWidth={1.5} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </TableCell>
              <TableCell className="text-right">
                <div className="flex items-center justify-end gap-2">
                  <span className="font-mono text-xs font-bold">{kw.kd}%</span>
                  <div className="h-1.5 w-10 rounded-full bg-accent">
                    <div
                      className={cn("h-full rounded-full", getKDColor(kw.kd))}
                      style={{ width: `${kw.kd}%` }}
                    />
                  </div>
                </div>
              </TableCell>
              <TableCell className="text-right font-mono text-xs font-medium">${kw.cpc}</TableCell>
              <TableCell className="text-right">
                <div className="inline-flex items-center gap-1.5">
                  <span className="font-mono text-xs font-bold text-primary">{kw.clickPotential}%</span>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}