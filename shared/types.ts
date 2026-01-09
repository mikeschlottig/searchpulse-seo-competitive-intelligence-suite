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