# Story 1.4: Configure Zustand State Management

Status: done

<!-- Note: Validation is optional. Run validate-create-story for quality check before dev-story. -->

## Story

As a **developer**,
I want to set up Zustand stores for cart and UI state management,
so that global state (cart, drawer visibility, story navigation) is available across components without prop drilling.

## Acceptance Criteria

1. **Given** the application needs global state for cart and UI
2. **When** I install `zustand` and create store files in `src/store/` directory
3. **Then** `src/store/useCartStore.ts` is created with state: `items` (array of product objects), `addToCart`, `removeFromCart`, `clearCart` actions
4. **And** `src/store/useUIStore.ts` is created with state: `isCartDrawerOpen`, `isCheckoutDrawerOpen`, `toggleCartDrawer`, `toggleCheckoutDrawer` actions
5. **And** both stores follow the **selector pattern** for optimal re-renders (as per Architecture)
6. **And** a test component can successfully read from and update both stores
7. **And** state persists correctly during component re-renders

## Tasks / Subtasks

- [x] Dependency Setup
  - [x] Install `zustand`
- [x] Cart Store Implementation
  - [x] Create `src/store/useCartStore.ts`
  - [x] Define types for Cart Item and Store
  - [x] Implement actions: `addItem`, `removeItem`, `clear`
- [x] UI Store Implementation
  - [x] Create `src/store/useUIStore.ts`
  - [x] Implement visibility toggles for drawers
- [x] Verification
  - [x] Create a test component to validate state changes and selectors (`app/[locale]/test-zustand/page.tsx`)

## Dev Notes

- **Architecture Compliance:**
  - Pattern: "Feature-First" but global stores centralized in `src/store/`.
  - Pattern: Use selectors (`useCartStore((state) => state.items)`) instead of full state extraction.
- **Naming Conventions:**
  - Hook names should start with `use`.
  - Files should use camelCase.

### References

- [Source: epics.md#Story 1.4]
- [Source: architecture.md#Global State Management]

## Dev Agent Record

### Agent Model Used
Antigravity

### Debug Log References
- `zustand` installed via pnpm.
- Stores created in `src/store/`.
- Persistence enabled for `useCartStore`.

### Completion Notes List
- UI Store manages cart, checkout, and mobile menu visibility.
- Cart Store manages granular items (variant-level) with persistence.
- Selector pattern followed to minimize re-renders.

### File List
- src/store/useCartStore.ts
- src/store/useUIStore.ts
- src/app/[locale]/test-zustand/page.tsx
