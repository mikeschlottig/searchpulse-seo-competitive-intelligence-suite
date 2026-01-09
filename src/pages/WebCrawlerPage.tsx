import React, { useState } from "react";
import { Terminal, Play, Save, Database, Cpu, Globe, AlertTriangle, Copy, Share2 } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Editor } from "@monaco-editor/react";
import { api } from "@/lib/api-client";
import { useSearchStore } from "@/hooks/use-search-store";
import { useTheme } from "@/hooks/use-theme";
import { toast } from "sonner";
export function WebCrawlerPage() {
  const currentDomain = useSearchStore(s => s.currentDomain);
  const { isDark } = useTheme();
  const [code, setCode] = useState(`// Custom Crawler for ${currentDomain}\nasync function crawl(url) {\n  const response = await fetch(url);\n  const html = await response.text();\n  \n  return {\n    url,\n    title: html.match(/<title>(.*?)<\\/title>/)?.[1] || "No Title",\n    timestamp: Date.now()\n  };\n}`);
  const [logs, setLogs] = useState<string[]>(["[System] Ready for execution..."]);
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const addLog = (msg: string) => setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`]);
  const handleRun = async () => {
    setLoading(true);
    addLog(`Initializing crawler for ${currentDomain}...`);
    try {
      addLog("Parsing script source...");
      const saved = await api<any>('/api/crawler/save', {
        method: 'POST',
        body: JSON.stringify({ domain: currentDomain, code })
      });
      addLog(`Config saved (ID: ${saved.id})`);
      addLog("Executing sandbox environment...");
      const output = await api<any>('/api/crawler/exec', {
        method: 'POST',
        body: JSON.stringify({ id: saved.id })
      });
      addLog("Extraction successful!");
      setResult(output);
      toast.success("Crawl execution completed.");
    } catch (err: any) {
      addLog(`Error: ${err.message}`);
      toast.error(err.message || "Execution failed");
    } finally {
      setLoading(false);
    }
  };
  const copyToClipboard = () => {
    navigator.clipboard.writeText(code);
    toast.success("Code copied to clipboard");
  };
  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
        <div className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <h1 className="text-3xl font-bold tracking-tight">Programmable Crawler</h1>
              <p className="text-muted-foreground">Build and deploy custom SEO extraction logic via Cloudflare Workers</p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="gap-2" onClick={copyToClipboard}>
                <Copy className="h-4 w-4" /> Copy
              </Button>
              <Button variant="outline" size="sm" className="gap-2">
                <Share2 className="h-4 w-4" /> Share
              </Button>
              <Button size="sm" className="gap-2 btn-gradient" onClick={handleRun} disabled={loading}>
                <Play className="h-4 w-4" /> {loading ? "Running..." : "Run Script"}
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-[700px]">
            <Card className="flex flex-col overflow-hidden border-border/50">
              <CardHeader className="bg-muted/50 border-b p-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-mono flex items-center gap-2">
                    <Cpu className="h-4 w-4" /> extraction_logic.js
                  </CardTitle>
                  <Badge variant="outline" className="text-[10px] uppercase">JavaScript (V8)</Badge>
                </div>
              </CardHeader>
              <CardContent className="p-0 flex-1 bg-[#1e1e1e]">
                <Editor
                  height="100%"
                  defaultLanguage="javascript"
                  theme={isDark ? "vs-dark" : "light"}
                  value={code}
                  onChange={(val) => setCode(val || "")}
                  options={{
                    minimap: { enabled: false },
                    fontSize: 14,
                    fontFamily: "'JetBrains Mono', monospace",
                    scrollBeyondLastLine: false,
                    automaticLayout: true,
                    padding: { top: 20 }
                  }}
                />
              </CardContent>
            </Card>
            <div className="flex flex-col gap-6">
              <Card className="flex-1 flex flex-col border-border/50">
                <CardHeader className="py-4">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Terminal className="h-4 w-4" /> Console Output
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-1 p-0 bg-black text-emerald-400 font-mono text-xs overflow-hidden">
                  <ScrollArea className="h-[300px] p-4">
                    {logs.map((log, i) => (
                      <div key={i} className="mb-1 leading-relaxed">{log}</div>
                    ))}
                  </ScrollArea>
                </CardContent>
              </Card>
              <Card className="flex-1 border-border/50">
                <CardHeader className="py-4">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Globe className="h-4 w-4" /> Result Preview
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {result ? (
                    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
                      <div className="p-4 rounded-lg bg-accent/50 border space-y-2">
                        <div className="flex justify-between">
                          <span className="text-2xs font-bold uppercase text-muted-foreground">Title</span>
                          <span className="text-xs font-mono font-bold text-emerald-500">{result.status} OK</span>
                        </div>
                        <p className="text-sm font-bold">{result.title}</p>
                      </div>
                      <div className="p-4 rounded-lg bg-accent/50 border space-y-2">
                        <span className="text-2xs font-bold uppercase text-muted-foreground">Meta Description</span>
                        <p className="text-xs leading-relaxed">{result.metaDescription || "No metadata extracted."}</p>
                      </div>
                    </div>
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center text-muted-foreground p-8 text-center">
                      <AlertTriangle className="h-8 w-8 mb-2 opacity-20" />
                      <p className="text-xs">No execution results found. Write a script and click 'Run' to extract data.</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}