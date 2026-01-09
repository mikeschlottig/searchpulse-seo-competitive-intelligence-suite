import React, { useState, useEffect, useCallback } from "react";
import { MapPin, Star, MessageSquare, Target, CheckCircle2, TrendingUp } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { DashboardHeader } from "@/components/seo/DashboardHeader";
import { StatCard } from "@/components/seo/StatCard";
import { AIInsights } from "@/components/seo/AIInsights";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { api } from "@/lib/api-client";
import { useSearchStore } from "@/hooks/use-search-store";
import type { LocalSEOData } from "@shared/types";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
export function LocalSEOPage() {
  const currentDomain = useSearchStore(s => s.currentDomain);
  const setDomain = useSearchStore(s => s.setDomain);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<LocalSEOData | null>(null);
  const fetchLocalSEO = useCallback(async (domain: string) => {
    if (!domain) return;
    setLoading(true);
    try {
      const res = await api<LocalSEOData>(`/api/analyze/local?url=${encodeURIComponent(domain)}`);
      setData(res);
    } catch (err) {
      toast.error("Local SEO data retrieval failed.");
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => {
    fetchLocalSEO(currentDomain);
  }, [currentDomain, fetchLocalSEO]);
  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
        <div className="space-y-8">
          <DashboardHeader
            title="Local SEO Intelligence"
            description="Monitor Google Business Profile performance and local pack rankings"
            onSearch={setDomain}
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
                <StatCard title="Local Pack Rank" value={`#${data.localPackRank}`} subtext="Average Position" trend={-1} icon={<MapPin className="h-4 w-4" />} />
                <StatCard title="Average Rating" value={data.averageRating} subtext="Customer Feedback" trend={0.2} icon={<Star className="h-4 w-4" />} />
                <StatCard title="Review Volume" value={data.reviewCount} subtext="Total Reviews" trend={15} icon={<MessageSquare className="h-4 w-4" />} />
                <StatCard title="Sentiment Score" value={`${data.sentimentScore}%`} subtext="Positive Feedback" icon={<TrendingUp className="h-4 w-4" />} />
              </div>
              <AIInsights domain={currentDomain} type="local" />
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <Card className="border-border/50 shadow-soft">
                  <CardHeader>
                    <CardTitle>Profile Health</CardTitle>
                    <CardDescription>GBP optimization completeness</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex flex-col items-center justify-center py-4">
                      <div className="relative h-32 w-32 mb-4">
                        <div className="absolute inset-0 flex items-center justify-center font-bold text-2xl">
                          {data.profileCompleteness}%
                        </div>
                        <Progress value={data.profileCompleteness} className="h-3 w-full" />
                      </div>
                      <p className="text-sm font-medium text-center">Your profile is nearly complete! Update your business hours to reach 100%.</p>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-xs font-medium">
                        <CheckCircle2 className="h-3 w-3 text-emerald-500" /> Verified Business
                      </div>
                      <div className="flex items-center gap-2 text-xs font-medium">
                        <CheckCircle2 className="h-3 w-3 text-emerald-500" /> NAP Consistency: High
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="lg:col-span-2 border-border/50 shadow-soft">
                  <CardHeader>
                    <CardTitle>Local Visibility Trend</CardTitle>
                    <CardDescription>Overall visibility score in the target geographic region</CardDescription>
                  </CardHeader>
                  <CardContent className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={data.visibilityTrend}>
                        <defs>
                          <linearGradient id="colorLocal" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#FF642D" stopOpacity={0.1} />
                            <stop offset="95%" stopColor="#FF642D" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                        <XAxis dataKey="date" hide />
                        <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10}} />
                        <Tooltip />
                        <Area type="monotone" dataKey="score" stroke="#FF642D" strokeWidth={3} fillOpacity={1} fill="url(#colorLocal)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle>Local Search Keywords</CardTitle>
                  <CardDescription>Performance of high-intent local search queries</CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Keyword</TableHead>
                        <TableHead className="text-right">Local Rank</TableHead>
                        <TableHead className="text-right">Proximity Vol.</TableHead>
                        <TableHead className="text-right">Difficulty</TableHead>
                        <TableHead className="text-right">Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {data.localKeywords.map((kw, i) => (
                        <TableRow key={i}>
                          <TableCell className="font-bold">{kw.term}</TableCell>
                          <TableCell className="text-right font-mono text-sm">#{kw.localPackRank}</TableCell>
                          <TableCell className="text-right font-mono text-sm">{kw.proximityVolume.toLocaleString()}</TableCell>
                          <TableCell className="text-right font-mono text-sm">{kw.kd}%</TableCell>
                          <TableCell className="text-right">
                            <Badge className={cn(
                              "text-[10px] font-bold uppercase",
                              kw.localPackRank <= 3 ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
                            )}>
                              {kw.localPackRank <= 3 ? "3-PACK" : "OUTSIDE"}
                            </Badge>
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