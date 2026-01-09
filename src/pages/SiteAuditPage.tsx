import React, { useState, useEffect, useCallback } from "react";
import { AlertCircle, Info, CheckCircle2, ChevronRight } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { DashboardHeader } from "@/components/seo/DashboardHeader";
import { HealthGauge, IssueSeverityChart } from "@/components/seo/AuditCharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { api } from "@/lib/api-client";
import { useSearchStore } from "@/hooks/use-search-store";
import type { SiteAuditData, Severity } from "@shared/types";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
const severityStyles: Record<Severity, { bg: string; text: string; icon: any }> = {
  Error: { bg: "bg-red-100 dark:bg-red-900/30", text: "text-red-700 dark:text-red-400", icon: AlertCircle },
  Warning: { bg: "bg-amber-100 dark:bg-amber-900/30", text: "text-amber-700 dark:text-amber-400", icon: Info },
  Notice: { bg: "bg-blue-100 dark:bg-blue-900/30", text: "text-blue-700 dark:text-blue-400", icon: Info },
};
export function SiteAuditPage() {
  const currentDomain = useSearchStore((s) => s.currentDomain);
  const setDomain = useSearchStore((s) => s.setDomain);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<SiteAuditData | null>(null);
  const performAudit = useCallback(async (domain: string) => {
    if (!domain) return;
    setLoading(true);
    try {
      const result = await api<SiteAuditData>(`/api/analyze/site-audit?url=${encodeURIComponent(domain)}`);
      setData(result);
      if (domain !== currentDomain) {
        setDomain(domain);
      }
    } catch (err) {
      toast.error("Audit failed. Please check the URL.");
    } finally {
      setLoading(false);
    }
  }, [currentDomain, setDomain]);
  useEffect(() => {
    performAudit(currentDomain);
  }, [currentDomain, performAudit]);
  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="space-y-10">
          <DashboardHeader
            title="Site Audit"
            description="Complete technical health check and SEO optimization analysis"
            onSearch={performAudit}
            loading={loading}
            initialQuery={currentDomain}
          />
          {loading && !data ? (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <Skeleton className="h-[400px] lg:col-span-1 rounded-2xl" />
              <Skeleton className="h-[400px] lg:col-span-2 rounded-2xl" />
            </div>
          ) : data ? (
            <div className="animate-fade-in space-y-10">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <Card className="border-border/50 shadow-soft">
                  <CardHeader>
                    <CardTitle>Total Health Score</CardTitle>
                    <CardDescription>Based on technical crawl of {data.crawledPages} pages</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <HealthGauge score={data.healthScore} />
                    <div className="mt-4 flex justify-around text-center border-t pt-6 border-border/50">
                      <div>
                        <p className="text-xl font-bold text-red-500">{data.totalErrors}</p>
                        <p className="text-2xs uppercase font-bold text-muted-foreground">Errors</p>
                      </div>
                      <div>
                        <p className="text-xl font-bold text-amber-500">{data.totalWarnings}</p>
                        <p className="text-2xs uppercase font-bold text-muted-foreground">Warnings</p>
                      </div>
                      <div>
                        <p className="text-xl font-bold text-blue-500">{data.totalNotices}</p>
                        <p className="text-2xs uppercase font-bold text-muted-foreground">Notices</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="lg:col-span-2 border-border/50 shadow-soft">
                  <CardHeader>
                    <CardTitle>Issue Distribution</CardTitle>
                    <CardDescription>Visual breakdown of technical problems by severity</CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-col md:flex-row items-center gap-12">
                    <IssueSeverityChart
                      errors={data.totalErrors}
                      warnings={data.totalWarnings}
                      notices={data.totalNotices}
                    />
                    <div className="space-y-4 w-full max-w-sm">
                      <div className="p-4 rounded-xl bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/20">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-bold text-red-700 dark:text-red-400">Critical Errors</span>
                          <span className="text-lg font-bold">{data.totalErrors}</span>
                        </div>
                        <p className="text-xs text-red-600 dark:text-red-500/80 mt-1">Impacts indexing and rankings severely.</p>
                      </div>
                      <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-100 dark:border-emerald-900/20">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                          <span className="text-sm font-bold text-emerald-700 dark:text-emerald-400">Passed Checks</span>
                          <span className="ml-auto text-lg font-bold">142</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
              <div className="space-y-4">
                <h3 className="text-2xl font-bold tracking-tight">Technical Issues</h3>
                <div className="rounded-2xl border border-border/50 bg-card overflow-hidden shadow-soft">
                  <Table>
                    <TableHeader className="bg-muted/30">
                      <TableRow>
                        <TableHead className="w-[300px]">Issue Title</TableHead>
                        <TableHead>Severity</TableHead>
                        <TableHead className="text-right">Count</TableHead>
                        <TableHead>Impact</TableHead>
                        <TableHead className="text-right">Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {data.issues.map((issue) => {
                        const style = severityStyles[issue.severity];
                        return (
                          <TableRow key={issue.id} className="group hover:bg-accent/30 transition-colors">
                            <TableCell className="font-semibold">{issue.title}</TableCell>
                            <TableCell>
                              <Badge variant="secondary" className={cn("gap-1.5 px-3 py-1", style.bg, style.text)}>
                                <style.icon className="h-3.5 w-3.5" />
                                {issue.severity}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-right font-mono text-sm">{issue.count}</TableCell>
                            <TableCell>
                              <span className={cn(
                                "text-xs font-bold px-2 py-0.5 rounded",
                                issue.impact === 'High' ? "text-red-500 bg-red-500/10" : "text-muted-foreground bg-muted"
                              )}>
                                {issue.impact}
                              </span>
                            </TableCell>
                            <TableCell className="text-right">
                              <button className="text-xs font-bold text-primary hover:underline flex items-center gap-1 ml-auto">
                                How to fix <ChevronRight className="h-3 w-3" />
                              </button>
                            </TableCell>
                          </TableRow>
                        );
                      })}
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