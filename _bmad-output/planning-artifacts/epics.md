---
stepsCompleted: [1, 2, 3, 4]
inputDocuments:
  - prd.md
  - architecture.md
  - ux-design-specification.md
lastStep: 4
status: complete
completedAt: '2025-12-31'
---

# clothing-store - Epic Breakdown

## Overview

This document provides the complete epic and story breakdown for clothing-store, decomposing the requirements from the PRD, UX Design, and Architecture into implementable stories.

## Requirements Inventory

### Functional Requirements

**FR1:** Shoppers can view products as a full-screen, vertical "Story" sequence.

**FR2:** Shoppers can navigate stories via tap (next/prev) and swipe gestures.

**FR3:** Shoppers can view product details (Size, Price, Description) via a "Long Press" or "Details" overlay without leaving the story context.

**FR4:** Shoppers can add items to the cart directly from the Story view.

**FR5:** Shoppers can complete a purchase as a Guest (no account creation required).

**FR6:** Shoppers can pay using Digital Wallets (Apple Pay/Google Pay) via Stripe Express.

**FR7:** Shoppers receive an immediate SMS/Email order confirmation.

**FR8:** Admins can simple drag-and-drop a folder of raw images to upload a new collection.

**FR9:** Admins can re-order story slides using a drag-and-drop interface.

**FR10:** Admins can publish a sequenced collection to the live site with a single click.

**FR11:** Shoppers can "Share" a specific product story deep-link to social media.

**FR12:** Shoppers can sign up for "Next Drop" SMS notifications at the end of a story sequence.

### Non-Functional Requirements

**NFR1 (Load Time):** The "Story" interface must achieve a **Time to Interactive (TTI) of < 1.0 seconds** on 4G mobile networks.

**NFR2 (Smoothness):** All gesture animations (swipes) must maintain a consistent **60fps** (frames per second) with zero frame drops.

**NFR3 (API Latency):** Product detail requests must complete in **< 200ms**.

**NFR4 (Concurrency):** The system must support **5,000 concurrent users** during a 1-hour "drop" window with < 1% error rate.

**NFR5 (Availability):** 99.99% uptime is required during scheduled drop events.

**NFR6 (Payments):** All payment processing must be offloaded to Stripe (PCI-DSS Level 1); no card data stored on our servers.

**NFR7 (Sanitization):** All user inputs (SMS fields) must be sanitized to prevent injection attacks.

**NFR8 (Screen Readers):** All image-only story slides must have unique `aria-label` descriptions.

**NFR9 (Gesture Fallback):** All swipe interactions must have alternative tap-based navigation buttons visible.

### Additional Requirements

**Architecture Requirements:**

- **Starter Template:** ChadNext (`npx create-chadnext-app@latest`) with Postgres + Prisma + Stripe + Resend + NextAuth
- **State Management:** Zustand for global state (cart, UI overlays, story navigation)
- **Image Infrastructure:** Cloudinary for automatic format selection (f_auto) and quality optimization (q_auto)
- **Hosting:** Vercel Pro for edge caching and Next.js optimization
- **Animation Library:** Framer Motion for physics-based swipe interactions
- **Server Actions Pattern:** All API calls via Server Actions (not API routes), returning `{ success: boolean; data?: T; error?: string }`
- **Component Organization:** Feature-first structure (`components/features/story-feed/`, `components/features/bulk-magic/`)
- **Database Access:** Only via Prisma in Server Actions, no client-side database calls

**UX Requirements:**

- **Responsive Design:** Mobile-first PWA, 90% traffic on Mobile Safari (iOS)
- **Gesture Engine:** 1:1 finger physics with GPU-accelerated transitions
- **Progress Indicators:** Top-of-screen progress bars showing slide position (Instagram-style)
- **Accessibility:** Visible tap zones for all swipe actions, semantic labels for screen readers
- **Performance Perception:** Skeleton screens instead of spinners, instant feedback on all interactions
- **Contextual Checkout:** Checkout drawer slides over story view (user never leaves context)
- **Design System:** Tailwind CSS + Shadcn/UI (Radix primitives)
- **Motion Design:** Custom Framer Motion variants as part of design system

### FR Coverage Map

- **FR1:** Epic 2 - Shoppers view products as full-screen vertical "Story" sequence
- **FR2:** Epic 2 - Shoppers navigate stories via tap/swipe gestures (and Grid View fallback Story 2.6)
- **FR3:** Epic 2 - Shoppers view product details via long-press overlay
- **FR4:** Epic 2 - Shoppers add items to cart from Story view
- **FR5:** Epic 3 - Shoppers complete purchase as Guest
- **FR6:** Epic 3 - Shoppers pay using Apple Pay/Google Pay via Stripe
- **FR7:** Epic 3 - Shoppers receive immediate SMS/Email confirmation
- **FR8:** Epic 4 - Admins drag-and-drop raw images to upload collection
- **FR9:** Epic 4 - Admins re-order story slides via drag-and-drop
- **FR10:** Epic 4 - Admins publish collection with single click
- **FR11:** Epic 5 - Shoppers share product story deep-link to social media
- **FR12:** Epic 5 - Shoppers sign up for "Next Drop" SMS notifications

## Epic List

### Epic 1: Platform Foundation & Deployment
Establish the technical foundation with ChadNext starter, database schema, authentication, image infrastructure, and deployment pipeline so the platform is ready for feature development.
**FRs covered:** None directly (enables all future FRs)
**NFRs addressed:** NFR1, NFR3, NFR4, NFR5, NFR6 (via infrastructure choices)

### Epic 2: Immersive Story Shopping Experience
Shoppers can discover and browse products through a full-screen, gesture-driven "Story Stream" interface with smooth 60fps animations, tap/swipe navigation, and product detail overlays.
**FRs covered:** FR1, FR2, FR3, FR4
**NFRs addressed:** NFR2, NFR8, NFR9

### Epic 3: Frictionless Guest Checkout
Shoppers can complete purchases as guests using digital wallets (Apple Pay/Google Pay) via Stripe and receive immediate SMS/email order confirmations.
**FRs covered:** FR5, FR6, FR7
**NFRs addressed:** NFR6, NFR7

### Epic 4: Bulk Magic Admin Dashboard
Admins can rapidly launch new collections by drag-and-drop uploading raw images, sequencing story slides with a visual editor, and publishing to the live site with a single click.
**FRs covered:** FR8, FR9, FR10

### Epic 5: Social Engagement & Retention
Shoppers can share specific product stories via deep-links to social media and sign up for SMS notifications about upcoming drops at the end of story sequences.
**FRs covered:** FR11, FR12
**NFRs addressed:** NFR7

## Epic 1: Platform Foundation & Deployment

Establish the technical foundation with ChadNext starter, database schema, authentication, image infrastructure, and deployment pipeline so the platform is ready for feature development.

### Story 1.1: Initialize ChadNext Project

As a **developer**,
I want to initialize the project using the ChadNext starter template with all required dependencies,
So that the foundational tech stack (Next.js 15, Prisma, Stripe, NextAuth) is ready for feature development.

**Acceptance Criteria:**

**Given** I am starting a new greenfield project
**When** I run `npx create-chadnext-app@latest` with Postgres + Prisma + Stripe + Resend + NextAuth selections
**Then** the project is initialized with all dependencies installed
**And** the development server runs successfully on `localhost:3000`
**And** the project structure includes `app/`, `components/ui/`, `lib/`, and `prisma/` directories
**And** TypeScript strict mode is enabled in `tsconfig.json`
**And** Tailwind CSS and Shadcn/UI are configured and working
**And** PWA baseline is established (manifest.json, icon set, and service worker registration)

### Story 1.2: Configure Database Schema for Products & Collections

As a **developer**,
I want to define the Prisma schema for Products, Collections, and Stories,
So that the database structure supports the Story Stream e-commerce model.

**Acceptance Criteria:**

**Given** the ChadNext project is initialized with Prisma
**When** I define the schema in `prisma/schema.prisma`
**Then** the schema includes a `Product` model with fields: id, name, description, price, sizes (array), images (array), createdAt, updatedAt
**And** the schema includes a `Collection` model with fields: id, name, slug, publishedAt, isPublished, createdAt, updatedAt
**And** the schema includes a `Story` model with fields: id, productId, collectionId, imageUrl, order, createdAt
**And** relationships are defined: Collection hasMany Stories, Product hasMany Stories
**And** running `npx prisma migrate dev` creates the database tables successfully
**And** running `npx prisma studio` allows viewing the empty tables

### Story 1.3: Set Up Cloudinary Image Infrastructure

As a **developer**,
I want to integrate Cloudinary for image optimization and transformation,
So that product images are automatically optimized for performance (NFR1: TTI < 1.0s).

**Acceptance Criteria:**

**Given** the project needs image optimization for the Story Stream
**When** I install `next-cloudinary` package and configure environment variables
**Then** `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` is set in `.env.local`
**And** `CLOUDINARY_API_KEY` and `CLOUDINARY_API_SECRET` are configured
**And** a helper function `lib/cloudinary.ts` exports `getCldImageUrl()` with default transformations (f_auto, q_auto)
**And** a test image uploaded to Cloudinary can be displayed using the helper with automatic format selection (AVIF/WebP)
**And** the helper applies responsive sizing transformations (width: 800, 1200, 1600)

### Story 1.4: Configure Zustand State Management

As a **developer**,
I want to set up Zustand stores for cart and UI state management,
So that global state (cart, drawer visibility, story navigation) is available across components without prop drilling.

**Acceptance Criteria:**

**Given** the application needs global state for cart and UI
**When** I install `zustand` and create store files in `store/` directory
**Then** `store/useCartStore.ts` is created with state: cart (array), addToCart, removeFromCart, clearCart actions
**And** `store/useUIStore.ts` is created with state: isCartDrawerOpen, isCheckoutDrawerOpen, toggleCartDrawer, toggleCheckoutDrawer actions
**And** both stores follow the selector pattern for optimal re-renders
**And** a test component can successfully read from and update both stores
**And** state persists correctly during component re-renders

### Story 1.5: Deploy to Vercel Pro with Environment Variables

As a **developer**,
I want to deploy the foundational app to Vercel Pro with all environment variables configured,
So that the platform is accessible online and ready for feature development (NFR5: 99.99% uptime).

**Acceptance Criteria:**

**Given** the project is connected to a GitHub repository
**When** I deploy to Vercel Pro via GitHub integration
**Then** the deployment succeeds and the app is accessible at a Vercel URL
**And** all environment variables are configured in Vercel dashboard: `DATABASE_URL`, `NEXTAUTH_SECRET`, `NEXTAUTH_URL`, `CLOUDINARY_*`, `STRIPE_*`
**And** the database connection works in production (Vercel Postgres or external PostgreSQL)
**And** running `npx prisma migrate deploy` in Vercel applies migrations successfully
**And** the production build passes with zero errors
**And** Core Web Vitals show green metrics (LCP < 2.5s as baseline before optimization)
**And** automatic deployments are configured for the main branch

## Epic 2: Immersive Story Shopping Experience

Shoppers can discover and browse products through a full-screen, gesture-driven "Story Stream" interface with smooth 60fps animations, tap/swipe navigation, and product detail overlays.

### Story 2.1: Story Stream Layout & Navigation Shell

As a **shopper**,
I want to view products in a full-screen vertical story format,
So that I can browse the collection in an immersive, Instagram-like experience.

**Acceptance Criteria:**

**Given** I navigate to the storefront homepage
**When** the page loads
**Then** I see a full-screen (100vh) story player component displaying the first product image
**And** the story fills the entire viewport with no visible chrome (header/footer minimal or transparent)
**And** the layout is optimized for mobile (9:16 aspect ratio)
**And** the component uses Next.js Image with Cloudinary URLs for optimization
**And** visible tap zones (left/right arrows) are present as fallback navigation
**And** the story player is wrapped in a Suspense boundary with skeleton loader

### Story 2.2: Gesture Engine with Swipe & Tap Controls

As a **shopper**,
I want to navigate between product stories using swipe gestures and tap controls,
So that I can quickly browse the collection with familiar mobile interactions (NFR2: 60fps).

**Acceptance Criteria:**

**Given** I am viewing a product story
**When** I swipe up or tap the right arrow
**Then** the next product story slides in with a smooth 60fps animation using Framer Motion
**And** the transition uses GPU-accelerated transforms (translateY)
**And** the swipe gesture has 1:1 finger tracking (no lag)
**When** I swipe down or tap the left arrow
**Then** the previous product story slides in
**And** swiping at the first story does nothing (no bounce)
**And** swiping at the last story shows an "end of collection" card
**And** the current story index is stored in Zustand `useStoryStore`
**And** all animations maintain 60fps with zero frame drops (verified via Chrome DevTools Performance)

### Story 2.3: Product Detail Overlay with Long-Press

As a **shopper**,
I want to view product details (size, price, description) via a long-press or tap on a details button,
So that I can get information without leaving the immersive story context.

**Acceptance Criteria:**

**Given** I am viewing a product story
**When** I long-press (500ms) on the story image or tap a "Details" button
**Then** a semi-transparent overlay slides up from the bottom (Sheet component from Shadcn/UI)
**And** the overlay displays product name, price, available sizes, and description
**And** the overlay does not block the product image (max 50% height)
**When** I tap outside the overlay or swipe it down
**Then** the overlay dismisses with a smooth animation
**And** the story remains in the same position (no navigation)
**And** the overlay has proper aria-labels for screen readers (NFR8)

### Story 2.4: Add to Cart from Story View

As a **shopper**,
I want to add items to my cart directly from the story view,
So that I can purchase products without interrupting my browsing flow.

**Acceptance Criteria:**

**Given** I am viewing a product story with the details overlay open
**When** I select a size and tap "Add to Cart"
**Then** the product is added to the cart in Zustand `useCartStore`
**And** a toast notification confirms "Added to cart" with a checkmark animation
**And** the cart icon badge updates to show the new item count
**And** the overlay remains open (does not auto-dismiss)
**When** I tap "Add to Cart" without selecting a size
**Then** an error toast displays "Please select a size"
**And** the size selector highlights in red
**And** the cart state persists across story navigation

### Story 2.5: Progress Indicators & Accessibility

As a **shopper**,
I want to see my progress through the collection and have accessible navigation,
So that I know where I am and can navigate even without gestures (NFR8, NFR9).

**Acceptance Criteria:**

**Given** I am viewing the story stream
**When** a story is displayed
**Then** a progress bar appears at the top showing my position (e.g., "3 of 12")
**And** the progress bar uses small dots or lines (Instagram-style)
**And** the current story dot is highlighted
**And** all story images have unique `aria-label` descriptions (NFR8: "Black oversized tee, $45")
**And** tap zones (arrows) are always visible with minimum 44px touch target (NFR9)
**And** keyboard navigation works (arrow keys to navigate stories)
**And** screen readers announce story position ("Story 3 of 12: Black oversized tee")
**And** the component passes WCAG 2.1 AA accessibility audit

### Story 2.6: Traditional Grid View Fallback

As a **shopper**,
I want to access a traditional grid view of the collection,
So that I can quickly scan all items if I prefer not to use the story browsing interface.

**Acceptance Criteria:**

**Given** I am in the Story Stream interface
**When** I tap the "View All" or grid icon (visible fallback navigation)
**Then** a drawer or overlay opens displaying a 2-column grid of all products in the collection
**And** each grid item shows a product thumbnail, name, and price
**And** tapping a grid item closes the drawer and navigates the Story Stream to that specific story
**And** the grid view is accessible via keyboard and screen readers
**And** the transition between Story and Grid views is instantaneous (< 100ms)

## Epic 3: Frictionless Guest Checkout

Shoppers can complete purchases as guests using digital wallets (Apple Pay/Google Pay) via Stripe and receive immediate SMS/email order confirmations.

### Story 3.1: Cart Drawer with Item Management

As a **shopper**,
I want to view and manage items in my cart via a slide-out drawer,
So that I can review my selections before checkout without leaving the story context.

**Acceptance Criteria:**

**Given** I have items in my cart
**When** I tap the cart icon
**Then** a drawer slides in from the right (Sheet component) displaying all cart items
**And** each item shows product image, name, size, price, and quantity controls
**When** I tap the quantity "+" or "-" buttons
**Then** the cart updates in Zustand and the total price recalculates
**When** I tap the remove icon on an item
**Then** the item is removed with a confirmation toast
**And** the drawer remains open showing the updated cart
**And** the drawer shows the subtotal, estimated tax, and total
**And** a "Checkout" button is visible at the bottom
**And** the drawer can be dismissed by swiping right or tapping outside

### Story 3.2: Guest Checkout Form

As a **shopper**,
I want to enter my shipping information as a guest,
So that I can complete my purchase without creating an account.

**Acceptance Criteria:**

**Given** I tap "Checkout" from the cart drawer
**When** the checkout drawer opens
**Then** I see a form with fields: Email, Full Name, Address, City, State, ZIP, Phone
**And** all fields have proper validation (email format, required fields)
**When** I submit the form with invalid data
**Then** error messages appear below each invalid field
**And** the form does not proceed to payment
**When** I submit the form with valid data
**Then** the shipping information is stored in Zustand `useCheckoutStore`
**And** the payment section becomes visible
**And** the form data is sanitized to prevent injection attacks (NFR7)

### Story 3.3: Stripe Payment Integration with Digital Wallets

As a **shopper**,
I want to pay using Apple Pay or Google Pay via Stripe,
So that I can complete my purchase in seconds with a single tap (NFR6: PCI-DSS).

**Acceptance Criteria:**

**Given** I have entered valid shipping information
**When** the payment section loads
**Then** I see Stripe Payment Element with Apple Pay and Google Pay buttons (if available)
**And** I see a fallback card input for manual entry
**When** I tap "Apple Pay" and authenticate with Face ID
**Then** Stripe processes the payment securely (no card data stored on our servers - NFR6)
**And** a loading state displays during payment processing
**When** the payment succeeds
**Then** a Stripe PaymentIntent is created and confirmed
**And** the order is saved to the database with status "paid"
**And** the cart is cleared from Zustand
**When** the payment fails
**Then** an error message displays with the Stripe error details
**And** the user can retry payment without re-entering information

### Story 3.4: Order Confirmation & Notifications

As a **shopper**,
I want to receive immediate SMS and email confirmation after purchase,
So that I have proof of my order and tracking information.

**Acceptance Criteria:**

**Given** my payment has been successfully processed
**When** the order is created in the database
**Then** an email is sent via Resend with order details (items, total, shipping address, order number)
**And** an SMS is sent (if phone provided) with order number and estimated delivery
**And** a success screen displays with order number and "Check your email" message
**And** the success screen includes a "Continue Shopping" button that returns to the story stream
**And** the email includes a unique order tracking link
**And** the order confirmation is sent within 5 seconds of payment success
**And** failed notification sends are logged but do not block the order creation

## Epic 4: Bulk Magic Admin Dashboard

Admins can rapidly launch new collections by drag-and-drop uploading raw images, sequencing story slides with a visual editor, and publishing to the live site with a single click.

### Story 4.1: Admin Authentication & Dashboard Layout

As an **admin**,
I want to access a secure admin dashboard,
So that I can manage collections and products separately from the public storefront.

**Acceptance Criteria:**

**Given** I navigate to `/admin`
**When** I am not authenticated
**Then** I am redirected to the login page
**When** I log in with admin credentials (NextAuth)
**Then** I am redirected to `/admin/dashboard`
**And** the dashboard displays navigation: Collections, Products, Orders
**And** the layout uses Shadcn/UI components (Sidebar, Card, Table)
**And** my admin role is verified via NextAuth session (stored in JWT)
**And** non-admin users cannot access `/admin` routes (middleware protection)

### Story 4.2: Bulk Image Upload to Cloudinary

As an **admin**,
I want to drag-and-drop a folder of raw images to upload a new collection,
So that I can quickly prepare product images without manual processing.

**Acceptance Criteria:**

**Given** I am on the "Create Collection" page
**When** I drag and drop a folder of images (or select via file picker)
**Then** all images are uploaded to Cloudinary in parallel
**And** a progress bar shows upload status for each image
**And** uploaded images are automatically transformed (f_auto, q_auto, 9:16 crop)
**And** each uploaded image returns a Cloudinary URL stored in state
**When** an upload fails
**Then** the failed image is highlighted with a retry button
**And** successful uploads are not affected
**And** the upload supports JPEG, PNG, and HEIC formats
**And** images larger than 10MB are rejected with an error message

### Story 4.3: Visual Story Sequencer with Drag-and-Drop

As an **admin**,
I want to reorder uploaded images using a drag-and-drop interface,
So that I can control the story flow for the collection.

**Acceptance Criteria:**

**Given** I have uploaded images for a collection
**When** the sequencer loads
**Then** I see a horizontal grid of thumbnail images
**And** each thumbnail shows the image and its current order number
**When** I drag an image to a new position
**Then** the order updates immediately with smooth animation
**And** all order numbers recalculate automatically
**And** the drag interaction uses `@dnd-kit/core` or similar library
**And** the sequencer is responsive and works on iPad/tablet
**When** I click on a thumbnail
**Then** a preview modal opens showing the full image
**And** I can delete the image from the sequence via the modal

### Story 4.4: Collection Metadata & Publishing

As an **admin**,
I want to add collection details and publish to the live site with one click,
So that shoppers can immediately browse the new drop.

**Acceptance Criteria:**

**Given** I have sequenced all images for a collection
**When** I fill in the collection form (Name, Slug, Description)
**Then** the form validates that slug is unique and URL-safe
**And** I can assign products to each story slide (product name, price, sizes)
**When** I click "Publish Collection"
**Then** a Server Action creates Collection, Product, and Story records in the database
**And** the collection is marked as `isPublished: true`
**And** the collection immediately appears on the storefront at `/`
**And** a success toast displays "Collection published!"
**And** I am redirected to the collections list page
**When** I click "Save as Draft"
**Then** the collection is saved with `isPublished: false`
**And** it does not appear on the storefront
**And** I can return to edit it later

## Epic 5: Social Engagement & Retention

Shoppers can share specific product stories via deep-links to social media and sign up for SMS notifications about upcoming drops at the end of story sequences.

### Story 5.1: Social Sharing with Deep Links

As a **shopper**,
I want to share a specific product story to social media,
So that I can show my friends what I'm interested in buying.

**Acceptance Criteria:**

**Given** I am viewing a product story
**When** I tap the "Share" button
**Then** a share sheet opens with options: Copy Link, Instagram, Twitter, Facebook
**And** the generated link is a deep link to that specific story (e.g., `/story/black-tee-oversized`)
**When** someone clicks the shared link
**Then** they land directly on that product story (not the homepage)
**And** the story player initializes at the correct position
**And** Open Graph meta tags are dynamically generated for rich previews (product image, name, price)
**And** the share button has proper analytics tracking (optional: track share count)

### Story 5.2: SMS Notification Signup for Next Drop

As a **shopper**,
I want to sign up for SMS notifications about upcoming drops,
So that I don't miss new collections.

**Acceptance Criteria:**

**Given** I reach the end of the story sequence (last product)
**When** the "end of collection" card displays
**Then** I see a "Notify Me for Next Drop" form with a phone number input
**When** I enter my phone number and tap "Notify Me"
**Then** the phone number is validated (US format: +1XXXXXXXXXX)
**And** the number is sanitized to prevent injection attacks (NFR7)
**And** a subscriber record is created in the database with phone and consent timestamp
**And** a confirmation SMS is sent: "You're subscribed to wearcolony drops! Reply STOP to unsubscribe."
**When** I enter an invalid phone number
**Then** an error message displays "Please enter a valid phone number"
**And** the form does not submit
**And** the SMS service integrates with Twilio or similar provider
**And** unsubscribe requests (STOP replies) are handled automatically
