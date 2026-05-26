# QE360 — Task Dashboard Implementation Plan

> **Module:** 4.2 — Prompt Engineering → Code Generation  
> **Scope:** Task Management Dashboard (single page)  
> **Status:** 📋 PLANNING — Awaiting approval to implement  
> **Date:** May 26, 2026  

---

## Phase Summaries (6-Phase Confirmation)

Before any code is written, here is a one-line summary confirming understanding of each phase:

| Phase | Summary |
|-------|---------|
| **1 — Context** | Build an internal Task Management Dashboard for QA engineers and PMs to monitor test runs and track task progress |
| **2 — Tech Stack** | Next.js 14 (App Router) + TypeScript (strict) + Tailwind CSS — no third-party UI libs, no Pages Router, no Redux |
| **3 — Requirements** | Header with live summary, 4 stat cards, filter tabs, search input, task cards with priority/checkbox/due date, empty state, loading skeleton |
| **4 — Constraints** | Functional components only, no `any` types, no external libraries, mock data only, one component per file, Tailwind only (no inline styles) |
| **5 — Output Format** | Folder tree → types file → mock data → components (dependency order) → page file → logic explanation |
| **6 — Design Brief** | Module 4.1 design brief (in `design-brief.md`) serves as the visual/UX source of truth for colors, typography, hierarchy, states, and accessibility |

---

## 1. Scope Definition

### What We ARE Building

A **single-page Task Management Dashboard** that allows QA engineers and project managers to:
- View task statistics at a glance (total, completed, pending, in-progress)
- Filter tasks by status (All / To Do / In Progress / Done)
- Search tasks by title in real time
- Mark tasks as complete via checkbox
- See priority levels at a glance (High / Medium / Low)
- Experience proper loading and empty states

### What We Are NOT Building (Out of Scope)

- ❌ Full e-commerce storefront (that is the broader QE360 vision — not this deliverable)
- ❌ API integration / backend (mock data only)
- ❌ Multi-page routing (single dashboard page)
- ❌ Authentication / user accounts
- ❌ CRUD modals for creating/editing tasks
- ❌ Persistent state (localStorage, database)

---

## 2. Tech Stack — Locked Versions

| Technology | Version | Role |
|------------|---------|------|
| **Next.js** | 14.x | Framework (App Router only) |
| **React** | 18.x | UI library (bundled with Next.js 14) |
| **TypeScript** | 5.x | Language (strict mode enabled in `tsconfig.json`) |
| **Tailwind CSS** | 3.x | Styling (utility classes only) |
| **Node.js** | 18.x+ | Runtime |

### Explicitly Banned

| ❌ Banned | Reason |
|-----------|--------|
| Pages Router | Legacy — App Router is the requirement |
| CSS Modules / styled-components | Tailwind only |
| Redux / Zustand / Jotai | Local React state only (`useState`, `useEffect`, `useMemo`) |
| shadcn/ui / MUI / Chakra / Ant Design | No third-party UI libraries |
| Axios / SWR / React Query | No API calls — mock data only |
| Class components | Functional components only |
| `any` type | All types must be explicit |
| Inline styles | Tailwind classes only |

---

## 3. Architecture & Folder Structure

```
src/
└── app/
    ├── layout.tsx              ← Root layout (html, body, font, metadata)
    ├── page.tsx                ← Dashboard page (assembles all components)
    ├── globals.css             ← Tailwind directives + custom CSS variables
    │
    ├── types/
    │   └── index.ts            ← All TypeScript interfaces & types
    │
    ├── data/
    │   └── mockTasks.ts        ← Mock task data array
    │
    └── components/
        ├── Header.tsx          ← Page title + live task summary
        ├── StatisticsCards.tsx  ← 4 stat cards (total, done, pending, in-progress)
        ├── FilterTabs.tsx      ← Status filter tabs (All / To Do / In Progress / Done)
        ├── SearchInput.tsx     ← Real-time search input
        ├── TaskCard.tsx        ← Individual task card (title, date, priority, checkbox)
        ├── TaskList.tsx        ← Container that maps filtered tasks to TaskCards
        ├── EmptyState.tsx      ← "No tasks found" message
        ├── SkeletonCard.tsx    ← Loading placeholder matching TaskCard shape
        └── LoadingSkeleton.tsx ← Container rendering multiple SkeletonCards
```

### Dependency Graph

```
page.tsx
  ├── Header
  ├── StatisticsCards
  ├── FilterTabs
  ├── SearchInput
  ├── LoadingSkeleton
  │   └── SkeletonCard
  ├── TaskList
  │   ├── TaskCard
  │   └── EmptyState
  └── data/mockTasks
```

> All state lives in `page.tsx` (lifted to the top). Components are stateless/presentational where possible, receiving data and callbacks via props.

---

## 4. TypeScript Interfaces

All types will be defined in `src/app/types/index.ts`:

```
Task
├── id: string
├── title: string
├── dueDate: string              ← ISO date string (formatted at render time)
├── priority: "high" | "medium" | "low"
├── status: "todo" | "in-progress" | "done"
└── completed: boolean

TaskStatus = "all" | "todo" | "in-progress" | "done"

StatCard
├── label: string
├── value: number
├── color: string                ← Tailwind color class
└── icon: string                 ← Emoji or text icon

FilterTabProps
├── tabs: TaskStatus[]
├── activeTab: TaskStatus
└── onTabChange: (tab: TaskStatus) → void

SearchInputProps
├── value: string
└── onChange: (value: string) → void

TaskCardProps
├── task: Task
└── onToggleComplete: (id: string) → void

EmptyStateProps
└── message: string
```

---

## 5. Component Specifications

### 5.1 — Header

| Property | Detail |
|----------|--------|
| **File** | `components/Header.tsx` |
| **Props** | `totalTasks: number`, `completedTasks: number` |
| **Renders** | H1 "Task Dashboard" + subtitle "12 tasks · 4 done" |
| **Visual** | Large bold title (H1, 28–32px, weight 700), muted subtitle (14px, slate-500) |
| **Accessibility** | Semantic `<header>` element, proper heading hierarchy |

### 5.2 — StatisticsCards

| Property | Detail |
|----------|--------|
| **File** | `components/StatisticsCards.tsx` |
| **Props** | `stats: StatCard[]` |
| **Renders** | 4 cards in a responsive grid (1-col mobile → 2-col tablet → 4-col desktop) |
| **Cards** | Total (indigo), Completed (emerald), Pending (amber), In Progress (blue) |
| **Visual** | Rounded card, subtle shadow, large number (24px bold), label below (14px muted) |
| **Design Brief Alignment** | Uses the color mapping: Primary `#4F46E5`, Success `#10B981`, Warning `#F59E0B`, Info blue |

### 5.3 — FilterTabs

| Property | Detail |
|----------|--------|
| **File** | `components/FilterTabs.tsx` |
| **Props** | `tabs`, `activeTab`, `onTabChange` |
| **Renders** | Horizontal tab bar: All \| To Do \| In Progress \| Done |
| **Behavior** | Click sets active tab; active tab has solid fill primary color, others are ghost/outline |
| **Visual** | Pill-shaped buttons, smooth transition on hover/active |
| **Accessibility** | `role="tablist"`, `role="tab"`, `aria-selected`, keyboard nav (arrow keys) |

### 5.4 — SearchInput

| Property | Detail |
|----------|--------|
| **File** | `components/SearchInput.tsx` |
| **Props** | `value`, `onChange` |
| **Renders** | Text input with search icon and placeholder "Search tasks..." |
| **Behavior** | Filters tasks in real time as user types; works alongside active filter tab |
| **Visual** | Rounded input, border, focus ring (primary color), search icon left-aligned |
| **Accessibility** | `aria-label="Search tasks"`, visible focus ring |
| **Design Brief Alignment** | Search is Priority #2 in visual hierarchy — prominent, with visible border/shadow |

### 5.5 — TaskCard

| Property | Detail |
|----------|--------|
| **File** | `components/TaskCard.tsx` |
| **Props** | `task`, `onToggleComplete` |
| **Renders** | Card with: checkbox, title, due date (formatted "Jun 12, 2025"), priority badge |
| **Behavior** | Checkbox toggles `completed`; title gets strikethrough + muted color when complete |
| **Priority Badge Colors** | High → red (`bg-red-100 text-red-700`), Medium → amber (`bg-amber-100 text-amber-700`), Low → green (`bg-green-100 text-green-700`) |
| **Visual** | Rounded card, subtle border, hover elevation, smooth transitions |
| **Accessibility** | Checkbox has `aria-label`, card is focusable, priority badge is readable |

### 5.6 — TaskList

| Property | Detail |
|----------|--------|
| **File** | `components/TaskList.tsx` |
| **Props** | `tasks: Task[]`, `onToggleComplete` |
| **Renders** | Maps tasks to `TaskCard` components; shows `EmptyState` if array is empty |
| **Layout** | Vertical stack with gap, responsive width |

### 5.7 — EmptyState

| Property | Detail |
|----------|--------|
| **File** | `components/EmptyState.tsx` |
| **Props** | `message: string` |
| **Renders** | Centered illustration/emoji + message text |
| **Visual** | Muted text, centered layout, friendly tone |
| **Design Brief Alignment** | Follows the empty state pattern from Phase 5: friendly message + illustration |

### 5.8 — SkeletonCard + LoadingSkeleton

| Property | Detail |
|----------|--------|
| **File** | `components/SkeletonCard.tsx` + `components/LoadingSkeleton.tsx` |
| **Props** | `SkeletonCard`: none. `LoadingSkeleton`: `count: number` |
| **Renders** | Pulsing gray placeholder cards matching TaskCard layout shape |
| **Behavior** | Shown for 1.5 seconds on initial page load, then replaced with real content |
| **Visual** | `animate-pulse` Tailwind class, rounded gray bars for title/date/badge |
| **Design Brief Alignment** | Matches "Skeleton cards (gray pulsing placeholders) matching card layout" from loading states spec |

---

## 6. State Management Plan

All state is managed in `page.tsx` using React hooks:

```
┌─────────────────────────────────────────────┐
│                  page.tsx                     │
│                                              │
│  State:                                      │
│  ├── tasks: Task[]         ← from mock data  │
│  ├── activeTab: TaskStatus ← "all"           │
│  ├── searchQuery: string   ← ""              │
│  └── isLoading: boolean    ← true            │
│                                              │
│  Derived (useMemo):                          │
│  ├── filteredTasks         ← tab + search    │
│  └── stats                 ← computed counts │
│                                              │
│  Effects (useEffect):                        │
│  └── setTimeout 1500ms → setIsLoading(false) │
│                                              │
│  Handlers:                                   │
│  ├── handleTabChange(tab)                    │
│  ├── handleSearchChange(query)               │
│  └── handleToggleComplete(id)                │
└─────────────────────────────────────────────┘
```

### Filtering Logic (Search + Tabs Combined)

```
filteredTasks = useMemo(() => {
  return tasks
    .filter(task => {
      // Step 1: Filter by tab
      if (activeTab === "all") return true;
      if (activeTab === "done") return task.completed;
      if (activeTab === "todo") return task.status === "todo" && !task.completed;
      if (activeTab === "in-progress") return task.status === "in-progress" && !task.completed;
    })
    .filter(task => {
      // Step 2: Filter by search (case-insensitive)
      return task.title.toLowerCase().includes(searchQuery.toLowerCase());
    });
}, [tasks, activeTab, searchQuery]);
```

### Task Completion Toggle

```
handleToggleComplete = (id: string) => {
  setTasks(prev => prev.map(task =>
    task.id === id
      ? { ...task, completed: !task.completed, status: task.completed ? "todo" : "done" }
      : task
  ));
};
```

### Loading Skeleton Lifecycle

```
1. Component mounts → isLoading = true
2. useEffect fires → setTimeout(1500ms)
3. After 1.5s → isLoading = false
4. Conditional render: isLoading ? <LoadingSkeleton /> : <TaskList />
```

---

## 7. Mock Data Specification

File: `src/app/data/mockTasks.ts`

Provide **12 tasks** covering all status/priority combinations:

| # | Title | Due Date | Priority | Status |
|---|-------|----------|----------|--------|
| 1 | Write unit tests for auth module | 2025-06-12 | high | todo |
| 2 | Fix login page redirect bug | 2025-06-08 | high | in-progress |
| 3 | Update API documentation | 2025-06-15 | medium | todo |
| 4 | Review PR #247 — cart refactor | 2025-06-10 | medium | done |
| 5 | Set up CI/CD pipeline for staging | 2025-06-20 | high | todo |
| 6 | Design system color audit | 2025-06-18 | low | in-progress |
| 7 | Optimize product image loading | 2025-06-22 | medium | todo |
| 8 | Write E2E tests for checkout flow | 2025-06-14 | high | in-progress |
| 9 | Refactor search component | 2025-06-25 | low | todo |
| 10 | Deploy v2.1 hotfix to production | 2025-06-05 | high | done |
| 11 | Update onboarding documentation | 2025-06-30 | low | todo |
| 12 | Performance benchmark report | 2025-06-28 | medium | done |

This gives us: **5 todo**, **3 in-progress**, **3 done** (1 already completed) = **12 total**

---

## 8. Visual Design Tokens (Tailwind Mapping)

Aligned with the design brief's color mapping and typography scale:

### Colors (Design Brief → Tailwind)

| Role | Design Brief | Tailwind Class |
|------|-------------|----------------|
| Primary | `#4F46E5` (indigo) | `bg-indigo-600`, `text-indigo-600` |
| Accent | `#F97316` (orange) | `bg-orange-500`, `text-orange-500` |
| Success | `#10B981` (emerald) | `bg-emerald-500`, `text-emerald-500` |
| Warning | `#F59E0B` (amber) | `bg-amber-500`, `text-amber-500` |
| Error | `#EF4444` (red) | `bg-red-500`, `text-red-500` |
| Neutral bg | `#F8FAFC` (slate-50) | `bg-slate-50` |
| Neutral text | `#0F172A` (slate-900) | `text-slate-900` |
| Muted text | `#64748B` (slate-500) | `text-slate-500` |

### Typography

| Level | Tailwind Classes |
|-------|-----------------|
| H1 (Page Title) | `text-2xl md:text-3xl font-bold text-slate-900` |
| H2 (Section) | `text-xl font-semibold text-slate-800` |
| H3 (Card Title) | `text-lg font-semibold text-slate-800` |
| Body | `text-sm md:text-base text-slate-700` |
| Caption | `text-xs text-slate-500` |
| Stat Number | `text-2xl md:text-3xl font-bold` |

### Spacing & Layout

| Element | Classes |
|---------|---------|
| Page padding | `px-4 md:px-6 lg:px-8 py-6` |
| Card padding | `p-4 md:p-5` |
| Card radius | `rounded-xl` |
| Card shadow | `shadow-sm hover:shadow-md transition-shadow` |
| Grid gap | `gap-4 md:gap-6` |
| Stack gap | `space-y-4` |

---

## 9. Responsive Breakpoints

| Breakpoint | Tailwind Prefix | Layout Changes |
|------------|----------------|----------------|
| **<640px (Mobile)** | default | Single column stat cards, full-width task cards, stacked filter tabs |
| **≥640px (sm)** | `sm:` | 2-column stat cards |
| **≥768px (md)** | `md:` | Larger text, wider spacing |
| **≥1024px (lg)** | `lg:` | 4-column stat cards, max-width container |
| **≥1280px (xl)** | `xl:` | Max-width 1280px centered |

---

## 10. Accessibility Checklist (Dashboard-Specific)

- [ ] `<header>` wraps the Header component
- [ ] `<main>` wraps the dashboard content
- [ ] Single `<h1>` for "Task Dashboard"
- [ ] Filter tabs use `role="tablist"` / `role="tab"` / `aria-selected`
- [ ] Search input has `aria-label="Search tasks"`
- [ ] Task checkboxes have `aria-label="Mark [task title] as complete"`
- [ ] Priority badges have accessible text (not color-only)
- [ ] All focus states have visible rings (`focus:ring-2 focus:ring-indigo-500`)
- [ ] Keyboard navigation works through all interactive elements
- [ ] Color contrast ≥ 4.5:1 for all text
- [ ] Skeleton loading uses `aria-busy="true"` and `aria-live="polite"`

---

## 11. Implementation Order

Execute components in this exact dependency order:

```
Step 1 → Project scaffolding (Next.js 14 + Tailwind + TypeScript)
Step 2 → types/index.ts (all interfaces)
Step 3 → data/mockTasks.ts (mock data)
Step 4 → components/SkeletonCard.tsx (no dependencies)
Step 5 → components/LoadingSkeleton.tsx (depends on SkeletonCard)
Step 6 → components/EmptyState.tsx (no dependencies)
Step 7 → components/Header.tsx (no dependencies)
Step 8 → components/StatisticsCards.tsx (no dependencies)
Step 9 → components/FilterTabs.tsx (no dependencies)
Step 10 → components/SearchInput.tsx (no dependencies)
Step 11 → components/TaskCard.tsx (depends on types)
Step 12 → components/TaskList.tsx (depends on TaskCard, EmptyState)
Step 13 → app/page.tsx (assembles everything)
Step 14 → app/globals.css (Tailwind directives + custom vars)
Step 15 → app/layout.tsx (root layout with metadata + font)
```

---

## 12. Quality Gates (Before Declaring "Done")

### Functional Requirements

- [ ] All 4 stat cards show correct counts
- [ ] Stat cards update dynamically when tasks are toggled complete
- [ ] "All" tab shows all 12 tasks
- [ ] "To Do" tab shows only uncompleted todo tasks
- [ ] "In Progress" tab shows only in-progress tasks
- [ ] "Done" tab shows only completed tasks
- [ ] Search filters by title in real time
- [ ] Search + tab filter work simultaneously (AND logic)
- [ ] Clicking checkbox toggles task completion
- [ ] Completed tasks show strikethrough title
- [ ] Completed tasks show muted/dimmed styling
- [ ] Empty state appears when no tasks match filter + search
- [ ] Loading skeleton shows for 1.5s on first load
- [ ] Skeleton matches TaskCard shape/layout

### Visual Requirements

- [ ] Stat cards use correct color coding (indigo, emerald, amber, blue)
- [ ] Priority badges are color-coded (red = high, amber = medium, green = low)
- [ ] Active filter tab is visually distinct (solid fill)
- [ ] Hover effects on cards and buttons
- [ ] Smooth transitions on all interactive elements
- [ ] Responsive at mobile (<640px), tablet (768px), desktop (1024px+)
- [ ] Typography follows the scale from the design brief

### Code Quality

- [ ] Zero `any` types in the codebase
- [ ] Every component in its own file
- [ ] Comment block above every major section
- [ ] All props have explicit TypeScript interfaces
- [ ] No inline styles — Tailwind only
- [ ] No class components — functional only
- [ ] No external libraries beyond Next.js + Tailwind

---

## 13. Design Brief Cross-Reference

How this dashboard aligns with the Module 4.1 design brief:

| Design Brief Element | Dashboard Implementation |
|---------------------|-------------------------|
| **Color Mapping** (Phase 4) | Stat cards use Primary (indigo), Success (emerald), Warning (amber); priority badges use Error (red), Warning (amber), Success (green) |
| **Typography Scale** (Phase 4) | H1 for title, H3 for card titles, Body for descriptions, Caption for dates |
| **Loading States** (Phase 5) | Skeleton cards with `animate-pulse`, matching real card shape |
| **Empty States** (Phase 5) | Custom message + emoji when no results match |
| **Accessibility** (Phase 5) | ARIA labels, keyboard nav, focus rings, semantic HTML, color contrast |
| **Mobile-First** (Phase 5) | Responsive grid: 1-col → 2-col → 4-col stat cards; full-width on mobile |
| **Design Principles** | Speed over decoration (no gratuitous animation), Consistent feedback (toggle responds instantly) |

---

## 14. Risk & Edge Cases

| Risk | Mitigation |
|------|-----------|
| Tailwind version mismatch | Lock to v3.x in `package.json` |
| `"use client"` directive missing | `page.tsx` uses hooks → must be a Client Component |
| TypeScript strict mode not enabled | Verify `"strict": true` in `tsconfig.json` |
| Date formatting inconsistency | Use a helper function with `Intl.DateTimeFormat` — no external date library |
| Filter + search returns 0 results | EmptyState component handles this gracefully |
| All tasks marked complete | Stats should show 12/12 done; "To Do" and "In Progress" tabs show empty state |
| Long task titles | CSS truncation with `truncate` or `line-clamp-2` |

---

## Next Steps

> ⏸️ **This plan is complete. No code has been written.**  
> When you say "go", I will implement all 15 steps in the exact order specified above, outputting each file with full comments and TypeScript types.
