import React, { useState, useEffect, useCallback } from "react";
import { Split, Check, X, FileSearch, ArrowRight, Target } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { DashboardHeader } from "@/components/seo/DashboardHeader";
import { StatCard } from "@/components/seo/StatCard";
import { AIInsights } from "@/components/seo/AIInsights";
import { DataTable } from "@/components/seo/DataTable";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { api } from "@/lib/api-client";
import { useSearchStore } from "@/hooks/use-search-store";
import type { ContentGapKeyword } from "@shared/types";
import { ColumnDef } from "@tanstack/react-table";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
export function ContentGapPage() {
  const currentDomain = useSearchStore(s => s.currentDomain);
  const [competitor, setCompetitor] = useState("apple.com");
  const [loading, setLoading] = useState(false);
  const [keywords, setKeywords] = useState<ContentGapKeyword[]>([]);
  const fetchGapAnalysis = useCallback(async (domain: string) => {
    if (!domain || !competitor) return;
    setLoading(true);
    try {
      const data = await api<ContentGapKeyword[]>(`/api/analyze/gaps?domain=${encodeURIComponent(domain)}&competitor=${encodeURIComponent(competitor)}`);
      setKeywords(data);
    } catch (err) {
      toast.error("Content Gap analysis failed.");
    } finally {
      setLoading(false);
    }
  }, [competitor]);
  useEffect(() => {
    fetchGapAnalysis(currentDomain);
  }, [currentDomain, fetchGapAnalysis]);
  const columns: ColumnDef<ContentGapKeyword>[] = [
    {
      accessorKey: "term",
      header: "Keyword",
      cell: ({ row }) => <span className="font-bold">{row.original.term}</span>,
    },
    {
      accessorKey: "ranksInDomainA",
      header: () => <div className="text-center">Your Rank</div>,
      cell: ({ row }) => (
        <div className="flex justify-center">
          {row.original.ranksInDomainA ? (
            <div className="bg-emerald-100 text-emerald-600 p-1 rounded-full"><Check className="h-4 w-4" /></div>
          ) : (
            <div className="bg-red-100 text-red-600 p-1 rounded-full"><X className="h-4 w-4" /></div>
          )}
        </div>
      ),
    },
    {
      accessorKey: "ranksInDomainB",
      header: () => <div className="text-center">Competitor Rank</div>,
      cell: ({ row }) => (
        <div className="flex justify-center">
          {row.original.ranksInDomainB ? (
            <div className="bg-emerald-100 text-emerald-600 p-1 rounded-full"><Check className="h-4 w-4" /></div>
          ) : (
            <div className="bg-red-100 text-red-600 p-1 rounded-full"><X className="h-4 w-4" /></div>
          )}
        </div>
      ),
    },
    {
      accessorKey: "gapType",
      header: "Status",
      cell: ({ row }) => (
        <Badge variant="secondary" className={cn(
          "px-2 py-0.5 font-bold text-[10px] uppercase",
          row.original.gapType === 'Missing' ? "bg-red-100 text-red-700" :
          row.original.gapType === 'Unique' ? "bg-emerald-100 text-emerald-700" :
          "bg-blue-100 text-blue-700"
        )}>
          {row.original.gapType}
        </Badge>
      ),
    },
    {
      accessorKey: "volume",
      header: ({ column }) => <div className="text-right">Volume</div>,
      cell: ({ row }) => <div className="text-right font-mono text-xs">{row.original.volume.toLocaleString()}</div>,
    },
    {
      accessorKey: "kd",
      header: ({ column }) => <div className="text-right">Difficulty</div>,
      cell: ({ row }) => <div className="text-right font-mono text-xs">{row.original.kd}%</div>,
    }
  ];
  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
        <div className="space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 bg-card p-6 rounded-2xl border border-border/50 shadow-sm">
            <div className="space-y-1">
              <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Content Gap Analysis</h1>
              <p className="text-sm text-muted-foreground">Compare ranking keywords between your domain and competitors</p>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto">
              <div className="flex items-center gap-2 w-full">
                <Input value={currentDomain} disabled className="bg-muted w-full sm:w-48" />
                <ArrowRight className="h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Competitor Domain" 
                  value={competitor} 
                  onChange={(e) => setCompetitor(e.target.value)}
                  className="w-full sm:w-48" 
                />
              </div>
              <Button className="btn-gradient w-full sm:w-auto" onClick={() => fetchGapAnalysis(currentDomain)} disabled={loading}>
                {loading ? "Analyzing..." : "Run Gap Analysis"}
              </Button>
            </div>
          </div>
          <AIInsights domain={currentDomain} type="content-gap" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatCard title="Missing Keywords" value={keywords.filter(k => k.gapType === 'Missing').length} subtext="Untapped opportunities" icon={<FileSearch className="h-4 w-4" />} />
            <StatCard title="Common Keywords" value={keywords.filter(k => k.gapType === 'Overlapping').length} subtext="Direct competition" icon={<Split className="h-4 w-4" />} />
            <StatCard title="Your Edge" value={keywords.filter(k => k.gapType === 'Unique').length} subtext="Exclusive keywords" icon={<Target className="h-4 w-4" />} />
          </div>
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle>Keyword Comparison Matrix</CardTitle>
              <CardDescription>Detailed view of where you rank relative to {competitor}</CardDescription>
            </CardHeader>
            <CardContent>
              <DataTable columns={columns} data={keywords} />
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}