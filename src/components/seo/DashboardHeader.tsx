import React, { useState, useEffect } from "react";
import { Search, History, X, Trash2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Command, CommandGroup, CommandItem, CommandList, CommandEmpty, CommandSeparator } from "@/components/ui/command";
import { useSearchStore } from "@/hooks/use-search-store";
interface DashboardHeaderProps {
  title: string;
  description: string;
  onSearch: (query: string) => void;
  loading?: boolean;
  initialQuery?: string;
  placeholder?: string;
  showSearch?: boolean;
  searchType?: 'domain' | 'keyword';
  actions?: React.ReactNode;
}
export function DashboardHeader({
  title,
  description,
  onSearch,
  loading,
  initialQuery = "",
  placeholder = "Enter domain (e.g. apple.com)",
  showSearch = true,
  searchType = 'domain',
  actions
}: DashboardHeaderProps) {
  const [query, setQuery] = useState(initialQuery);
  const recentDomains = useSearchStore(s => s.recentDomains);
  const recentKeywords = useSearchStore(s => s.recentKeywords);
  const addToDomainHistory = useSearchStore(s => s.addToDomainHistory);
  const addToKeywordHistory = useSearchStore(s => s.addToKeywordHistory);
  const clearHistory = useSearchStore(s => s.clearHistory);
  const historyItems = searchType === 'domain' ? recentDomains : recentKeywords;
  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);
  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      onSearch(trimmed);
      if (searchType === 'domain') {
        addToDomainHistory(trimmed);
      } else {
        addToKeywordHistory(trimmed);
      }
    }
  };
  const handleSelectHistory = (item: string) => {
    setQuery(item);
    onSearch(item);
  };
  return (
    <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 bg-card p-6 rounded-2xl border border-border/50 shadow-sm">
      <div className="space-y-1">
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight">{title}</h1>
        <p className="text-sm text-muted-foreground">
          {description}
        </p>
      </div>
      {showSearch && (
        <form onSubmit={handleSubmit} className="flex w-full lg:w-auto items-center gap-2">
          <div className="relative w-full lg:w-80 flex items-center">
            <Search className="absolute left-3 h-4 w-4 text-muted-foreground pointer-events-none" />
            <Input
              placeholder={placeholder}
              className="pl-10 pr-10"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-3 hover:text-foreground text-muted-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" size="icon" className="shrink-0">
                <History className="h-4 w-4" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[280px] p-0" align="end">
              <Command>
                <CommandList>
                  <CommandEmpty>No recent searches.</CommandEmpty>
                  {historyItems.length > 0 && (
                    <CommandGroup heading="Recent Searches">
                      {historyItems.map((item) => (
                        <CommandItem
                          key={item}
                          onSelect={() => handleSelectHistory(item)}
                          className="cursor-pointer"
                        >
                          <History className="mr-2 h-3.5 w-3.5 opacity-50" />
                          <span>{item}</span>
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  )}
                  <CommandSeparator />
                  <CommandGroup>
                    <CommandItem
                      onSelect={clearHistory}
                      className="text-destructive cursor-pointer"
                    >
                      <Trash2 className="mr-2 h-3.5 w-3.5" />
                      <span>Clear History</span>
                    </CommandItem>
                  </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
          <Button type="submit" disabled={loading} className="btn-gradient px-6">
            {loading ? "Analyzing..." : "Analyze"}
          </Button>
          {actions && (
            <div className="ml-2 border-l pl-4 hidden md:flex items-center gap-2">{actions}</div>
          )}
        </form>
      )}
    </div>
  );
}