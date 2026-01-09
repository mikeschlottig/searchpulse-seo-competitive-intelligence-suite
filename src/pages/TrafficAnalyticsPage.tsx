import React, { useState, useEffect, useCallback } from "react";
import { Users, Clock, FileText, Share2, MapPin } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { DashboardHeader } from "@/components/seo/DashboardHeader";
import { StatCard } from "@/components/seo/StatCard";
import { SourceDonut, DeviceDistribution } from "@/components/seo/DistributionCharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { AIInsights } from "@/components/seo/AIInsights";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { api } from "@/lib/api-client";
import { useSearchStore } from "@/hooks/use-search-store";
import type { TrafficAnalyticsData } from "@shared/types";
import { toast } from "sonner";
export function TrafficAnalyticsPage() {
  const currentDomain = useSearchStore((s) => s.currentDomain);
  const setDomain = useSearchStore((s) => s.setDomain);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<TrafficAnalyticsData | null>(null);
  const fetchTrafficData = useCallback(async (domain: string) => {
    if (!domain) return;
    setLoading(true);
    try {
      const result = await api<TrafficAnalyticsData>(`/api/analyze/traffic?url=${encodeURIComponent(domain)}`);
      setData(result);
      if (domain !== currentDomain) {
        setDomain(domain);
      }
    } catch (err) {
      toast.error("Failed to fetch traffic analytics.");
    } finally {
      setLoading(false);
    }
  }, [currentDomain, setDomain]);
  useEffect(() => {
    fetchTrafficData(currentDomain);
  }, [currentDomain, fetchTrafficData]);
  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
        <div className="space-y-8">
          <DashboardHeader
            title="Traffic Analytics"
            description="Deep-dive into audience patterns, engagement, and sources"
            onSearch={fetchTrafficData}
            loading={loading}
            initialQuery={currentDomain}
          />
          {!data && loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((i) => <Skeleton key={i} className="h-32 rounded-xl" />)}
            </div>
          ) : data ? (
            <div className="animate-fade-in space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Bounce Rate" value={`${data.bounceRate}%`} subtext="Avg. per month" trend={-2.1} icon={<Share2 className="h-4 w-4" />} />
                <StatCard title="Avg. Duration" value={data.avgSessionDuration} subtext="Visit length" trend={5.4} icon={<Clock className="h-4 w-4" />} />
                <StatCard title="Pages / Session" value={data.pagesPerSession} subtext="Engagement" trend={1.2} icon={<FileText className="h-4 w-4" />} />
                <StatCard title="Total Sessions" value={data.totalSessions.toLocaleString()} subtext="Monthly reach" trend={10.8} icon={<Users className="h-4 w-4" />} />
              </div>
              <AIInsights domain={data.domain} type="recommendations" />
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Card className="border-border/50">
                  <CardHeader>
                    <CardTitle>Traffic Sources</CardTitle>
                    <CardDescription>Breakdown by acquisition channel</CardDescription>
                  </CardHeader>
                  <CardContent className="h-[300px]">
                    <SourceDonut data={data.sources} />
                  </CardContent>
                </Card>
                <Card className="border-border/50">
                  <CardHeader>
                    <CardTitle>Device Distribution</CardTitle>
                    <CardDescription>Desktop vs Mobile vs Tablet</CardDescription>
                  </CardHeader>
                  <CardContent className="h-[300px]">
                    <DeviceDistribution data={data.devices} />
                  </CardContent>
                </Card>
              </div>
              <Card className="border-border/50">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-primary" />
                    <div>
                      <CardTitle>Geographic Distribution</CardTitle>
                      <CardDescription>Top traffic regions for {data.domain}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Country</TableHead>
                        <TableHead className="text-right">Sessions</TableHead>
                        <TableHead className="text-right">Share %</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {data.geoDistribution.map((geo) => (
                        <TableRow key={geo.code}>
                          <TableCell className="font-medium">{geo.country}</TableCell>
                          <TableCell className="text-right font-mono text-xs">{geo.sessions.toLocaleString()}</TableCell>
                          <TableCell className="text-right">
                            <div className="flex items-center justify-end gap-3">
                              <span className="font-mono text-xs">{geo.percentage}%</span>
                              <div className="h-2 w-24 rounded-full bg-accent">
                                <div className="h-full rounded-full bg-primary" style={{ width: `${geo.percentage}%` }} />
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