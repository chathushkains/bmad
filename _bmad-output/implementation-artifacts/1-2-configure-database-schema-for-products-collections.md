# Story 1.2: Configure Database Schema for Products & Collections

Status: done

<!-- Note: Validation is optional. Run validate-create-story for quality check before dev-story. -->

## Story

As a **developer**,
I want to define the Prisma schema for Products, Collections, and Stories,
so that the database structure supports the immersive Story Stream e-commerce model.

## Acceptance Criteria

1. **Given** the ChadNext project is initialized with Prisma
2. **When** I define the schema in `prisma/schema.prisma`
3. **Then** the schema includes a `Product` model with a relationship to `ProductVariant` for granular inventory tracking
4. **And** the schema includes a `Collection` model with fields: `id`, `name`, `slug` (unique), `publishedAt` (DateTime, optional), `isPublished` (Boolean)
5. **And** the schema includes a `Story` model with performance indices on `collectionId` and `order`
6. **And** relationships are defined: `Collection` has many `Stories`, `Product` has many `Stories`, `Product` has many `ProductVariants`
7. **And** running `pnpm prisma migrate dev` creates the database tables successfully (Applied: `optimize_models_and_indices`)
8. **And** secrets in `docker-compose.yml` are hardened using environment variables

## Tasks / Subtasks

- [x] Define Prisma Models (AC: 3, 4, 5, 6)
  - [x] Add `Product` model to `schema.prisma`
  - [x] Add `Collection` model to `schema.prisma`
  - [x] Add `Story` model to `schema.prisma`
  - [x] Configure relations (`@relation`)
- [x] Database Migration (AC: 7, 8)
  - [x] Run `pnpm prisma migrate dev --name init_store_schema`
  - [x] Verify schema in Prisma Studio (Verified via psql \dt)
  - [x] Validate field types (Decimal for price, etc.)

## Dev Notes

- **Architecture Compliance:**
  - Database: PostgreSQL via Prisma.
  - Pattern: "Feature-First" implies that eventually we might move some logic, but the schema remains central in `prisma/`.
- **Naming Conventions:**
  - Models should be PascalCase and singular.
  - Fields should be camelCase.
- **Reference Types:**
  - `price` should be `Decimal` to avoid floating point issues.
  - `sizes` and `images` can be `String[]` for simplicity in the initial drop.

### Project Structure Notes

- Models live in `prisma/schema.prisma`.
- No changes to `app/` are required for this story, only the schema and migrations.

### References

- [Source: epics.md#Story 1.2]
- [Source: architecture.md#Data Architecture]
- [Source: ux-design-specification.md#5.1 The 30-Second Cop]

## Dev Agent Record

### Agent Model Used
Antigravity

### Debug Log References
- Successfully created `docker-compose.yml` with port 5435 mapping.
- Updated `.env` with `postgresql://postgres:Chatretro123!@localhost:5435/clothing_store`.
- Migration `init_store_schema` applied successfully.

### Completion Notes List
- Models `Product`, `Collection`, `Story`, and `ProductVariant` correctly implemented.
- Granular inventory tracking enabled via `ProductVariant`.
- Performance indices added to `Story` model for high-traffic feeds.
- Docker configuration hardened with variable-based secrets.
- Two migrations applied: `init_store_schema` and `optimize_models_and_indices`.

### File List
- prisma/schema.prisma
- docker-compose.yml
- .env
