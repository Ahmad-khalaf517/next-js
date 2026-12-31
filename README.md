# Next.js vs React · interactive class example

The runnable companion to the **Next.js vs React** slides. It uses a simple shop, like in your Express projects.
Every page is both a demo and a code example: the code on screen is the code in the repo.

## 1 · Requirements

- **Node.js 20.9 or newer** (`node -v`). Next.js 16, React 19, TypeScript.

## 2 · Quick start

```bash
npm install
npm run dev      # http://localhost:3000
```

For the **real** rendering differences (static vs dynamic vs ISR), use a production build:

```bash
npm run build
npm start
```

## 3 · Class flow: what to open

| Part | Page | What students do | Files to show |
|---|---|---|---|
| 1 | `/` | Read the one-line difference: library vs framework | `app/layout.tsx` |
| 2 | `/rendering` | Switch CSR / SSR / SSG / ISR and Fast / 4G / Slow 3G. Predict which one wins on Slow 3G | `components/RenderSim.tsx` |
| 2 | `/rendering/csr` `ssr` `ssg` `isr` | Refresh each page. Which time changes? View page source on CSR | `app/rendering/*/page.tsx` |
| 3 | `/routing` | Type URLs, find the file that answers them | `app/shop/[id]/page.tsx` |
| 4 | `/shop` | Watch the products then reviews stream in. Open DevTools → Network | `app/shop/page.tsx`, `components/AddToCart.tsx` |
| 4 | `/boundary` | Move components to the server until only 7 kB ships | `components/BoundaryLab.tsx` |
| 5 | `/actions` | Submit an invalid then a valid form. Open `/shop` to see the new product. Call the API | `app/actions/actions.ts`, `app/api/products/route.ts` |
| 6 | `/compare` | Compare the same page in both, then answer the chooser | `components/CompareLab.tsx` |
| 7 | `/quiz` | Seven questions | `components/QuizLab.tsx` |

### Things to run in a production build

| Try | Expected |
|---|---|
| Refresh `/rendering/ssr` | Time changes on every refresh |
| Refresh `/rendering/ssg` | Time never changes (it is the build time) |
| Refresh `/rendering/isr` for 10+ s | Old time, then one refresh later a new one |
| View source of `/rendering/csr` | No data in the HTML. Only the skeleton |
| `curl localhost:3000/shop` | The product HTML is already in the response |

## 4 · Discussion questions

1. A news home page changes every minute. Which strategy and why?
2. Why must `ProductList` stay on the server in the boundary lab?
3. What does `revalidatePath('/shop')` do, and what would you see without it?
4. Which of your own projects needs Next.js, and which is fine as React + Vite?

## 5 · Project layout

```
app/
  layout.tsx            shared layout + metadata
  page.tsx              /
  rendering/            CSR, SSR, SSG, ISR demo pages
  routing/              route explorer
  shop/                 Server Components, Suspense streaming, [id] dynamic route
  boundary/             'use client' lab
  actions/              Server Action + Route Handler demo
  api/                  products + time Route Handlers
  compare/ quiz/
components/             client components (the interactive labs)
lib/products.ts         the in-memory "database" (replace with a PostgreSQL repository)
```

## 6 · Next steps

- Replace `lib/products.ts` with a repository that queries PostgreSQL, like in your Express projects.
- Replace the in-class cart with the Zustand store from the state-management session (a Client Component).
- Deploy to Vercel as in the deploy session: push to GitHub, import the repo, no config needed.

## 7 · The slides

Open `presentation/index.html` in a browser (needs internet once for the fonts). Arrow keys or click to move, **N** shows the facilitator notes, **F** goes fullscreen. The same deck is also online as a Slides artifact.
