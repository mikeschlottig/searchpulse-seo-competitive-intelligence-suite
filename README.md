# Search Pulse

[![Deploy to Cloudflare][![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/mikeschlottig/searchpulse-seo-competitive-intelligence-suite)]

A full-stack chat application built on Cloudflare Workers, featuring a modern React frontend with Tailwind CSS and shadcn/ui, powered by Hono for API routing and Durable Objects for scalable, stateful entity storage (users, chat boards, and messages).

## Features

- **Real-time Chat Boards**: Create, list, and manage chat boards with persistent messages stored in Durable Objects.
- **Indexed Entities**: Efficient listing and pagination of users and chats using prefix-based indexes.
- **Type-Safe API**: Shared TypeScript types between frontend and backend for end-to-end type safety.
- **Modern UI**: Responsive design with dark/light themes, sidebar layout, and animations using Tailwind CSS and Framer Motion.
- **Production-Ready**: Error handling, CORS, logging, client error reporting, and TanStack Query for data fetching.
- **Seed Data**: Pre-populated mock users, chats, and messages for instant demo.
- **Scalable Storage**: Global Durable Object acting as a KV-like store with CAS for concurrency control.

## Tech Stack

- **Frontend**: React 18, Vite, TypeScript, Tailwind CSS, shadcn/ui, TanStack Query, React Router, Zustand, Framer Motion, Lucide Icons.
- **Backend**: Cloudflare Workers, Hono, Durable Objects (GlobalDurableObject with entity isolation).
- **Data**: IndexedEntity pattern for CRUD with pagination, indexes for listing.
- **Tools**: Bun (package manager), Wrangler (deployment), ESLint, TypeScript strict mode.

## Quick Start

1. **Install Dependencies**:
   ```bash
   bun install
   ```

2. **Development Server**:
   ```bash
   bun run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) (or `${PORT:-3000}`).

3. **Type Generation** (Workers):
   ```bash
   bun run cf-typegen
   ```

## Usage

### Frontend
- Interact with seeded data: Users (`/api/users`), Chats (`/api/chats`), Messages (`/api/chats/:chatId/messages`).
- Theme toggle, error boundaries, and responsive sidebar included.
- API client in `src/lib/api-client.ts` for type-safe fetches.

### Backend API Endpoints
All endpoints under `/api/`:

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users` | List users (supports `?cursor` & `?limit`) |
| POST | `/api/users` | Create user `{ name: string }` |
| DELETE | `/api/users/:id` | Delete user |
| POST | `/api/users/deleteMany` | Delete multiple `{ ids: string[] }` |
| GET | `/api/chats` | List chats (supports `?cursor` & `?limit`) |
| POST | `/api/chats` | Create chat `{ title: string }` |
| GET | `/api/chats/:chatId/messages` | List messages |
| POST | `/api/chats/:chatId/messages` | Send message `{ userId: string, text: string }` |
| DELETE | `/api/chats/:id` | Delete chat |
| POST | `/api/chats/deleteMany` | Delete multiple `{ ids: string[] }` |

Responses follow `{ success: boolean, data?: T, error?: string }`.

### Customizing
- **Add Entities**: Extend `IndexedEntity` in `worker/entities.ts`.
- **Add Routes**: Implement in `worker/user-routes.ts` (auto-loaded).
- **UI Pages**: Update `src/pages/` and `src/main.tsx` router.
- **Sidebar**: Customize `src/components/app-sidebar.tsx`.
- **Layout**: Use `AppLayout` from `src/components/layout/AppLayout.tsx`.

## Development

- **Hot Reload**: Frontend auto-reloads; backend updates on save (Wrangler dev mode implicit).
- **Linting**: `bun run lint`.
- **Build**: `bun run build` (produces `dist/` for Workers assets).
- **Preview**: `bun run preview`.
- **Seeds**: Run once; auto-seeded on first list API call.

## Deployment

1. **Build**:
   ```bash
   bun run build
   ```

2. **Deploy to Cloudflare**:
   ```bash
   bun run deploy
   ```
   Or use the button:

   [![Deploy to Cloudflare][![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/mikeschlottig/searchpulse-seo-competitive-intelligence-suite)]

Configure `wrangler.jsonc` for custom bindings/migrations if needed. Assets served as SPA; API routes (`/api/*`) handled by Worker first.

## Architecture

```
Frontend (Vite + React) ───> Assets (Cloudflare Pages/Worker)
                           ↓
API Requests (/api/*) ───> Hono Router ───> Durable Objects (Entities + Indexes)
```

- **Entities**: One DO per user/chat; Global DO for storage/indexes.
- **Concurrency**: CAS mutations with retries.
- **Pagination**: Cursor-based via storage prefixes.

## License

MIT. See [LICENSE](LICENSE) for details.