import React from "react";
import { User, Shield, Bell, Palette, Globe, Save, Network, Database } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { ThemeToggle } from "@/components/ThemeToggle";
import { toast } from "sonner";
export function ConfigurationPage() {
  const handleSave = () => {
    toast.success("Configuration updated successfully");
  };
  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="space-y-10">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold tracking-tight">Configuration</h1>
            <p className="text-muted-foreground">Manage your account settings, API keys, and platform preferences</p>
          </div>
          <div className="space-y-8">
            <Card className="border-border/50 shadow-soft">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <User className="h-5 w-5 text-primary" />
                  <CardTitle>Profile Information</CardTitle>
                </div>
                <CardDescription>Personal information visible across the platform</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" defaultValue="Demo User" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" value="user@example.com" readOnly disabled />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-border/50 shadow-soft">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Network className="h-5 w-5 text-primary" />
                  <CardTitle>Integrations & External Data</CardTitle>
                </div>
                <CardDescription>Connect third-party services for live SERP and analytics data</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <Label>SerpAPI Integration</Label>
                      <Badge variant="outline" className="text-[10px]">Premium</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">Fetch real-time Google Search results</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="space-y-2 pl-4 border-l-2 border-primary/20">
                  <Label htmlFor="serpKey" className="text-xs">SerpAPI Key</Label>
                  <Input id="serpKey" value="sa_live_xxxxxxxxxx" readOnly type="password" />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Google Search Console</Label>
                    <p className="text-sm text-muted-foreground">Sync your site's actual organic performance</p>
                  </div>
                  <Switch />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Google Analytics (GA4)</Label>
                    <p className="text-sm text-muted-foreground">Import user behavior and conversion metrics</p>
                  </div>
                  <Switch />
                </div>
              </CardContent>
            </Card>
            <Card className="border-border/50 shadow-soft">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Shield className="h-5 w-5 text-primary" />
                  <CardTitle>API Credentials</CardTitle>
                </div>
                <CardDescription>Secure keys for programmatic access to SEO analytics</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="apiKey">Production API Key</Label>
                  <div className="flex gap-2">
                    <Input id="apiKey" value="sk_live_51P8K..." readOnly type="password" />
                    <Button variant="outline">Regenerate</Button>
                  </div>
                  <p className="text-xs text-muted-foreground">Last used: 2 hours ago</p>
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>IP Whitelisting</Label>
                    <p className="text-sm text-muted-foreground">Restricts API access to authorized IP addresses</p>
                  </div>
                  <Switch />
                </div>
              </CardContent>
            </Card>
            <Card className="border-border/50 shadow-soft">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Palette className="h-5 w-5 text-primary" />
                  <CardTitle>Appearance & Preferences</CardTitle>
                </div>
                <CardDescription>Customize your dashboard experience</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Theme Selection</Label>
                    <p className="text-sm text-muted-foreground">Toggle between light and dark visual modes</p>
                  </div>
                  <ThemeToggle className="static" />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Email Notifications</Label>
                    <p className="text-sm text-muted-foreground">Receive weekly performance summaries</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </CardContent>
            </Card>
            <div className="flex justify-end pt-4">
              <Button onClick={handleSave} className="btn-gradient min-w-[150px] gap-2">
                <Save className="h-4 w-4" /> Save Changes
              </Button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}