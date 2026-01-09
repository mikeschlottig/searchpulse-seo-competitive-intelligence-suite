import { Hono } from "hono";
import type { Env } from './core-utils';
import { UserEntity, ChatBoardEntity } from "./entities";
import { ok, bad, notFound, isStr } from './core-utils';
import type { DomainStats, Keyword, TrafficDataPoint, IntentType, TrafficAnalyticsData } from "@shared/types";
// Deterministic mock generator based on domain string hash
function generateDomainData(domain: string): DomainStats {
  const hash = domain.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const seed = (val: number) => ((hash * val) % 1000) / 1000;
  const authorityScore = Math.floor(seed(7) * 100);
  const organicTraffic = Math.floor(seed(13) * 500000);
  const organicKeywords = Math.floor(seed(17) * 20000);
  const backlinks = Math.floor(seed(19) * 1000000);
  const paidTraffic = Math.floor(seed(23) * 50000);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const trafficTrend: TrafficDataPoint[] = months.map((m, i) => ({
    date: m,
    organic: Math.floor(organicTraffic * (0.8 + seed(i + 1) * 0.4)),
    paid: Math.floor(paidTraffic * (0.7 + seed(i + 2) * 0.6))
  }));
  const intents: IntentType[] = ['Informational', 'Commercial', 'Transactional', 'Navigational'];
  const topKeywords: Keyword[] = Array.from({ length: 10 }).map((_, i) => ({
    term: `${domain.split('.')[0]} ${['pricing', 'features', 'reviews', 'login', 'api', 'docs', 'vs', 'alternatives', 'demo', 'guide'][i]}`,
    position: Math.floor(seed(i + 5) * 10) + 1,
    volume: Math.floor(seed(i + 10) * 10000),
    kd: Math.floor(seed(i + 15) * 100),
    intent: intents[Math.floor(seed(i + 20) * 4)],
    cpc: Number((seed(i + 25) * 5).toFixed(2))
  }));
  return {
    domain,
    authorityScore,
    organicTraffic,
    organicKeywords,
    backlinks,
    paidTraffic,
    trafficTrend,
    topKeywords
  };
}
function generateTrafficAnalytics(domain: string): TrafficAnalyticsData {
  const hash = domain.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const seed = (val: number) => ((hash * val) % 1000) / 1000;
  const sources = [
    { name: 'Direct', value: Math.floor(seed(1) * 30) + 10, color: '#FF642D' },
    { name: 'Organic Search', value: Math.floor(seed(2) * 40) + 20, color: '#2C3E50' },
    { name: 'Social', value: Math.floor(seed(3) * 15) + 5, color: '#00D1B2' },
    { name: 'Referral', value: Math.floor(seed(4) * 15) + 5, color: '#F39C12' },
  ];
  const devices = [
    { device: 'Desktop', percentage: Math.floor(seed(5) * 40) + 40 },
    { device: 'Mobile', percentage: Math.floor(seed(6) * 30) + 10 },
    { device: 'Tablet', percentage: 100 - (Math.floor(seed(5) * 40) + 40) - (Math.floor(seed(6) * 30) + 10) },
  ];
  const geoDistribution = [
    { country: 'United States', code: 'US', percentage: 35, sessions: 120500 },
    { country: 'United Kingdom', code: 'GB', percentage: 12, sessions: 42300 },
    { country: 'Germany', code: 'DE', percentage: 8, sessions: 28400 },
    { country: 'Canada', code: 'CA', percentage: 7, sessions: 24100 },
    { country: 'France', code: 'FR', percentage: 5, sessions: 18200 },
  ];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const totalSessions = 450000;
  return {
    domain,
    bounceRate: Number((45 + seed(10) * 15).toFixed(2)),
    avgSessionDuration: `${Math.floor(seed(11) * 3) + 2}m ${Math.floor(seed(12) * 60)}s`,
    pagesPerSession: Number((2.1 + seed(13) * 1.5).toFixed(1)),
    totalSessions,
    sources,
    devices,
    geoDistribution,
    historicalTraffic: months.map((m, i) => ({
      date: m,
      sessions: Math.floor(totalSessions * (0.08 + seed(i + 50) * 0.04))
    }))
  };
}
export function userRoutes(app: Hono<{ Bindings: Env }>) {
  app.get('/api/analyze/domain', async (c) => {
    const domain = c.req.query('url');
    if (!domain) return bad(c, 'Domain URL is required');
    const data = generateDomainData(domain.toLowerCase());
    return ok(c, data);
  });
  app.get('/api/analyze/traffic', async (c) => {
    const domain = c.req.query('url');
    if (!domain) return bad(c, 'Domain URL is required');
    const data = generateTrafficAnalytics(domain.toLowerCase());
    return ok(c, data);
  });
  app.get('/api/test', (c) => c.json({ success: true, data: { name: 'CF Workers Demo' }}));
  app.get('/api/users', async (c) => {
    await UserEntity.ensureSeed(c.env);
    const cq = c.req.query('cursor');
    const lq = c.req.query('limit');
    const page = await UserEntity.list(c.env, cq ?? null, lq ? Math.max(1, (Number(lq) | 0)) : undefined);
    return ok(c, page);
  });
  app.post('/api/users', async (c) => {
    const { name } = (await c.req.json()) as { name?: string };
    if (!name?.trim()) return bad(c, 'name required');
    return ok(c, await UserEntity.create(c.env, { id: crypto.randomUUID(), name: name.trim() }));
  });
  app.get('/api/chats', async (c) => {
    await ChatBoardEntity.ensureSeed(c.env);
    const cq = c.req.query('cursor');
    const lq = c.req.query('limit');
    const page = await ChatBoardEntity.list(c.env, cq ?? null, lq ? Math.max(1, (Number(lq) | 0)) : undefined);
    return ok(c, page);
  });
  app.post('/api/chats', async (c) => {
    const { title } = (await c.req.json()) as { title?: string };
    if (!title?.trim()) return bad(c, 'title required');
    const created = await ChatBoardEntity.create(c.env, { id: crypto.randomUUID(), title: title.trim(), messages: [] });
    return ok(c, { id: created.id, title: created.title });
  });
  app.get('/api/chats/:chatId/messages', async (c) => {
    const chat = new ChatBoardEntity(c.env, c.req.param('chatId'));
    if (!await chat.exists()) return notFound(c, 'chat not found');
    return ok(c, await chat.listMessages());
  });
  app.post('/api/chats/:chatId/messages', async (c) => {
    const chatId = c.req.param('chatId');
    const { userId, text } = (await c.req.json()) as { userId?: string; text?: string };
    if (!isStr(userId) || !text?.trim()) return bad(c, 'userId and text required');
    const chat = new ChatBoardEntity(c.env, chatId);
    if (!await chat.exists()) return notFound(c, 'chat not found');
    return ok(c, await chat.sendMessage(userId, text.trim()));
  });
}