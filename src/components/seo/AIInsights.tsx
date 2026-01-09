import React, { useState, useEffect } from "react";
import { Sparkles, BrainCircuit, RefreshCw } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { motion, AnimatePresence } from "framer-motion";
import { api } from "@/lib/api-client";
import type { AIInsight, AIInsightType } from "@shared/types";
import { cn } from "@/lib/utils";
interface AIInsightsProps {
  domain: string;
  type: AIInsightType;
  className?: string;
}
const getTitle = (type: AIInsightType, insightTitle?: string) => {
  if (insightTitle) return insightTitle;
  switch (type) {
    case 'summary': return "AI Analysis";
    case 'recommendations': return "AI Recommendations";
    case 'keywords': return "Keyword Strategy";
    case 'backlinks': return "Link Building Insights";
    case 'technical': return "Technical SEO Analysis";
    default: return "AI Intelligence";
  }
};
export function AIInsights({ domain, type, className }: AIInsightsProps) {
  const [loading, setLoading] = useState(false);
  const [insight, setInsight] = useState<AIInsight | null>(null);
  useEffect(() => {
    const fetchInsight = async () => {
      if (!domain) return;
      setLoading(true);
      try {
        const data = await api<AIInsight>(`/api/ai/insights?url=${encodeURIComponent(domain)}&type=${type}`);
        setInsight(data);
      } catch (err) {
        console.error("AI Insight failed", err);
      } finally {
        setLoading(false);
      }
    };
    fetchInsight();
  }, [domain, type]);
  return (
    <Card className={cn("relative overflow-hidden border-primary/20 bg-gradient-to-br from-card to-accent/20", className)}>
      <div className="absolute top-0 right-0 p-4 opacity-10">
        <BrainCircuit className="h-24 w-24 text-primary" />
      </div>
      <CardHeader className="relative z-10">
        <CardTitle className="flex items-center gap-2 text-lg font-bold">
          <Sparkles className="h-5 w-5 text-orange-500 animate-pulse" />
          {getTitle(type, insight?.title)}
        </CardTitle>
      </CardHeader>
      <CardContent className="relative z-10">
        <AnimatePresence mode="wait">
          {loading ? (
            <div className="space-y-4">
              <Skeleton className="h-4 w-[90%] bg-primary/10" />
              <Skeleton className="h-4 w-[80%] bg-primary/10" />
              <Skeleton className="h-4 w-[85%] bg-primary/10" />
            </div>
          ) : insight ? (
            <motion.ul
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4"
            >
              {insight.points.map((point, idx) => (
                <motion.li
                  key={idx}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex gap-3 text-sm leading-relaxed"
                >
                  <div className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-500" />
                  <span className="text-foreground/90">
                    {point.split(' ').map((word, i) => {
                      const isKeyword = word.match(/(optimized|authority|traffic|organic|backlinks|keyword|ROI|growth|score)/gi);
                      return (
                        <span key={i} className={isKeyword ? "font-bold text-orange-600 dark:text-orange-400" : ""}>
                          {word}{' '}
                        </span>
                      );
                    })}
                  </span>
                </motion.li>
              ))}
            </motion.ul>
          ) : (
            <div className="flex flex-col items-center justify-center py-4 text-center text-muted-foreground">
              <RefreshCw className="mb-2 h-8 w-8 opacity-20" />
              <p className="text-xs">Insight generation failed. Please refresh.</p>
            </div>
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  );
}