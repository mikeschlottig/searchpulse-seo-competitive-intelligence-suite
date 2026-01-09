import React from "react";
import { Zap } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
interface PlaceholderPageProps {
  title: string;
}
export function PlaceholderPage({ title }: PlaceholderPageProps) {
  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col items-center justify-center text-center space-y-6">
          <div className="h-20 w-20 rounded-2xl bg-gradient-primary flex items-center justify-center floating">
            <Zap className="h-10 w-10 text-white" />
          </div>
          <div className="space-y-2">
            <h1 className="text-4xl font-display font-bold">{title}</h1>
            <p className="text-xl text-muted-foreground">
              This module is currently under construction.
            </p>
          </div>
          <div className="max-w-md bg-accent/30 p-6 rounded-xl border border-border/50">
            <p className="text-sm text-muted-foreground leading-relaxed">
              We're integrating advanced SEO data processing engines to bring you real-time {title.toLowerCase()} analytics. Check back soon for the full feature release!
            </p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}