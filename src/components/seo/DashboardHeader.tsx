import React, { useState, useEffect } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
interface DashboardHeaderProps {
  title: string;
  description: string;
  onSearch: (query: string) => void;
  loading?: boolean;
  initialQuery?: string;
  placeholder?: string;
  showSearch?: boolean;
}
export function DashboardHeader({ 
  title, 
  description, 
  onSearch, 
  loading, 
  initialQuery = "", 
  placeholder = "Enter domain (e.g. apple.com)",
  showSearch = true
}: DashboardHeaderProps) {
  const [query, setQuery] = useState(initialQuery);
  // Keep internal state in sync if initialQuery changes externally
  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };
  return (
    <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-card p-6 rounded-2xl border border-border/50 shadow-sm">
      <div className="space-y-1">
        <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
        <p className="text-muted-foreground">
          {description}
        </p>
      </div>
      {showSearch && (
        <form onSubmit={handleSubmit} className="flex w-full md:w-auto items-center gap-2">
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder={placeholder}
              className="pl-10"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <Button type="submit" disabled={loading} className="btn-gradient">
            {loading ? "Analyzing..." : "Analyze"}
          </Button>
        </form>
      )}
    </div>
  );
}