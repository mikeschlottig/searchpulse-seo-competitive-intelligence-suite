/**
 * Entities for SearchPulse: User, ChatBoard, and CrawlerConfig.
 */
import { IndexedEntity } from "./core-utils";
import type { User, Chat, ChatMessage, CrawlerConfig } from "@shared/types";
import { MOCK_CHAT_MESSAGES, MOCK_CHATS, MOCK_USERS } from "@shared/mock-data";
// USER ENTITY: one DO instance per user
export class UserEntity extends IndexedEntity<User> {
  static readonly entityName = "user";
  static readonly indexName = "users";
  static readonly initialState: User = { id: "", name: "" };
  static seedData = MOCK_USERS;
}
// CHAT BOARD ENTITY
export type ChatBoardState = Chat & { messages: ChatMessage[] };
const SEED_CHAT_BOARDS: ChatBoardState[] = MOCK_CHATS.map(c => ({
  ...c,
  messages: MOCK_CHAT_MESSAGES.filter(m => m.chatId === c.id),
}));
export class ChatBoardEntity extends IndexedEntity<ChatBoardState> {
  static readonly entityName = "chat";
  static readonly indexName = "chats";
  static readonly initialState: ChatBoardState = { id: "", title: "", messages: [] };
  static seedData = SEED_CHAT_BOARDS;
  async listMessages(): Promise<ChatMessage[]> {
    const { messages } = await this.getState();
    return messages;
  }
}
// CRAWLER CONFIG ENTITY: Stores user crawler scripts
export class CrawlerConfigEntity extends IndexedEntity<CrawlerConfig> {
  static readonly entityName = "crawler-config";
  static readonly indexName = "crawlers";
  static readonly initialState: CrawlerConfig = {
    id: "",
    domain: "",
    code: `// Default SEO Crawler Template\n// Extract basic metadata\n\nasync function crawl(url) {\n  const response = await fetch(url);\n  const html = await response.text();\n  \n  return {\n    url,\n    title: html.match(/<title>(.*?)<\\/title>/)?.[1] || "No Title",\n    metaDescription: html.match(/<meta name="description" content="(.*?)"/)?.[1] || "No Meta",\n    h1: html.match(/<h1>(.*?)<\\/h1>/)?.[1] || "No H1",\n    status: response.status\n  };\n}`,
    status: "Idle"
  };
}