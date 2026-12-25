# Post Feed

A small post-feed app built to practice **TanStack Query**: server state, caching, prefetching and optimistic updates, wired to a public REST API.

Live demo: https://my-project-nine-tawny-99.vercel.app

## What it does

- **Feed of posts** with pagination (5 per page) and the next page prefetched before you click it
- **Status filters** (all / tracked / untracked / staged) and **search** by post text
- **Single post page** with its full body and comments
- **Add post** and **add comment** forms
- **Like / unlike** a post with an optimistic update and rollback if the request fails
- **Delete post** with a confirmation dialog
- **Dark / light theme** toggle

## Stack

| Area | Choice |
| --- | --- |
| UI | React 19 + TypeScript |
| Build | Vite |
| Server state | TanStack Query v5 (queries, mutations, cache invalidation, prefetch) |
| HTTP | axios |
| Routing | React Router v7 |
| Styling | Tailwind CSS v4, shadcn/ui components (Base UI), lucide icons |
| Fonts | Geist Variable |

## API

Requests go through a single axios instance in `src/lib/api.ts`:

```
https://react-query-practice-api.vercel.app/api
```

To point the app somewhere else, change `baseURL` there.

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
```

Other scripts:

```bash
npm run build    # type-check + production build into dist/
npm run preview  # serve the production build locally
npm run lint     # eslint
```

## Project layout

```
src/
  Pages/            route-level pages (HomePage)
  AppComponents/    layout, navbar, filters, post/comment components
  components/ui/    shadcn/ui primitives (button, dialog, select, toast, ...)
  hooks/            one hook per API operation (useGetPost, useAddPost, useToggleLike, ...)
  lib/              axios instance, shared types, utils
```

Each data operation lives in its own hook under `src/hooks/`, so components only deal with loading / error / data states.
