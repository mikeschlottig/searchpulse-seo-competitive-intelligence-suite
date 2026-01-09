import React, { useState, useEffect } from "react";
import { FileText, Download, ExternalLink, Calendar, Search, Filter, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { api } from "@/lib/api-client";
import { useSearchStore } from "@/hooks/use-search-store";
import type { ReportHistoryItem } from "@shared/types";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
export function ReportsHistoryPage() {
  const [reports, setReports] = useState<ReportHistoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const setDomain = useSearchStore(s => s.setDomain);
  const setKeyword = useSearchStore(s => s.setKeyword);
  useEffect(() => {
    api<ReportHistoryItem[]>('/api/reports/history')
      .then(setReports)
      .catch(() => toast.error("Failed to load history"))
      .finally(() => setLoading(false));
  }, []);
  const handleViewReport = (report: ReportHistoryItem) => {
    const { type, domain } = report;
    switch (type) {
      case 'Domain Overview':
        setDomain(domain);
        navigate('/');
        break;
      case 'Traffic Analytics':
        setDomain(domain);
        navigate('/traffic-analytics');
        break;
      case 'Keyword Magic':
        setKeyword(domain); 
        navigate('/keyword-research');
        break;
      case 'Local SEO':
        setDomain(domain);
        navigate('/local-seo');
        break;
      case 'Site Audit':
        setDomain(domain);
        navigate('/site-audit');
        break;
      case 'Backlink Audit':
        setDomain(domain);
        navigate('/backlink-audit');
        break;
      default:
        setDomain(domain);
        navigate('/');
    }
    toast.success(`Opening ${type} for ${domain}`);
  };
  const handleDelete = (id: string) => {
    setReports(prev => prev.filter(r => r.id !== id));
    toast.info("Report removed from history");
  };
  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <h1 className="text-3xl font-bold tracking-tight">Reports History</h1>
              <p className="text-muted-foreground">Manage and view your previously generated SEO analysis reports</p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="gap-2">
                <Download className="h-4 w-4" /> Export CSV
              </Button>
            </div>
          </div>
          <Card className="border-border/50 shadow-soft">
            <CardHeader className="border-b border-border/50">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="relative w-full md:w-80">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search reports..." className="pl-10 h-9" />
                </div>
                <div className="flex items-center gap-2 w-full md:w-auto">
                   <Button variant="ghost" size="sm" className="gap-2 text-xs font-bold">
                     <Filter className="h-3.5 w-3.5" /> All Types
                   </Button>
                   <Button variant="ghost" size="sm" className="gap-2 text-xs font-bold">
                     <Calendar className="h-3.5 w-3.5" /> This Month
                   </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/30">
                    <TableHead>Domain Analyzed</TableHead>
                    <TableHead>Report Type</TableHead>
                    <TableHead>Generation Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {loading ? (
                    Array.from({ length: 5 }).map((_, i) => (
                      <TableRow key={i}>
                        {Array.from({ length: 5 }).map((_, j) => (
                          <TableCell key={j}><div className="h-4 w-24 bg-accent animate-pulse rounded" /></TableCell>
                        ))}
                      </TableRow>
                    ))
                  ) : reports.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center py-20 text-muted-foreground">
                        No reports found in your history.
                      </TableCell>
                    </TableRow>
                  ) : reports.map((report) => (
                    <TableRow key={report.id} className="hover:bg-accent/20 transition-colors group">
                      <TableCell className="font-bold">{report.domain}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <FileText className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm font-medium">{report.type}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">{report.date}</TableCell>
                      <TableCell>
                        <Badge variant="secondary" className={cn(
                          "px-2 py-0.5",
                          report.status === 'Completed' ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400" :
                          report.status === 'Failed' ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400" :
                          "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400"
                        )}>
                          {report.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0"
                            disabled={report.status !== 'Completed'}
                            onClick={() => handleViewReport(report)}
                          >
                            <ExternalLink className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                            onClick={() => handleDelete(report.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}