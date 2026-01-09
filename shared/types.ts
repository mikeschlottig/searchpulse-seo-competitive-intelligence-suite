export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}
export interface User {
  id: string;
  name: string;
}
export interface Chat {
  id: string;
  title: string;
}
export interface ChatMessage {
  id: string;
  chatId: string;
  userId: string;
  text: string;
  ts: number;
}
// SEO Analytics Types
export type IntentType = 'Informational' | 'Commercial' | 'Transactional' | 'Navigational';
export interface Keyword {
  term: string;
  position: number;
  volume: number;
  kd: number;
  intent: IntentType;
  cpc: number;
}
export interface KeywordDetail extends Keyword {
  trend: number[];
  searchVolumeGrowth: number;
  clickPotential: number;
}
export interface TrafficDataPoint {
  date: string;
  organic: number;
  paid: number;
}
export interface DomainStats {
  domain: string;
  authorityScore: number;
  organicTraffic: number;
  organicKeywords: number;
  backlinks: number;
  paidTraffic: number;
  trafficTrend: TrafficDataPoint[];
  topKeywords: Keyword[];
}
// Competitive Intelligence
export interface CompetitorOverview {
  id: string;
  name: string;
  authority: number;
  traffic: number;
  commonKeywords: number;
  marketShare: number;
}
export interface CompetitivePosition {
  domain: string;
  keywords: number;
  traffic: number;
  authority: number;
  isMain?: boolean;
}
// Content Gap Analysis
export interface ContentGapKeyword extends KeywordDetail {
  ranksInDomainA: boolean;
  ranksInDomainB: boolean;
  gapType: 'Missing' | 'Overlapping' | 'Unique';
}
// PPC Intelligence
export interface PPCAdCopy {
  id: string;
  title: string;
  description: string;
  displayUrl: string;
  targetUrl: string;
}
export interface PPCAnalyticsData {
  domain: string;
  totalPaidKeywords: number;
  estMonthlySpend: number;
  avgCpc: number;
  competitiveDensity: number;
  cpcTrend: { date: string; value: number }[];
  topPaidKeywords: KeywordDetail[];
  adCopies: PPCAdCopy[];
}
// Local SEO Intelligence
export interface LocalKeyword extends Keyword {
  proximityVolume: number;
  localPackRank: number;
}
export interface LocalSEOData {
  domain: string;
  businessName: string;
  localPackRank: number;
  reviewCount: number;
  averageRating: number;
  profileCompleteness: number;
  sentimentScore: number;
  localKeywords: LocalKeyword[];
  visibilityTrend: { date: string; score: number }[];
}
// Traffic Analytics Specifics
export interface TrafficSource {
  name: string;
  value: number;
  color: string;
}
export interface DeviceStat {
  device: string;
  percentage: number;
}
export interface GeoStat {
  country: string;
  code: string;
  percentage: number;
  sessions: number;
}
export interface TrafficAnalyticsData {
  domain: string;
  bounceRate: number;
  avgSessionDuration: string;
  pagesPerSession: number;
  totalSessions: number;
  sources: TrafficSource[];
  devices: DeviceStat[];
  geoDistribution: GeoStat[];
  historicalTraffic: { date: string; sessions: number }[];
}
// Phase 4 Extensions
export type Severity = 'Error' | 'Warning' | 'Notice';
export interface SiteAuditIssue {
  id: string;
  title: string;
  severity: Severity;
  count: number;
  impact: string;
  howToFix: string;
}
export interface SiteAuditData {
  domain: string;
  healthScore: number;
  crawledPages: number;
  totalErrors: number;
  totalWarnings: number;
  totalNotices: number;
  issues: SiteAuditIssue[];
}
export interface ReferringDomain {
  domain: string;
  authority: number;
  backlinksCount: number;
  firstSeen: string;
  category: string;
}
export interface BacklinkProfile {
  domain: string;
  totalBacklinks: number;
  referringDomains: number;
  authorityScore: number;
  toxicLinks: number;
  backlinksTrend: { date: string; count: number }[];
  topReferringDomains: ReferringDomain[];
}
export type ReportType = 'Domain Overview' | 'Keyword Magic' | 'Site Audit' | 'Backlink Audit' | 'Traffic Analytics' | 'Content Gap' | 'PPC Intelligence' | 'Local SEO';
export interface ReportHistoryItem {
  id: string;
  domain: string;
  date: string;
  type: ReportType;
  status: 'Completed' | 'Processing' | 'Failed';
}
// Phase 6 & 7: AI & Crawler Foundation
export type AIInsightType = 'summary' | 'recommendations' | 'keywords' | 'backlinks' | 'technical' | 'content-gap' | 'ppc' | 'local';
export interface AIInsight {
  type: AIInsightType;
  title: string;
  points: string[];
}
export interface CrawlerConfig {
  id: string;
  domain: string;
  code: string;
  lastRun?: number;
  status: 'Idle' | 'Running' | 'Failed' | 'Completed';
}
export interface CrawlResult {
  url: string;
  title: string;
  metaDescription: string;
  h1: string;
  status: number;
  timestamp: number;
}
// Integration Types
export interface IntegrationStatus {
  service: 'SerpAPI' | 'Google Analytics' | 'Search Console';
  connected: boolean;
  apiKey?: string;
  lastSynced?: string;
}