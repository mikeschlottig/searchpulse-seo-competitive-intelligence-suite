import React, { useState, useEffect, useCallback } from "react";
import { Info, Globe2, BarChart2, MousePointerClick } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { DashboardHeader } from "@/components/seo/DashboardHeader";
import { StatCard } from "@/components/seo/StatCard";
import { KeywordMagicTable } from "@/components/seo/KeywordMagicTable";
import { AIInsights } from "@/components/seo/AIInsights";
import { api } from "@/lib/api-client";
import { useSearchStore } from "@/hooks/use-search-store";
import type { KeywordDetail } from "@shared/types";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
export function KeywordResearchPage() {
  const currentKeyword = useSearchStore((s) => s.currentKeyword);
  const setKeyword = useSearchStore((s) => s.setKeyword);
  const [loading, setLoading] = useState(false);
  const [keywords, setKeywords] = useState<KeywordDetail[]>([]);
  const fetchKeywords = useCallback(async (searchQuery: string) => {
    if (!searchQuery) return;
    setLoading(true);
    try {
      const data = await api<KeywordDetail[]>(`/api/analyze/keywords/magic?query=${encodeURIComponent(searchQuery)}`);
      setKeywords(data);
      if (searchQuery !== currentKeyword) {
        setKeyword(searchQuery);
      }
    } catch (err) {
      toast.error("Failed to fetch keyword data.");
    } finally {
      setLoading(false);
    }
  }, [currentKeyword, setKeyword]);
  useEffect(() => {
    fetchKeywords(currentKeyword);
  }, [currentKeyword, fetchKeywords]);
  const totalVolume = keywords.reduce((acc, k) => acc + k.volume, 0);
  const avgKD = keywords.length > 0 ? Math.round(keywords.reduce((acc, k) => acc + k.kd, 0) / keywords.length) : 0;
  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
        <div className="space-y-8">
          <DashboardHeader
            title="Keyword Magic Tool"
            description="Find high-potential keywords and analyze search intent"
            onSearch={fetchKeywords}
            loading={loading}
            initialQuery={currentKeyword}
            placeholder="Enter keyword (e.g. marketing)"
            searchType="keyword"
          />
          <AIInsights domain={currentKeyword} type="keywords" />
          {loading && keywords.length === 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((i) => <Skeleton key={i} className="h-32 rounded-xl" />)}
            </div>
          ) : (
            <div className="animate-fade-in space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                  title="Total Search Volume"
                  value={totalVolume.toLocaleString()}
                  subtext={`Keywords for "${currentKeyword}"`}
                  icon={<BarChart2 className="h-4 w-4" />}
                />
                <StatCard
                  title="Average Difficulty"
                  value={`${avgKD}%`}
                  subtext={avgKD > 50 ? "Hard to rank" : "Moderate difficulty"}
                  trend={2.5}
                  icon={<Info className="h-4 w-4" />}
                />
                <StatCard
                  title="Global Reach"
                  value="142"
                  subtext="Targeted countries"
                  icon={<Globe2 className="h-4 w-4" />}
                />
                <StatCard
                  title="Avg. Click Potential"
                  value="74%"
                  subtext="Based on intent"
                  trend={-1.2}
                  icon={<MousePointerClick className="h-4 w-4" />}
                />
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold">Keyword Ideas</h3>
                  <div className="text-sm text-muted-foreground">
                    Showing {keywords.length} keyword results
                  </div>
                </div>
                <KeywordMagicTable keywords={keywords} />
              </div>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}