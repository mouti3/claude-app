# HookHub — MVP Spec

## Overview

HookHub is a browsing and discovery site for open-source Claude Code hooks. The MVP focuses purely on **display** — no auth, no submissions, no search backend. Hooks are statically curated in a data file and rendered in a grid on the home page.

---

## What is a Claude Code Hook?

Claude Code hooks are user-defined shell commands, HTTP endpoints, or LLM-based agents that fire at specific lifecycle points in Claude Code (e.g. `PreToolUse`, `PostToolUse`, `Stop`, `SessionStart`). They give developers deterministic control over Claude's behavior — auto-formatting code, blocking dangerous operations, sending notifications, etc.

---

## Data Model

```ts
type Hook = {
  id: string;           // slug, e.g. "auto-prettier"
  name: string;         // "Auto Prettier Formatter"
  category: HookCategory;
  description: string;  // 1–2 sentence summary
  repoUrl: string;      // GitHub link
  event: string;        // e.g. "PostToolUse", "PreToolUse"
  type: HookType;       // "command" | "http" | "prompt" | "agent"
  author: string;       // GitHub username
};

type HookCategory =
  | "Safety"
  | "Automation"
  | "Notifications"
  | "Formatting"
  | "Observability"
  | "Context"
  | "Testing";

type HookType = "command" | "http" | "prompt" | "agent";
```

---

## Pages & Routes

### `/` — Home (Grid View)

- Page title: **HookHub** with tagline "Discover open-source Claude Code hooks"
- Filter bar at top: category pills (All, Safety, Automation, Notifications, Formatting, Observability, Context, Testing)
- Responsive hook grid: 1 col mobile → 2 col tablet → 3 col desktop
- Each **HookCard** displays:
  - Hook name (bold)
  - Category badge (colored pill)
  - Event trigger label (e.g. `PostToolUse`)
  - Hook type badge (`command`, `http`, `prompt`, `agent`)
  - Description (2-line clamp)
  - Author (`@handle`)
  - "View Repo →" link (opens GitHub in new tab)
- No pagination for MVP (~12–15 seed hooks)

---

## Component Tree

```
app/
  page.tsx              ← home page, client component for filter state
  layout.tsx            ← update metadata title/description to HookHub
  globals.css           ← existing, no changes needed

components/
  HookCard.tsx          ← individual hook card
  HookGrid.tsx          ← grid wrapper, receives filtered hooks array
  FilterBar.tsx         ← category filter pills with active state

data/
  hooks.ts              ← static array of Hook objects (seed data)

types/
  hook.ts               ← Hook, HookCategory, HookType type definitions
```

---

## Filtering

Client-side only — no server state needed for MVP:

- `app/page.tsx` is a Client Component (`"use client"`) holding `selectedCategory` state
- `FilterBar` emits selected category via callback prop
- `HookGrid` receives hooks pre-filtered by selected category (all hooks shown when "All" selected)

---

## Seed Data (~12 hooks)

Draw from real open-source repos. Categories to cover:

| Category | Example hook |
|---|---|
| Safety | Block edits to `.env` files (`PreToolUse`) |
| Safety | Prevent `git push --force` (`PreToolUse`) |
| Automation | Auto-run tests after file edit (`PostToolUse`) |
| Formatting | Run Prettier after file save (`PostToolUse`) |
| Formatting | Run ESLint fix after edit (`PostToolUse`) |
| Notifications | Desktop alert when Claude stops (`Stop`) |
| Notifications | Slack ping on task completion (`Stop`) |
| Observability | Log all tool events to file (`PostToolUse`) |
| Observability | Multi-agent event dashboard (`PostToolUse`) |
| Context | Re-inject context after compaction (`PostCompact`) |
| Testing | Verify tests pass before stopping (`Stop`) |
| Automation | direnv integration on cwd change (`CwdChanged`) |

Source repos:
- `karanb192/claude-code-hooks`
- `disler/claude-code-hooks-mastery`
- `johnlindquist/claude-hooks`
- `hesreallyhim/awesome-claude-code`
- `disler/claude-code-hooks-multi-agent-observability`

---

## Styling

- Tailwind v4 (already configured, no changes needed)
- Dark mode via existing CSS custom properties in `globals.css`
- Grid: `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6`
- Cards: rounded border, subtle shadow, hover lift (`hover:-translate-y-1 transition-transform`)
- Category badges: distinct color per category
- Filter pills: active = filled background, inactive = outline

---

## Files to Create / Modify

| File | Action |
|---|---|
| `types/hook.ts` | Create |
| `data/hooks.ts` | Create |
| `components/HookCard.tsx` | Create |
| `components/HookGrid.tsx` | Create |
| `components/FilterBar.tsx` | Create |
| `app/page.tsx` | Replace (add `"use client"`, wire filter state) |
| `app/layout.tsx` | Edit (update metadata) |

---

## Verification

1. `npm run dev` — home page renders hook grid
2. Click each category pill — grid filters correctly
3. "View Repo →" links open correct GitHub URLs in new tab
4. Resize window — grid reflows 1→2→3 columns at breakpoints
5. OS dark mode — cards and badges remain readable
6. `npm run lint` — no ESLint errors
7. `npm run build` — Turbopack build succeeds with no errors
