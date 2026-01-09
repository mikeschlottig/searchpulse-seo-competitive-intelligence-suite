import React from "react";
import { ColumnDef } from "@tanstack/react-table";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Area, AreaChart, ResponsiveContainer } from "recharts";
import { DataTable } from "./DataTable";
import type { KeywordDetail, IntentType } from "@shared/types";
import { cn } from "@/lib/utils";
interface KeywordMagicTableProps {
  keywords: KeywordDetail[];
  globalFilter?: string;
  onGlobalFilterChange?: (value: string) => void;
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
export function KeywordMagicTable({ keywords, globalFilter, onGlobalFilterChange }: KeywordMagicTableProps) {
  const columns: ColumnDef<KeywordDetail>[] = [
    {
      accessorKey: "term",
      header: "Keyword",
      cell: ({ row }) => <span className="font-semibold text-foreground/90">{row.original.term}</span>,
    },
    {
      accessorKey: "intent",
      header: "Intent",
      cell: ({ row }) => {
        const intent = row.original.intent;
        return (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger>
                <Badge variant="secondary" className={cn("px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider", intentColors[intent])}>
                  {intent[0]}
                </Badge>
              </TooltipTrigger>
              <TooltipContent>
                <p className="text-xs font-medium">{intent} Intent</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        );
      },
    },
    {
      accessorKey: "volume",
      header: ({ column }) => <div className="text-right">Volume</div>,
      cell: ({ row }) => (
        <div className="flex flex-col items-end">
          <span className="font-mono text-xs font-bold">{row.original.volume.toLocaleString()}</span>
          <span className={cn("text-[10px]", row.original.searchVolumeGrowth > 0 ? "text-emerald-500" : "text-destructive")}>
            {row.original.searchVolumeGrowth > 0 ? '+' : ''}{row.original.searchVolumeGrowth}%
          </span>
        </div>
      ),
    },
    {
      accessorKey: "trend",
      header: "Trend",
      cell: ({ row }) => (
        <div className="h-8 w-[100px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={row.original.trend.map(v => ({ v }))}>
              <Area type="monotone" dataKey="v" stroke="#FF642D" fill="#FF642D" fillOpacity={0.1} strokeWidth={1.5} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      ),
      enableSorting: false,
    },
    {
      accessorKey: "kd",
      header: ({ column }) => <div className="text-right">KD %</div>,
      cell: ({ row }) => (
        <div className="flex items-center justify-end gap-2">
          <span className="font-mono text-xs font-bold">{row.original.kd}%</span>
          <div className="h-1.5 w-10 rounded-full bg-accent">
            <div
              className={cn("h-full rounded-full", getKDColor(row.original.kd))}
              style={{ width: `${row.original.kd}%` }}
            />
          </div>
        </div>
      ),
    },
    {
      accessorKey: "cpc",
      header: ({ column }) => <div className="text-right">CPC</div>,
      cell: ({ row }) => <div className="text-right font-mono text-xs font-medium">${row.original.cpc}</div>,
    },
    {
      accessorKey: "clickPotential",
      header: ({ column }) => <div className="text-right">Potential</div>,
      cell: ({ row }) => <div className="text-right font-mono text-xs font-bold text-primary">{row.original.clickPotential}%</div>,
    }
  ];
  return (
    <DataTable 
      columns={columns} 
      data={keywords} 
      globalFilterValue={globalFilter}
      onGlobalFilterChange={onGlobalFilterChange}
      searchPlaceholder="Filter keyword variations..." 
    />
  );
}