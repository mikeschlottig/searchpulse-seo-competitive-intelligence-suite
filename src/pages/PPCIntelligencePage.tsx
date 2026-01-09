import React, { useState, useEffect, useCallback } from "react";
import { Landmark, MousePointerClick, DollarSign, TrendingUp, Search, ExternalLink } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { DashboardHeader } from "@/components/seo/DashboardHeader";
import { StatCard } from "@/components/seo/StatCard";
import { AIInsights } from "@/components/seo/AIInsights";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { api } from "@/lib/api-client";
import { useSearchStore } from "@/hooks/use-search-store";
import type { PPCAnalyticsData } from "@shared/types";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
export function PPCIntelligencePage() {
  const currentDomain = useSearchStore(s => s.currentDomain);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<PPCAnalyticsData | null>(null);
  const fetchPPC = useCallback(async (domain: string) => {
    if (!domain) return;
    setLoading(true);
    try {
      const res = await api<PPCAnalyticsData>(`/api/analyze/ppc?url=${encodeURIComponent(domain)}`);
      setData(res);
    } catch (err) {
      toast.error("PPC data retrieval failed.");
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => {
    fetchPPC(currentDomain);
  }, [currentDomain, fetchPPC]);
  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
        <div className="space-y-8">
          <DashboardHeader
            title="PPC Intelligence"
            description="Analyze paid search advertising strategies and competitive ad spend"
            onSearch={fetchPPC}
            loading={loading}
            initialQuery={currentDomain}
          />
          {!data && loading ? (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-32 rounded-xl" />)}
            </div>
          ) : data ? (
            <div className="animate-fade-in space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Est. Monthly Spend" value={`${data.estMonthlySpend.toLocaleString()}`} subtext="Paid traffic cost" trend={14.2} icon={<DollarSign className="h-4 w-4" />} />
                <StatCard title="Avg. CPC" value={`${data.avgCpc}`} subtext="Cost per click" trend={-2.1} icon={<MousePointerClick className="h-4 w-4" />} />
                <StatCard title="Paid Keywords" value={data.totalPaidKeywords} subtext="Targeted terms" trend={5.8} icon={<Search className="h-4 w-4" />} />
                <StatCard title="Market Density" value={data.competitiveDensity} subtext="Competition index" icon={<Landmark className="h-4 w-4" />} />
              </div>
              <AIInsights domain={currentDomain} type="ppc" />
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <Card className="lg:col-span-2 border-border/50 shadow-soft">
                  <CardHeader>
                    <CardTitle>CPC Trend</CardTitle>
                    <CardDescription>Average cost-per-click fluctuations over time</CardDescription>
                  </CardHeader>
                  <CardContent className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={data.cpcTrend} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                        <defs>
                          <linearGradient id="colorCpc" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#2C3E50" stopOpacity={0.1} />
                            <stop offset="95%" stopColor="#2C3E50" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                        <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fontSize: 10}} />
                        <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10}} tickFormatter={(v) => `${v}`} />
                        <Tooltip />
                        <Area type="monotone" dataKey="value" stroke="#2C3E50" strokeWidth={2} fillOpacity={1} fill="url(#colorCpc)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
                <div className="space-y-6">
                  <h3 className="text-lg font-bold flex items-center gap-2"><TrendingUp className="h-5 w-5 text-primary" /> Top Ad Copies</h3>
                  {data.adCopies.map(ad => (
                    <Card key={ad.id} className="border-border/50 hover:border-primary/30 transition-colors">
                      <CardContent className="pt-6 space-y-2">
                        <div className="flex justify-between items-start">
                          <p className="text-xs text-muted-foreground font-mono">{ad.displayUrl}</p>
                          <ExternalLink className="h-3 w-3 text-muted-foreground" />
                        </div>
                        <h4 className="text-blue-600 dark:text-blue-400 font-medium hover:underline cursor-pointer">{ad.title}</h4>
                        <p className="text-sm text-foreground/80 leading-relaxed">{ad.description}</p>
                        <div className="pt-2">
                          <Badge variant="outline" className="text-[10px]">Sponsored</Badge>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </DashboardLayout>
  );
}