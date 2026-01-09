import React, { useState, useEffect, useCallback } from "react";
import { Swords, Target, Layers } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { DashboardHeader } from "@/components/seo/DashboardHeader";
import { StatCard } from "@/components/seo/StatCard";
import { MarketPositionBubbleChart } from "@/components/seo/CompetitionCharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { api } from "@/lib/api-client";
import { useSearchStore } from "@/hooks/use-search-store";
import type { CompetitorOverview, CompetitivePosition } from "@shared/types";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
export function CompetitiveMapPage() {
  const currentDomain = useSearchStore((s) => s.currentDomain);
  const setDomain = useSearchStore((s) => s.setDomain);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<{ competitors: CompetitorOverview[], positions: CompetitivePosition[] } | null>(null);
  const fetchCompetition = useCallback(async (domain: string) => {
    if (!domain) return;
    setLoading(true);
    try {
      const result = await api<{ competitors: CompetitorOverview[], positions: CompetitivePosition[] }>(`/api/analyze/competitors?url=${encodeURIComponent(domain)}`);
      setData(result);
      if (domain !== currentDomain) {
        setDomain(domain);
      }
    } catch (err) {
      toast.error("Failed to fetch competitive data.");
    } finally {
      setLoading(false);
    }
  }, [currentDomain, setDomain]);
  useEffect(() => {
    fetchCompetition(currentDomain);
  }, [currentDomain, fetchCompetition]);
  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
        <div className="space-y-8">
          <DashboardHeader
            title="Competitive Landscape"
            description="Visualize market share and compare domain performance against rivals"
            onSearch={fetchCompetition}
            loading={loading}
            initialQuery={currentDomain}
          />
          {loading && !data ? (
            <div className="space-y-8">
              <Skeleton className="h-[400px] w-full rounded-2xl" />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[1, 2, 3].map((i) => <Skeleton key={i} className="h-32 rounded-xl" />)}
              </div>
            </div>
          ) : data ? (
            <div className="animate-fade-in space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <Card className="lg:col-span-2 border-border/50">
                  <CardHeader>
                    <CardTitle>Market Positioning</CardTitle>
                    <CardDescription>Bubbles represent authority score relative to keywords and traffic</CardDescription>
                  </CardHeader>
                  <CardContent className="h-[450px]">
                    <MarketPositionBubbleChart data={data.positions} />
                  </CardContent>
                </Card>
                <div className="space-y-6">
                  <StatCard
                    title="Main Competitors"
                    value={data.competitors.length}
                    subtext="Industry leaders identified"
                    icon={<Swords className="h-4 w-4" />}
                  />
                  <StatCard
                    title="Market Overlap"
                    value="24.5%"
                    subtext="Avg. shared keywords"
                    trend={5.2}
                    icon={<Layers className="h-4 w-4" />}
                  />
                  <StatCard
                    title="Position Health"
                    value="Strong"
                    subtext="Market share trend"
                    trend={12.4}
                    icon={<Target className="h-4 w-4" />}
                  />
                </div>
              </div>
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle>Competitor Overview</CardTitle>
                  <CardDescription>Detailed breakdown of your closest search rivals</CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Competitor Domain</TableHead>
                        <TableHead className="text-right">Authority</TableHead>
                        <TableHead className="text-right">Est. Traffic</TableHead>
                        <TableHead className="text-right">Common Keywords</TableHead>
                        <TableHead className="text-right">Market Share</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {data.competitors.map((comp) => (
                        <TableRow key={comp.id}>
                          <TableCell className="font-bold text-primary">{comp.name}</TableCell>
                          <TableCell className="text-right">
                            <span className="font-mono text-xs font-bold">{comp.authority}</span>
                          </TableCell>
                          <TableCell className="text-right font-mono text-xs">
                            {comp.traffic.toLocaleString()}
                          </TableCell>
                          <TableCell className="text-right font-mono text-xs">
                            {comp.commonKeywords.toLocaleString()}
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex items-center justify-end gap-2">
                              <span className="font-mono text-xs">{comp.marketShare}%</span>
                              <div className="h-1.5 w-16 rounded-full bg-accent">
                                <div
                                  className="h-full rounded-full bg-primary"
                                  style={{ width: `${comp.marketShare * 5}%` }}
                                />
                              </div>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>
          ) : null}
        </div>
      </div>
    </DashboardLayout>
  );
}