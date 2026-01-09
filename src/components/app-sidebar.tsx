import React from "react";
import { Link, useLocation } from "react-router-dom";
import { BarChart3, Search, Globe, Link2, Settings, ShieldCheck, Zap, Database, Swords, Terminal, Split, MousePointerClick, MapPin } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarSeparator,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
export function AppSidebar(): JSX.Element {
  const location = useLocation();
  const menuItems = [
    { title: "Domain Overview", icon: BarChart3, path: "/" },
    { title: "Traffic Analytics", icon: Globe, path: "/traffic-analytics" },
    { title: "Keyword Research", icon: Search, path: "/keyword-research" },
    { title: "Competitive Map", icon: Swords, path: "/competitive-map" },
    { title: "Content Gap", icon: Split, path: "/content-gap" },
    { title: "PPC Research", icon: MousePointerClick, path: "/ppc-ads" },
    { title: "Local SEO", icon: MapPin, path: "/local-seo" },
    { title: "Backlink Audit", icon: Link2, path: "/backlink-audit" },
    { title: "Site Audit", icon: ShieldCheck, path: "/site-audit" },
    { title: "Web Crawler", icon: Terminal, path: "/crawler" },
  ];
  return (
    <Sidebar className="border-r border-border/50">
      <SidebarHeader>
        <div className="flex items-center gap-3 px-3 py-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-primary">
            <Zap className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-foreground">
            Search<span className="text-gradient">Pulse</span>
          </span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Core Tools</SidebarGroupLabel>
          <SidebarMenu>
            {menuItems.map((item) => (
              <SidebarMenuItem key={item.path}>
                <SidebarMenuButton asChild isActive={location.pathname === item.path} tooltip={item.title}>
                  <Link to={item.path}>
                    <item.icon className="h-4 w-4" />
                    <span>{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
        <SidebarSeparator />
        <SidebarGroup>
          <SidebarGroupLabel>Data Management</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="Reports History" isActive={location.pathname === "/reports-history"}>
                <Link to="/reports-history"><Database className="h-4 w-4" /> <span>Reports History</span></Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="Settings" isActive={location.pathname === "/configuration"}>
                <Link to="/configuration"><Settings className="h-4 w-4" /> <span>Configuration</span></Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <div className="p-4">
          <div className="rounded-lg bg-accent/50 p-3">
            <p className="text-2xs font-bold uppercase tracking-wider text-muted-foreground">Plan</p>
            <p className="text-sm font-semibold text-foreground">Pro Enterprise</p>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}