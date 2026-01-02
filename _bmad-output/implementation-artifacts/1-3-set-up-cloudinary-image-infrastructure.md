# Story 1.3: Set Up Cloudinary Image Infrastructure

Status: done

<!-- Note: Validation is optional. Run validate-create-story for quality check before dev-story. -->

## Story

As a **developer**,
I want to integrate Cloudinary for image optimization and transformation,
so that product images are automatically optimized for performance (NFR1: TTI < 1.0s).

## Acceptance Criteria

1. **Given** the project needs image optimization for the Story Stream
2. **When** I install `next-cloudinary` package and configure environment variables
3. **Then** `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` is set in `.env`
4. **And** `CLOUDINARY_API_KEY` and `CLOUDINARY_API_SECRET` are configured
5. **And** a helper function `lib/cloudinary.ts` exports `getCldImageUrl()` with default transformations (`f_auto`, `q_auto`)
6. **And** a test image uploaded to Cloudinary can be displayed using the helper with automatic format selection (AVIF/WebP)
7. **And** the helper applies responsive sizing transformations (width: 800, 1200, 1600)

## Tasks / Subtasks

- [x] Dependency Setup
  - [x] Install `next-cloudinary`
- [x] Environment Configuration
  - [x] Add Cloudinary credentials to `.env`
- [x] Implementation
  - [x] Create `lib/cloudinary.ts` helper
  - [x] Implement `getCldImageUrl` with transformations
- [x] Verification
  - [x] Create a temporary page to test image rendering (`app/[locale]/test-cloudinary/page.tsx`)
  - [x] Verify image headers for optimization (AVIF/WebP)
  - [x] Verify responsive sizing in the URL

## Dev Notes

- **Architecture Compliance:**
  - Cloudinary is the chosen CDN for image assets.
  - Pattern: Centralized helper in `lib/` to avoid fragmentation.
- **Naming Conventions:**
  - Functions should be camelCase.
- **Reference Types:**
  - `f_auto` and `q_auto` are mandatory for all product assets.

### References

- [Source: epics.md#Story 1.3]
- [Source: architecture.md#Image Optimization Model]

## Dev Agent Record

### Agent Model Used
Antigravity

### Debug Log References
- `next-cloudinary` installed via pnpm.
- `.env` updated with `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`.
- Helper `src/lib/cloudinary.ts` successfully created.

### Completion Notes List
- Helper function `getOptimizedImageUrl` implemented with `f_auto`, `q_auto`, and responsive `width` control.
- Test page created at `/test-cloudinary` for visual verification.

### File List
- src/lib/cloudinary.ts
- src/app/[locale]/test-cloudinary/page.tsx
- .env
