---
project_name: 'clothing-store'
user_name: 'Chathushkadasunperera'
date: '2025-12-30'
sections_completed: ['technology_stack', 'implementation_rules', 'naming_conventions', 'architecture_patterns']
existing_patterns_found: 12
status: 'complete'
completedAt: '2025-12-30'
---

# Project Context for AI Agents

_This file contains critical rules and patterns that AI agents must follow when implementing code in this project. Focus on unobvious details that agents might otherwise miss._

---

## Technology Stack & Versions

**Core Framework:**
- Next.js 15 (App Router, Turbopack)
- TypeScript (Strict mode)
- Node.js (LTS)

**UI & Styling:**
- Tailwind CSS (Utility-first)
- Shadcn/UI (Headless primitives)
- Framer Motion (Animations)

**State & Data:**
- Zustand (Global state management)
- PostgreSQL + Prisma (Database & ORM)
- Server Actions (API layer)

**Infrastructure:**
- Vercel Pro (Hosting & Edge)
- Cloudinary (Image optimization)
- Stripe (Payments)
- NextAuth.js v5 (Authentication)

**Testing:**
- Vitest + React Testing Library

---

## Critical Implementation Rules

### 🚫 MANDATORY: Component Organization

**Rule:** Components MUST be organized by purpose, not type.

```
✅ CORRECT:
components/
  ├── ui/              # Shadcn primitives ONLY (READ-ONLY)
  ├── features/        # Business logic components
  │   ├── story-feed/
  │   ├── cart-drawer/
  │   └── bulk-magic/
  └── shared/          # Cross-feature utilities

❌ WRONG:
components/
  ├── buttons/
  ├── modals/
  └── forms/
```

**Rationale:** Prevents "component sprawl" and enforces feature isolation.

---

### 🚫 MANDATORY: Zustand Selector Pattern

**Rule:** Components MUST use selectors when subscribing to Zustand stores.

```typescript
// ❌ WRONG - Causes full re-renders on ANY store change
const { cart, isDrawerOpen } = useCartStore()

// ✅ CORRECT - Only re-renders when 'cart' changes
const cart = useCartStore((s) => s.cart)
const isDrawerOpen = useCartStore((s) => s.isDrawerOpen)
```

**Rationale:** Without selectors, components re-render on every store update, killing performance.

---

### 🚫 MANDATORY: Server Action Return Shape

**Rule:** ALL Server Actions MUST return this exact shape:

```typescript
type ActionResult<T> = { 
  success: boolean
  data?: T
  error?: string 
}

// ✅ CORRECT
export async function updateCart(item: CartItem): Promise<ActionResult<Cart>> {
  try {
    const cart = await db.cart.update(...)
    return { success: true, data: cart }
  } catch (e) {
    return { success: false, error: 'Failed to update cart' }
  }
}
```

**Rationale:** Consistent error handling across the app. UI can always check `result.success` and show `toast.error(result.error)`.

---

### 🚫 MANDATORY: Image Handling via Cloudinary

**Rule:** ALL user-uploaded images MUST go through Cloudinary.

```typescript
// ❌ WRONG - Direct Next.js Image component for user uploads
<Image src={userUploadedUrl} ... />

// ✅ CORRECT - Cloudinary transformation
import { getCldImageUrl } from 'next-cloudinary'

const optimizedUrl = getCldImageUrl({
  src: userUploadedUrl,
  width: 800,
  format: 'auto',  // f_auto (AVIF/WebP)
  quality: 'auto'  // q_auto
})
```

**Rationale:** Performance NFR requires <500ms load times. Cloudinary's automatic format selection is non-negotiable.

---

### 🚫 MANDATORY: Naming Conventions

**Components:** `PascalCase` files (e.g., `StoryPlayer.tsx`)
**Directories:** `kebab-case` (e.g., `story-feed/`)
**Utilities:** `camelCase` (e.g., `formatCurrency.ts`)
**Zustand Stores:** `use[Name]Store` (e.g., `useCartStore.ts`)
**Server Actions:** `[verb][Resource].ts` (e.g., `updateCart.ts`)

---

### 🚫 MANDATORY: Server Actions Location

**Rule:** Server Actions MUST be in `app/_actions` or co-located feature folders. NEVER in `app/api/route.ts`.

```
✅ CORRECT:
app/_actions/cart/updateCart.ts
app/(store)/_actions/checkout.ts

❌ WRONG:
app/api/cart/route.ts  # Only for webhooks (Stripe)
```

**Rationale:** Server Actions are the primary API pattern. API routes are reserved for external webhooks only.

---

### ⚠️ IMPORTANT: Database Access

**Rule:** Database access ONLY via Prisma in Server Actions. NO client-side database calls.

```typescript
// ❌ WRONG - Client component calling Prisma
'use client'
import { db } from '@/lib/db'
const products = await db.product.findMany()

// ✅ CORRECT - Server Action
// app/_actions/products/getProducts.ts
'use server'
export async function getProducts() {
  const products = await db.product.findMany()
  return { success: true, data: products }
}
```

---

### ⚠️ IMPORTANT: Shadcn UI Components

**Rule:** `components/ui/*` files are READ-ONLY. Do NOT modify Shadcn primitives directly.

If you need custom behavior, create a wrapper in `components/features/` or `components/shared/`.

```typescript
// ❌ WRONG - Editing Shadcn Button
// components/ui/button.tsx
export function Button() {
  // Adding custom onClick logic here
}

// ✅ CORRECT - Wrapper component
// components/features/story-feed/StoryButton.tsx
import { Button } from '@/components/ui/button'
export function StoryButton() {
  return <Button onClick={handleStoryAction}>...</Button>
}
```
