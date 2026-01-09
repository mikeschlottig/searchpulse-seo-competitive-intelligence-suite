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
import type { Keyword, IntentType } from "@shared/types";
interface KeywordTableProps {
  keywords: Keyword[];
}
const intentColors: Record<IntentType, string> = {
  Informational: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  Commercial: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
  Transactional: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  Navigational: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
};
export function KeywordTable({ keywords }: KeywordTableProps) {
  return (
    <div className="rounded-xl border border-border/50 bg-card">
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="w-[300px]">Keyword</TableHead>
            <TableHead>Intent</TableHead>
            <TableHead className="text-right">Pos</TableHead>
            <TableHead className="text-right">Volume</TableHead>
            <TableHead className="text-right">KD %</TableHead>
            <TableHead className="text-right">CPC (USD)</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {keywords.map((kw, i) => (
            <TableRow key={i} className="group hover:bg-accent/50">
              <TableCell className="font-medium">{kw.term}</TableCell>
              <TableCell>
                <Badge variant="secondary" className={intentColors[kw.intent]}>
                  {kw.intent[0]}
                </Badge>
              </TableCell>
              <TableCell className="text-right">
                <span className="font-mono text-xs">{kw.position}</span>
              </TableCell>
              <TableCell className="text-right font-mono text-xs">
                {kw.volume.toLocaleString()}
              </TableCell>
              <TableCell className="text-right">
                <div className="flex items-center justify-end gap-2">
                  <span className="font-mono text-xs">{kw.kd}%</span>
                  <div className="h-1.5 w-12 rounded-full bg-accent">
                    <div 
                      className="h-full rounded-full bg-primary" 
                      style={{ width: `${kw.kd}%` }} 
                    />
                  </div>
                </div>
              </TableCell>
              <TableCell className="text-right font-mono text-xs">
                ${kw.cpc}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}