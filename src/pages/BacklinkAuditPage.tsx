import React, { useState, useEffect, useCallback } from "react";
import { Link2, Globe, ShieldAlert, Info } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { DashboardHeader } from "@/components/seo/DashboardHeader";
import { StatCard } from "@/components/seo/StatCard";
import { AIInsights } from "@/components/seo/AIInsights";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { api } from "@/lib/api-client";
import { useSearchStore } from "@/hooks/use-search-store";
import type { BacklinkProfile } from "@shared/types";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
export function BacklinkAuditPage() {
  const currentDomain = useSearchStore((s) => s.currentDomain);
  const setDomain = useSearchStore((s) => s.setDomain);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<BacklinkProfile | null>(null);
  const fetchBacklinks = useCallback(async (domain: string) => {
    if (!domain) return;
    setLoading(true);
    try {
      const result = await api<BacklinkProfile>(`/api/analyze/backlinks?url=${encodeURIComponent(domain)}`);
      setData(result);
      if (domain !== currentDomain) {
        setDomain(domain);
      }
    } catch (err) {
      toast.error("Failed to fetch backlink profile.");
    } finally {
      setLoading(false);
    }
  }, [currentDomain, setDomain]);
  useEffect(() => {
    fetchBacklinks(currentDomain);
  }, [currentDomain, fetchBacklinks]);
  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="space-y-10">
          <DashboardHeader
            title="Backlink Audit"
            description="Analyze referring domain authority and link profile growth"
            onSearch={fetchBacklinks}
            loading={loading}
            initialQuery={currentDomain}
          />
          <AIInsights domain={currentDomain} type="backlinks" />
          {loading && !data ? (
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[1, 2, 3, 4].map((i) => <Skeleton key={i} className="h-32 rounded-xl" />)}
              </div>
              <Skeleton className="h-[400px] w-full rounded-2xl" />
            </div>
          ) : data ? (
            <div className="animate-fade-in space-y-10">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Authority Score" value={data.authorityScore} subtext="High trust" trend={1.4} icon={<ShieldAlert className="h-4 w-4" />} />
                <StatCard title="Total Backlinks" value={(data.totalBacklinks / 1000000).toFixed(1) + 'M'} subtext="Cumulative" trend={5.2} icon={<Link2 className="h-4 w-4" />} />
                <StatCard title="Referring Domains" value={data.referringDomains.toLocaleString()} subtext="Unique sites" trend={8.1} icon={<Globe className="h-4 w-4" />} />
                <StatCard title="Toxic Links" value={data.toxicLinks} subtext="Requires attention" trend={-2} icon={<Info className="h-4 w-4" />} />
              </div>
              <Card className="border-border/50 shadow-soft overflow-hidden">
                <CardHeader>
                  <CardTitle>Backlink Growth</CardTitle>
                  <CardDescription>Historical trend of discovered backlinks over the last 12 months</CardDescription>
                </CardHeader>
                <CardContent className="h-[350px] p-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data.backlinksTrend} margin={{ top: 20, right: 30, left: 30, bottom: 20 }}>
                      <defs>
                        <linearGradient id="colorLinks" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#FF642D" stopOpacity={0.1} />
                          <stop offset="95%" stopColor="#FF642D" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                      <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} tickFormatter={(v) => `${(v / 1000000).toFixed(1)}M`} />
                      <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }} />
                      <Area type="monotone" dataKey="count" stroke="#FF642D" strokeWidth={3} fillOpacity={1} fill="url(#colorLinks)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
              <div className="space-y-4">
                <h3 className="text-2xl font-bold tracking-tight">Top Referring Domains</h3>
                <div className="rounded-2xl border border-border/50 bg-card overflow-hidden shadow-soft">
                  <Table>
                    <TableHeader className="bg-muted/30">
                      <TableRow>
                        <TableHead>Domain</TableHead>
                        <TableHead>Authority Score</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead className="text-right">Total Backlinks</TableHead>
                        <TableHead className="text-right">First Seen</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {data.topReferringDomains.map((ref, idx) => (
                        <TableRow key={idx} className="hover:bg-accent/30 transition-colors">
                          <TableCell className="font-bold text-primary">{ref.domain}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-xs font-bold">{ref.authority}</span>
                              <div className="h-1.5 w-16 rounded-full bg-accent">
                                <div className="h-full rounded-full bg-[#FF642D]" style={{ width: `${ref.authority}%` }} />
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <span className="text-xs px-2 py-0.5 rounded-full bg-muted font-medium text-muted-foreground">{ref.category}</span>
                          </TableCell>
                          <TableCell className="text-right font-mono text-sm">{ref.backlinksCount.toLocaleString()}</TableCell>
                          <TableCell className="text-right text-xs text-muted-foreground">{ref.firstSeen}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </DashboardLayout>
  );
}