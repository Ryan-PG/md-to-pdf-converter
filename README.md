# MD Press Lite


A modern full-stack application template powered by Cloudflare Workers and Pages. Features a React frontend with shadcn/ui components, Tailwind CSS, and a Hono-based API backend. Production-ready with TypeScript, dark mode support, and seamless deployment to Cloudflare.

## Features

- **Full-Stack Ready**: React + Vite frontend with Cloudflare Workers backend using Hono.
- **Modern UI**: shadcn/ui components, Tailwind CSS with custom design system, dark mode.
- **State Management**: TanStack Query for data fetching, Zustand for client state.
- **Developer Experience**: Hot reload, TypeScript strict mode, ESLint, error boundaries.
- **Responsive Design**: Mobile-first, sidebar layout option, animations.
- **Cloudflare Optimized**: Workers for API, Pages for static assets, SPA routing.
- **Performance**: Code splitting, tree shaking, optimized builds.
- **Extensible**: Easy to add routes, pages, and components.

## Tech Stack

- **Frontend**: React 18, Vite, TypeScript, Tailwind CSS, shadcn/ui, Lucide React icons, Framer Motion, React Router, TanStack Query, Sonner (toasts).
- **Backend**: Cloudflare Workers, Hono, TypeScript.
- **Utilities**: clsx, tailwind-merge, Zod, Immer, UUID.
- **Dev Tools**: Bun, ESLint, Wrangler, Cloudflare Vite plugin.

## Quick Start

1. **Clone & Install**:
   ```bash
   git clone <your-repo-url>
   cd md-press-lite-znzfttbktxznx2ccfv1fc
   bun install
   ```

2. **Development**:
   ```bash
   bun dev
   ```
   Open [http://localhost:3000](http://localhost:3000) (or `${PORT:-3000}`).

3. **Build & Preview**:
   ```bash
   bun build
   bun preview
   ```

4. **Deploy**:
   ```bash
   bun deploy
   ```

## Installation

This project uses **Bun** for package management and scripting.

```bash
bun install
```

Ensure you have:
- Bun 1.0+ installed (`curl -fsSL https://bun.sh/install | bash`).
- Wrangler CLI (`bunx wrangler@latest login`) for Cloudflare deployment.
- Cloudflare account linked via `wrangler login`.

## Development

- **Start Dev Server**:
  ```bash
  bun dev
  ```
  - Frontend: Vite dev server with HMR.
  - Backend: Worker dev mode with hot reload for API routes.

- **Add API Routes**: Edit `worker/userRoutes.ts` (do not modify `worker/index.ts`).
  ```typescript
  app.get('/api/example', (c) => c.json({ message: 'Hello!' }));
  ```

- **Add Pages**: Update `src/main.tsx` router and create pages in `src/pages/`.
- **Components**: Use shadcn/ui (`npx shadcn-ui@latest add <component>`).
- **Theme**: Toggle dark/light mode via `ThemeToggle` component.
- **Lint**:
  ```bash
  bun lint
  ```

## Building for Production

```bash
bun build
```

Outputs optimized static assets to `dist/`. Worker bundle in `worker/`.

Preview production build:
```bash
bun preview
```

## Deployment

Deploy to Cloudflare Pages + Workers with a single command:

```bash
bun deploy
```

This:
- Builds frontend assets.
- Bundles Worker.
- Deploys via Wrangler.

**Custom Domain & Config**: Edit `wrangler.jsonc` for assets handling, bindings, etc.


**Direct Deploy**: Use the button above or:

```bash
npx wrangler deploy
```

Environment variables and secrets: `wrangler secret put <KEY>`.

## Project Structure

```
├── src/              # React frontend
│   ├── components/   # UI components (shadcn/ui + custom)
│   ├── hooks/        # Custom React hooks
│   ├── lib/          # Utilities
│   ├── pages/        # Route pages
│   └── main.tsx      # Entry point
├── worker/           # Cloudflare Worker backend
│   ├── index.ts      # Core router (do not edit)
│   └── userRoutes.ts # Your API routes
├── tailwind.config.js # Design system
└── wrangler.jsonc    # Deployment config
```

## Customization

- **Sidebar**: Edit `src/components/app-sidebar.tsx` or remove from layout.
- **Home Page**: Replace `src/pages/HomePage.tsx`.
- **CSS**: Customize `src/index.css` and `tailwind.config.js`.
- **API**: Extend `worker/userRoutes.ts`.
- **Query Client**: Global in `src/main.tsx`.

## Contributing

1. Fork the repo.
2. Create a feature branch (`git checkout -b feature/AmazingFeature`).
3. Commit changes (`git commit -m 'Add some AmazingFeature'`).
4. Push (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

## License

MIT License. See [LICENSE](LICENSE) for details.