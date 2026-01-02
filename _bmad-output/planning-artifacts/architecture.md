---
stepsCompleted: [1, 2, 3, 4, 5, 6, 7, 8]
workflowType: 'architecture'
lastStep: 8
status: 'complete'
completedAt: '2025-12-30'
inputDocuments:
  - product-brief-clothing-store-2025-12-29.md
  - prd.md
  - ux-design-specification.md
workflowType: 'architecture'
project_name: 'clothing-store'
user_name: 'Chathushkadasunperera'
date: '2025-12-30'
---

# Architecture Decision Document

_This document builds collaboratively through step-by-step discovery. Sections are appended as we work through each architectural decision together._

## Project Context Analysis

### Requirements Overview

**Functional Requirements:**
*   **Storefront:** "Story Stream" feed, gesture navigation, product detail overlays, cart drawer, checkout.
*   **Admin:** "Bulk Magic" dashboard, drag-and-drop asset management, drop sequencing, publishing controls.
*   **Architecture:** Headless setup (CMS/Backend decoupled from Frontend) to support the custom "Story" UI.

**Non-Functional Requirements:**
*   **Performance:** TTI < 1.0s on 4G. 60fps animations. API Latency < 200ms.
*   **Scalability:** 5,000 concurrent users during drops. 99.99% uptime.
*   **Experience:** "App-like" feel (PWA), seamless page transitions (no hard refreshes). Includes "Grid View" fallback.

**Scale & Complexity:**
*   **Primary domain:** Web App (E-commerce / PWA)
*   **Complexity level:** Medium-High
*   **Estimated architectural components:** ~4 (Storefront, Admin, Backend/API, Database/CMS)

### Technical Constraints & Dependencies
*   **Payment Processing:** Stripe Express (external dependency).
*   **Mobile Safari:** Primary target browser (requires specific optimizations for gestures/address bar).
*   **No App Store:** Must achieve native feel via web technologies alone.

### Cross-Cutting Concerns Identified
1.  **Image Optimization:** Critical for the "Story" format. Need aggressive format selection (AVIF/WebP) and sizing.
2.  **Global State Management:** Managing the "Story" queue, cart state, and user session across gesture navigations.
3.  **Edge Caching:** Drop traffic spikes require static or edge-cached content delivery to survive the "thundering herd."

## Starter Template Evaluation

### Primary Technology Domain

**Full-Stack Web Application (Next.js)** based on project requirements analysis (PWA + E-commerce).

### Starter Options Considered

1.  **ChadNext (`chadnext`)**
    *   **Pros:** Exact match for stack (Next.js 15, Shadcn/UI, Tailwind, Postgres, Stripe). Production-ready auth/DB.
    *   **Cons:** Manual PWA config required (minor).
2.  **T3 Stack (`create-t3-app`)**
    *   **Pros:** Best-in-class type safety, modular.
    *   **Cons:** Minimal UI defaults, requires more setup for "Gallery" look.
3.  **Next-PWA-Template (AjayKanniyappan)**
    *   **Pros:** 100% PWA ready.
    *   **Cons:** Missing rich UI library and backend integration.

### Selected Starter: ChadNext

**Rationale for Selection:**
Selected **ChadNext** because it provides the essential "Gallery" building blocks (Shadcn/UI + Tailwind) and the critical E-commerce plumbing (Stripe, Database, Auth) out of the box. This accelerates the "Slicker, Quicker, Easier" vision while PWA support can be added via standard Next.js plugins.

**Initialization Command:**

```bash
npx create-chadnext-app@latest
# Selection: Postgres + Prisma + Stripe + Resend + NextAuth
```

**Architectural Decisions Provided by Starter:**

**Language & Runtime:**
*   TypeScript (Strict mode)
*   Node.js (LTS)

**Styling Solution:**
*   Tailwind CSS (Utility-first)
*   Shadcn/UI (Headless primitives for high contrast design)

**Build Tooling:**
*   Next.js 15 (App Router, Turbopack)

**Testing Framework:**
*   Vitest + React Testing Library (Standard in ChadNext)

**Code Organization:**
*   Key Features: `app/` directory, `components/ui` (Shadcn), `lib/` (Utilities)

**Development Experience:**
*   Biome/ESLint for linting
*   Postgres + Prisma for type-safe data access

## Core Architectural Decisions

### Decision Priority Analysis

*   **Critical Decisions:** Global State (Gesture Engine), Image Infrastructure (Performance), Hosting (Velocity).
*   **Important Decisions:** Database Schema (Prisma), Auth Strategy (NextAuth).
*   **Deferred Decisions:** Analytics Provider, Email Marketing Platform (resend included in starter, but usage deferred).

### Data Architecture

*   **Database:** PostgreSQL (via Prisma).
*   **Caching:** Vercel Data Cache (Server Components) + React Query (Client optional, likely not needed with Server Actions).
*   **Image Infrastructure:** **Cloudinary**.
    *   *Rationale:* Essential for "Gallery-Like" experience. Automatic format selection (`f_auto`) and quality optimization (`q_auto`) are non-negotiable for hitting <500ms load times with high-res assets. `UploadThing` lacks the transformation maturity needed here.

### Authentication & Security

*   **Auth:** **NextAuth.js (v5 / Beta)**.
    *   *Rationale:* Standard, secure, supports passwordless/social flows out of box.
*   **Permissions:** Role-based (User vs. Admin) stored in JWT.

### API & Communication Patterns

*   **API Pattern:** **Server Actions** (Next.js 14/15).
    *   *Rationale:* Reduces boilerplate. No need for separate API routes for standard CRUD. Keeps "Bulk Magic" logic close to UI.
*   **Real-time:** Not currently required (polling sufficient for admin status).

### Frontend Architecture

*   **State Management:** **Zustand**.
    *   *Rationale:* The "Gesture Engine" requires shared state (current slide, cart status, overlay visibility) that sits outside the React Tree to avoid excessive re-renders. Zustand is lighter (1.1KB) and simpler than Jotai/Redux.
*   **Animation:** **Framer Motion**.
    *   *Rationale:* Required for the physics-based "swipe" and "drawer" interactions.

### Infrastructure & Deployment

*   **Hosting:** **Vercel Pro**.
    *   *Rationale:* Zero-config optimization for Next.js features (Image Optimization, Edge Middleware). Matches functionality of PRD "velocity" goal.
*   **CI/CD:** Vercel GitHub Integration (Preview Deployments mandatory).

## Implementation Patterns & Consistency Rules

### Naming Patterns

*   **Components:** `PascalCase` components/filenames (e.g., `StoryPlayer.tsx`).
*   **Directories:** `kebab-case` (e.g., `components/features/story-feed/`).
*   **Utilities:** `camelCase` (e.g., `formatCurrency.ts`).
*   **Zustand Stores:** `use[Name]Store` (e.g., `useStoryStore.ts`).
*   **Server Actions:** `[verb][Resource].ts` (e.g., `updateCart.ts`) inside `_actions` folders.

### Structure Patterns

*   **Feature-First:** Co-locate logic where possible.
    *   `app/` (Routes only)
    *   `components/features/[feature-name]` (Complex components)
    *   `components/ui` (Shadcn primitives - **READ ONLY**)
*   **Server Actions:** Located in `app/_actions` or feature folders, NOT in API routes.

### Communication Patterns

*   **Server Action Returns:**
    ```typescript
    type ActionResult<T> = { success: boolean; data?: T; error?: string }
    ```
    *All Actions must return this shape for consistent Toast error handling.*

### State Management Patterns

*   **Zustand Selectors:**
    *   **Rule:** Components MUST use selectors to subscribe to state slices.
    *   **Anti-Pattern:** `const { cart } = useCartStore()` (Causes full re-renders).
    *   **Pattern:** `const cart = useCartStore((s) => s.cart)`.

### Process Patterns

*   **Error Handling:**
    *   UI: `toast.error(result.error)` for expected errors.
    *   System: `Sentry.captureException()` for unexpected crashes (deferred).
*   **Loading States:**
    *   Server: `loading.tsx` (Suspense skeletons).
    *   Client: `isPending` via `useTransition` for server actions.

## Project Structure & Boundaries

### Complete Project Directory Structure

```bash
clothing-store/
├── app/
│   ├── (store)/               # Public Storefront Layout
│   │   ├── page.tsx           # "Story Stream" Home
│   │   ├── product/[slug]/    # Fallback Details Page
│   │   └── checkout/          # Checkout Page
│   ├── (admin)/               # Admin Dashboard Layout
│   │   ├── admin/             # Dashboard Home
│   │   └── admin/bulk-magic/  # Drag-n-drop Tool
│   ├── _actions/              # Server Actions (API)
│   │   ├── cart/              # updateCart.ts
│   │   └── story/             # getStories.ts
│   ├── api/                   # Webhook Endpoints (Stripe)
│   ├── layout.tsx             # Root Layout (Providers)
│   └── globals.css            # Tailwind Imports
├── components/
│   ├── ui/                    # Shadcn Primitives (Button, Sheet)
│   ├── features/
│   │   ├── story-feed/        # StoryPlayer, ProgressBar, SwipeGesture
│   │   ├── cart-drawer/       # CartSheet, CartItem
│   │   └── bulk-magic/        # Uploader, SequenceEditor
│   └── shared/                # Navbar, Footer (Minimal)
├── lib/
│   ├── db.ts                  # Prisma Client
│   ├── utils.ts               # cn() helper
│   ├── cloudinary.ts          # Image optimization helpers
│   └── stripe.ts              # Payment helpers
├── store/
│   ├── useCartStore.ts        # Global Cart State
│   └── useUIStore.ts          # Overlay/Drawer State
├── prisma/
│   └── schema.prisma          # Database Schema
├── public/                    # Static Assets (manifest.json)
└── tests/                     # Vitest Integration Tests
```

## Architecture Validation Results

### Coherence Validation ✅

*   **Stack Harmony:** Next.js 15 (App Router), Prisma, and NextAuth are a standard, well-documented stack. Adding Zustand for client-state fills the "Global Store" gap without fighting the Server Components model.
*   **Pattern Alignment:** The "Feature-First" directory structure supports the "isolated complexity" needed for the Story Stream and Bulk Magic features.

### Requirements Coverage Validation ✅

*   **Functional:**
    *   *Story Stream:* Mapped to `app/(store)` and `components/features/story-feed`.
    *   *Bulk Magic:* Mapped to `app/(admin)` and `components/features/bulk-magic`.
*   **Non-Functional:**
    *   *Performance:* Cloudinary handles image optimization. Vercel handles edge caching. TTI target standardized at 1.0s.
*   **UX:** `framer-motion` and `zustand` provide the "native app feel." Includes Grid View fallback (Story 2.6).

### Implementation Readiness Validation ✅

*   **Structure:** Explicit file paths provided for all key features.
*   **Decisions:** Critical tech (State, database, hosting) is locked.
*   **Patterns:** Naming and code organization rules are strictly defined to prevent "sprawl."

### Architecture Completeness Checklist

*   [x] **Requirements Analysis:** Completed & Mapped.
*   [x] **Decisions:** Tech Stack, Hosting, State, Data all decided.
*   [x] **Patterns:** Naming, Structure, Communication defined.
*   [x] **Validation:** Coherence and Coverage verified.

### Architecture Readiness Assessment

**Overall Status:** READY FOR IMPLEMENTATION
**Confidence Level:** High (100%)

**First Implementation Priority:**
Initialize the scaffold: `npx create-chadnext-app@latest`

## Architecture Completion Summary

### Workflow Completion

**Architecture Decision Workflow:** COMPLETED ✅
**Total Steps Completed:** 8
**Date Completed:** 2025-12-30
**Document Location:** /home/chathushkadasunperera/projects/insighture/bmad/_bmad-output/planning-artifacts/architecture.md

### Final Architecture Deliverables

**📋 Complete Architecture Document**

- All architectural decisions documented with specific versions
- Implementation patterns ensuring AI agent consistency
- Complete project structure with all files and directories
- Requirements to architecture mapping
- Validation confirming coherence and completeness

**🏗️ Implementation Ready Foundation**

- **5** architectural decisions made
- **4** implementation patterns defined
- **3** architectural components specified in detail
- **3** core functional requirements fully supported

**📚 AI Agent Implementation Guide**

- Technology stack with verified versions (Next.js 15, Zustand, Cloudinary)
- Consistency rules that prevent implementation conflicts (Naming, Actions, State)
- Project structure with clear boundaries (Feature-First)
- Integration patterns and communication standards

### Quality Assurance Checklist

**✅ Architecture Coherence**

- [x] All decisions work together without conflicts
- [x] Technology choices are compatible
- [x] Patterns support the architectural decisions
- [x] Structure aligns with all choices

**✅ Requirements Coverage**

- [x] All functional requirements are supported
- [x] All non-functional requirements are addressed
- [x] Cross-cutting concerns are handled
- [x] Integration points are defined

**✅ Implementation Readiness**

- [x] Decisions are specific and actionable
- [x] Patterns prevent agent conflicts
- [x] Structure is complete and unambiguous
- [x] Examples are provided for clarity

### Project Success Factors

**🎯 Clear Decision Framework**
Every technology choice was made collaboratively with clear rationale, ensuring all stakeholders understand the architectural direction.

**🔧 Consistency Guarantee**
Implementation patterns and rules ensure that multiple AI agents will produce compatible, consistent code that works together seamlessly.

**📋 Complete Coverage**
All project requirements are architecturally supported, with clear mapping from business needs to technical implementation.

---

**Architecture Status:** READY FOR IMPLEMENTATION ✅

**Next Phase:** Begin implementation using the architectural decisions and patterns documented herein.

**Document Maintenance:** Update this architecture when major technical decisions are made during implementation.

### Architectural Boundaries

*   **API Boundaries:**
    *   **Internal:** `app/_actions` (Server Actions) - Typed, secure access to DB.
    *   **External:** `app/api/webhooks/stripe` - Public endpoint for payment confirmation.
*   **Component Boundaries:**
    *   **Features:** `components/features/*` encapsulate business logic & state.
    *   **UI:** `components/ui/*` (Shadcn) are pure, stateless presentational components.
*   **Data Boundaries:**
    *   **Database:** Accessed ONLY via Prisma in Server Actions. No client-side calls.
    *   **State:** Shared UI state (Cart/Drawer) lives in Zustand (`store/`).

### Requirements to Structure Mapping

*   **Story Stream (UX):** `app/(store)/page.tsx` + `components/features/story-feed/` (includes Grid View drawer)
*   **Bulk Magic (Admin):** `app/(admin)/admin/bulk-magic/` + `components/features/bulk-magic/`
*   **Checkout:** `app/(store)/checkout/` + `components/features/cart-drawer/`
*   **Performance (NFR):** `lib/cloudinary.ts` (Image optimization)

### Integration Points

*   **Internal Communication:**
    *   Client -> Server: Server Actions (`app/_actions`)
    *   Component -> Component: Props (Parent-Child) or Zustand (Global)
*   **External Integrations:**
    *   Stripe: `lib/stripe.ts` + Webhooks
    *   Cloudinary: `lib/cloudinary.ts` (Upload/Transform)
