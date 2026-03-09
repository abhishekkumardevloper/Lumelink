

# Lumelink - Creator Discovery & Booking Platform
## Complete Implementation Plan

---

## Overview

Lumelink is a modern, Gen-Z focused platform connecting influencers and photographers with clients. The platform features smart discovery, transparent ranking, portfolio showcasing, and seamless booking.

---

## Phase 1: Foundation & Design System

### 1.1 Custom Theme Setup
Update the design system with Lumelink's vibrant color palette:
- **Primary (Orange)**: Energetic, action-oriented - #FF6B35 / #FF8C42
- **Secondary (Teal/Green)**: Trust, creativity - #06D6A0 / #0FCEAB
- **Neutrals**: Clean backgrounds - slate/zinc tones
- **Accent gradients**: Orange-to-coral, teal-to-emerald

### 1.2 Typography
- **Headings**: Poppins (bold, modern)
- **Body**: Inter (clean, readable)
- Import via Google Fonts

### 1.3 Core UI Components to Create
- `CreatorCard` - Profile cards with photo, name, city, rating, rank badge
- `RankBadge` - Visual rank indicator (e.g., "Rank #5 in Patna")
- `CategoryPill` - Category badges (Photographer, Influencer, etc.)
- `PriceRange` - Budget display component
- `StarRating` - Rating display with stars
- `AvailabilityIndicator` - Online/available status
- `VerifiedBadge` - Verification checkmark

---

## Phase 2: Page Structure & Routing

### 2.1 Public Pages
```
/                    - Homepage with hero, search, featured creators
/search              - Search results with filters
/creator/:id         - Full creator profile page
/creator/:id/book    - Booking flow
/categories          - Browse by category
/cities/:city        - City-specific listings
/rankings            - Leaderboard view
/blog                - Blog/resources section
/about               - About Lumelink
/how-it-works        - Platform guide
```

### 2.2 Auth Pages
```
/login               - Login page
/register            - Registration (client or creator)
/register/creator    - Creator onboarding flow
```

### 2.3 Creator Dashboard
```
/dashboard           - Creator dashboard home
/dashboard/profile   - Edit profile
/dashboard/portfolio - Manage portfolio
/dashboard/services  - Services & pricing
/dashboard/calendar  - Availability calendar
/dashboard/bookings  - Booking management
/dashboard/messages  - Inbox
/dashboard/analytics - Stats & rank tracking
/dashboard/earnings  - Payment history
```

### 2.4 Client Dashboard
```
/client              - Client dashboard
/client/shortlist    - Saved creators
/client/inquiries    - Sent inquiries
/client/bookings     - Active bookings
/client/reviews      - Reviews given
```

### 2.5 Admin Panel
```
/admin               - Admin dashboard
/admin/users         - User management
/admin/verification  - Profile verification queue
/admin/content       - Content moderation
/admin/rankings      - Ranking controls
/admin/featured      - Featured listings
/admin/disputes      - Dispute handling
/admin/reports       - Analytics & reports
```

---

## Phase 3: Homepage & Discovery

### 3.1 Hero Section
- Full-width bold hero with gradient background
- Animated headline: "Find Your Perfect Creator"
- Subtext highlighting the value proposition
- **Search bar** with:
  - City autocomplete
  - Category dropdown (Photographer, Influencer, Model, etc.)
  - Budget slider
  - Search button with micro-animation

### 3.2 Featured Sections
- **Top Ranked This Week**: Horizontal carousel of top creators
- **Trending in Your City**: Location-based recommendations
- **New on Lumelink**: Fresh creator profiles
- **Category Browse**: Visual category cards
- **Creator Spotlights**: Featured success stories

### 3.3 Search & Filter System
Advanced filter sidebar/sheet:
- Location (city/state)
- Category (multi-select)
- Budget range (slider)
- Rating (minimum stars)
- Availability (date picker)
- Verified only toggle
- Rank range
- Response time
- Languages
- Specializations

---

## Phase 4: Creator Profiles

### 4.1 Profile Header
- Cover photo/banner
- Profile picture with verified badge
- Name, title, city
- Rank badge prominently displayed
- Quick stats: Rating, reviews count, response rate
- Social media links (Instagram, YouTube, etc.)
- "Message" / "Request Quote" / "Book Now" CTAs

### 4.2 Portfolio Gallery
- Masonry grid layout for images
- Video thumbnails with play overlay
- Lightbox viewer with swipe navigation
- Category/tag filtering within portfolio

### 4.3 Profile Sections
- **About**: Bio and story
- **Services**: Service packages with pricing
- **Reviews**: Client testimonials with ratings
- **Availability**: Interactive calendar
- **FAQ**: Common questions

### 4.4 Booking Flow
- Service selection
- Date/time picker
- Requirements form
- Price summary
- Secure checkout (future: payment integration)

---

## Phase 5: Ranking System

### 5.1 Ranking Algorithm Factors
Create a transparent scoring system:

| Factor | Weight | Description |
|--------|--------|-------------|
| Portfolio Quality | 25% | Admin-scored quality rating |
| Client Ratings | 25% | Average review rating |
| Response Rate | 15% | Response speed to inquiries |
| Activity Level | 15% | Profile updates, logins |
| Verification Status | 10% | Verified profile bonus |
| Completed Bookings | 10% | Successful job completions |

### 5.2 Ranking Features
- City-wise rankings (Rank #1 in Mumbai)
- Category-wise rankings
- Weekly/monthly rank changes
- Rank history tracking
- Leaderboard page

---

## Phase 6: Creator Dashboard

### 6.1 Dashboard Home
- Profile completeness indicator
- Current rank with trend arrow
- Quick stats cards: Views, Inquiries, Bookings
- Recent activity feed
- Upcoming bookings

### 6.2 Analytics Section
- Profile views over time (chart)
- Search impressions
- Inquiry conversion rate
- Rank movement graph
- Top referral sources

### 6.3 Profile Management
- Edit all profile sections
- Portfolio upload with drag-drop
- Service package builder
- Availability calendar with recurring availability
- Social media linking

### 6.4 Booking Management
- Incoming inquiries
- Booking requests
- Confirmed bookings
- Past bookings
- Earnings summary

---

## Phase 7: Client Features

### 7.1 Client Dashboard
- Shortlisted creators
- Active inquiries
- Booking history
- Review management

### 7.2 Comparison Tool
- Side-by-side creator comparison
- Compare pricing, ratings, availability
- Export comparison

### 7.3 Reviews System
- Post-booking review prompts
- Star rating + written review
- Photo uploads with reviews
- Verified booking badge on reviews

---

## Phase 8: Admin Panel

### 8.1 User Management
- User list with search/filter
- User details modal
- Account actions (suspend, delete, verify)

### 8.2 Verification Queue
- Pending verification requests
- Document review
- Approve/reject with notes

### 8.3 Content Moderation
- Reported content queue
- Portfolio review
- Profile text review

### 8.4 Ranking Controls
- Manual rank adjustments
- Featured listing management
- Ranking algorithm weights

---

## Database Schema (Supabase)

### Core Tables

```text
profiles
├── id (uuid, FK to auth.users)
├── type (enum: creator, client, admin)
├── name, bio, avatar_url, cover_url
├── city, state, country
├── phone, website
├── is_verified, verification_date
├── created_at, updated_at

creator_profiles (extends profiles for creators)
├── profile_id (FK)
├── category (photographer, influencer, model, etc.)
├── specializations (array)
├── languages (array)
├── experience_years
├── response_rate, avg_response_time
├── rank_score, city_rank
├── portfolio_quality_score
├── total_bookings, completed_bookings

services
├── id, creator_id
├── title, description
├── price_type (fixed, hourly, package)
├── price, duration
├── is_active

portfolio_items
├── id, creator_id
├── type (image, video)
├── url, thumbnail_url
├── title, description
├── category, tags
├── order, is_featured

availability
├── id, creator_id
├── day_of_week / specific_date
├── start_time, end_time
├── is_available

bookings
├── id, creator_id, client_id
├── service_id
├── status (pending, confirmed, completed, cancelled)
├── booking_date, booking_time
├── requirements, notes
├── total_price
├── created_at

inquiries
├── id, creator_id, client_id
├── message, status
├── created_at, responded_at

reviews
├── id, booking_id
├── creator_id, client_id
├── rating (1-5), review_text
├── photos (array)
├── is_verified, created_at

shortlists
├── id, client_id, creator_id
├── created_at

messages
├── id, conversation_id
├── sender_id, receiver_id
├── content, read_at
├── created_at

user_roles (for admin access)
├── id, user_id
├── role (admin, moderator, user)
```

---

## Technical Architecture

### Frontend Structure
```text
src/
├── components/
│   ├── ui/              # shadcn components
│   ├── layout/          # Header, Footer, Sidebar
│   ├── home/            # Homepage sections
│   ├── search/          # Search & filters
│   ├── creator/         # Creator profile components
│   ├── booking/         # Booking flow
│   ├── dashboard/       # Dashboard components
│   ├── admin/           # Admin panel components
│   └── shared/          # Reusable components
├── pages/               # Route pages
├── hooks/               # Custom hooks
├── lib/                 # Utilities, constants
├── types/               # TypeScript types
└── contexts/            # React contexts
```

### Key Technical Decisions
- **State Management**: React Query for server state, Context for UI state
- **Forms**: React Hook Form + Zod validation
- **Animations**: Tailwind CSS + Framer Motion for micro-interactions
- **Image Handling**: Supabase Storage with lazy loading
- **Search**: Supabase full-text search (future: Algolia for scale)
- **Maps**: Leaflet or Google Maps for location discovery

---

## Implementation Order

### Sprint 1: Foundation (Week 1)
1. Design system & theme setup
2. Core UI components
3. Layout components (Header, Footer)
4. Basic routing structure
5. Homepage with static content

### Sprint 2: Discovery (Week 2)
1. Search page with filters
2. Creator card components
3. Category browsing
4. Mock data for development

### Sprint 3: Profiles (Week 3)
1. Creator profile page
2. Portfolio gallery
3. Services display
4. Reviews section

### Sprint 4: Backend Setup (Week 4)
1. Supabase integration
2. Database schema creation
3. Authentication setup
4. Profile CRUD operations

### Sprint 5: Creator Dashboard (Week 5)
1. Dashboard layout
2. Profile editing
3. Portfolio management
4. Analytics display

### Sprint 6: Booking & Messaging (Week 6)
1. Booking flow
2. Inquiry system
3. Messaging (basic)
4. Reviews system

### Sprint 7: Client Features (Week 7)
1. Client dashboard
2. Shortlisting
3. Comparison tool
4. Review writing

### Sprint 8: Admin & Polish (Week 8)
1. Admin panel
2. Ranking system implementation
3. Final polish & animations
4. Mobile optimization

---

## Design Highlights

### Visual Style
- Rounded corners (2xl radius) for cards
- Subtle shadows with hover elevations
- Gradient accents on CTAs
- Glass-morphism for overlays
- Smooth page transitions

### Micro-interactions
- Button hover scales
- Card lift on hover
- Skeleton loading states
- Toast notifications
- Progress indicators

### Mobile-First
- Bottom navigation on mobile
- Swipeable carousels
- Touch-friendly filters
- Responsive grids

---

## Summary

This plan creates a comprehensive, modern platform with:
- **Stunning UI**: Gen-Z friendly with orange/teal palette
- **Smart Discovery**: Advanced search with filters and rankings
- **Complete Profiles**: Portfolio, services, reviews, availability
- **Seamless Booking**: End-to-end booking flow
- **Powerful Dashboards**: For creators, clients, and admins
- **Transparent Rankings**: Data-driven, fair ranking system

Ready to proceed with implementation upon approval.

