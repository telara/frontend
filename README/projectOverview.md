# Website Yoga

## Overview

Website Yoga is a responsive studio landing and class booking interface for yoga practitioners. Users discover classes, view instructor profiles, browse pricing options, and access studio information through a smooth, scroll-reveal experience. The site emphasizes visual hierarchy, instructor credibility, and seamless class scheduling discovery.

## Goals

1. Provide a welcoming first impression of studio culture and values through the hero section.
2. Make weekly class schedules easily scannable and filterable by day.
3. Present pricing options transparently with clear value proposition for each tier.
4. Build instructor credibility and personal connection through profiles and testimonials.
5. Facilitate easy navigation to studio location, contact, and membership inquiries.
6. Deliver a performant, accessible experience across all devices.

## Core User Flow

1. User lands on hero section with studio imagery and call-to-action.
2. User scrolls to view weekly schedule, filtered by day of week.
3. User selects a pricing plan matching their commitment level.
4. User reads instructor bios and studio philosophy in about section.
5. User navigates to footer for contact details and social links.
6. User can jump to any section via navbar or anchor links.

## Key Sections

### Hero (`Hero.svelte`)
Leading visual with studio tagline, background imagery, and scroll-reveal entrance.

### Schedule (`Features.svelte`)
Weekly class grid organized by day. Instructor names, class type, time, duration, level tags, and spot availability. Classes tagged by style (Vinyasa, Flow, Yin) with color coding.

### Pricing (`Pricing.svelte`)
Three-tier structure: Drop-In (€25/class), Studio Pass (€85/month), Unlimited (€120/month ★). Toggle between monthly and annual pricing. Feature lists for each tier.

### About & Instructors (`Testimonials.svelte`)
Instructor profiles with photos, expertise, and studio philosophy statement. Includes key metrics (years, students, workshops).

### Footer (`Footer.svelte`)
Studio location, contact email, hours, social media links, legal/policies.

## Success Criteria

1. Users can locate their preferred class time within 30 seconds.
2. Pricing comparison is clear and doesn't require calculation.
3. Instructor photos and names are memorable and build trust.
4. Site loads and scrolls smoothly (60 FPS target).
5. Navigation is accessible via keyboard and screen readers.
6. Mobile layout reflows gracefully to single-column at all breakpoints.

## Stack

- **Framework**: SvelteKit 5 (with TypeScript strict mode)
- **Styling**: Tailwind CSS + custom CSS for animations
- **Build**: Vite
- **Deployment**: Static export (no server runtime required)
- **UI Components**: shadcn/ui (Svelte port) + custom reusable components

## In Scope

- Static site content (no authentication, no booking system)
- Responsive design (mobile, tablet, desktop)
- Smooth scroll-reveal animations on section entrance
- Day-of-week schedule filtering
- Monthly/annual pricing toggle
- Instructor profile carousel or grid
- Contact form submission endpoint (if backend available)

## Out of Scope

- User authentication and booking logic
- Payment processing
- Real-time seat availability sync
- Class cancellation or rescheduling
- Student portal or member dashboard
- Email notification system
- Multi-language support (initially)
 