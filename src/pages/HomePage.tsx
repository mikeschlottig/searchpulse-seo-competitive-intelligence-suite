import React, { useState, useEffect, useCallback } from "react";
import { ExternalLink, ShieldAlert, BarChart, MousePointer2, UserPlus, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatCard } from "@/components/seo/StatCard";
import { TrafficChart } from "@/components/seo/TrafficChart";
import { KeywordTable } from "@/components/seo/KeywordTable";
import { AIInsights } from "@/components/seo/AIInsights";
import { DashboardHeader } from "@/components/seo/DashboardHeader";
import { api } from "@/lib/api-client";
import { useSearchStore } from "@/hooks/use-search-store";
import type { DomainStats } from "@shared/types";
import { toast, Toaster } from "sonner";
export function HomePage() {
  const currentDomain = useSearchStore((s) => s.currentDomain);
  const setDomain = useSearchStore((s) => s.setDomain);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<DomainStats | null>(null);
  const fetchAnalysis = useCallback(async (domain: string) => {
    if (!domain) return;
    setLoading(true);
    try {
      const result = await api<DomainStats>(`/api/analyze/domain?url=${encodeURIComponent(domain)}`);
      setData(result);
      if (domain !== currentDomain) {
        setDomain(domain);
      }
    } catch (err) {
      toast.error("Failed to fetch domain data. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [currentDomain, setDomain]);
  useEffect(() => {
    fetchAnalysis(currentDomain);
  }, [currentDomain, fetchAnalysis]);
  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
        <div className="space-y-8">
          <DashboardHeader
            title="Domain Overview"
            description="Analyze domain authority, traffic, and search performance"
            onSearch={fetchAnalysis}
            loading={loading}
            initialQuery={currentDomain}
          />
          {!data && loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((i) => <Skeleton key={i} className="h-32 rounded-xl" />)}
            </div>
          ) : data ? (
            <div className="animate-fade-in space-y-8">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-xl bg-accent flex items-center justify-center font-bold text-lg">
                  {data.domain[0]?.toUpperCase() || "?"}
                </div>
                <div>
                  <h2 className="text-2xl font-bold flex items-center gap-2">
                    {data.domain}
                    <ExternalLink className="h-4 w-4 text-muted-foreground cursor-pointer" />
                  </h2>
                  <p className="text-sm text-muted-foreground">Global rank: #{Math.floor(data.organicTraffic / 100)}</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                  title="Authority Score"
                  value={data.authorityScore}
                  subtext="Very High"
                  trend={12}
                  icon={<ShieldAlert className="h-4 w-4" />}
                />
                <StatCard
                  title="Organic Traffic"
                  value={data.organicTraffic.toLocaleString()}
                  subtext="visits / mo"
                  trend={8.2}
                  icon={<BarChart className="h-4 w-4" />}
                />
                <StatCard
                  title="Organic Keywords"
                  value={data.organicKeywords.toLocaleString()}
                  subtext="top search results"
                  trend={-2.4}
                  icon={<MousePointer2 className="h-4 w-4" />}
                />
                <StatCard
                  title="Backlinks"
                  value={(data.backlinks / 1000000).toFixed(1) + "M"}
                  subtext="referring domains"
                  trend={15.1}
                  icon={<UserPlus className="h-4 w-4" />}
                />
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <Card className="lg:col-span-2 border-border/50">
                  <div className="p-1">
                    <AIInsights 
                      domain={data.domain} 
                      type="summary" 
                    />
                  </div>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>Traffic Trends</CardTitle>
                        <CardDescription>Estimated organic and paid traffic over the last year</CardDescription>
                      </div>
                      <div className="flex gap-4">
                        <div className="flex items-center gap-2">
                          <div className="h-3 w-3 rounded-full bg-[#FF642D]" />
                          <span className="text-xs font-medium">Organic</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="h-3 w-3 rounded-full bg-[#2C3E50]" />
                          <span className="text-xs font-medium">Paid</span>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <TrafficChart data={data.trafficTrend} />
                  </CardContent>
                </Card>
                <div className="space-y-8">
                  <Card className="border-border/50">
                    <CardHeader>
                      <CardTitle className="text-lg">Key Insights</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {[
                        { label: "High Authority", desc: "Domain ranks in the top 0.1% globally.", color: "text-blue-500" },
                        { label: "Growth Potential", desc: "Organic search share increased by 14% this month.", color: "text-emerald-500" },
                        { label: "Backlink Health", desc: "98% of backlinks are from reputable sources.", color: "text-purple-500" }
                      ].map((insight, idx) => (
                        <div key={idx} className="flex gap-4 p-3 rounded-lg bg-accent/30">
                          <div className={`mt-1 h-2 w-2 rounded-full shrink-0 ${insight.color.replace('text', 'bg')}`} />
                          <div className="space-y-1">
                            <p className={`text-sm font-bold ${insight.color}`}>{insight.label}</p>
                            <p className="text-xs text-muted-foreground">{insight.desc}</p>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold">Top Organic Keywords</h3>
                  <Button variant="outline" size="sm" className="gap-2">
                    View Full Report <ExternalLink className="h-3 w-3" />
                  </Button>
                </div>
                <KeywordTable keywords={data.topKeywords} />
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
              <div className="h-20 w-20 rounded-full bg-accent flex items-center justify-center">
                <Info className="h-10 w-10 text-muted-foreground" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold">No data found</h3>
                <p className="text-muted-foreground">Enter a domain above to begin your competitive analysis.</p>
              </div>
            </div>
          )}
        </div>
      </div>
      <Toaster richColors position="top-center" />
    </DashboardLayout>
  );
}