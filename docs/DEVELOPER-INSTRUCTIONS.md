# Bright Minds AI — Developer Instructions

**Project:** Bright Minds AI Coding Classes Ahmedabad  
**Brand color:** `#0066cc` (primary), use `#004999` (hover/dark), `#e6f2ff` (tint backgrounds)  
**Typography:** Inter (body, UI), Plus Jakarta Sans (headings, display)  
**Breakpoints:** Mobile `<768px`, Tablet `768–1023px`, Desktop `≥1024px`, Wide `≥1280px`

This document defines implementation specs for shared layout and section components. Reference from `MASTER-BLUEPRINT.md` Section 17.

---

## 1. Header

### Purpose
Persistent navigation, brand recognition, primary conversion paths (Call, WhatsApp, Enroll), and access to the course mega menu without cluttering mobile viewports.

### Content
- Logo: Bright Minds AI wordmark + optional icon (brain/code motif)
- Nav links: Home, Courses (mega trigger), About, Pricing, Blog, Contact
- CTAs: `Call +91 8488057286` (tel link), `WhatsApp` (green outline), `Free Demo` (filled primary)
- Optional top bar (desktop): “Sattadhar Cross Road · Ahmedabad · Walk-ins welcome”

### Grid & layout
- **Desktop:** 12-column container, max-width `1280px`, logo cols 2, nav cols 6 centered, CTAs cols 4 right-aligned
- **Tablet:** Logo left, hamburger right; CTAs collapse into drawer except one primary button
- **Mobile:** Sticky header height `64px`; full-screen drawer for nav + CTAs

### Padding & spacing
- Horizontal: `16px` mobile, `24px` tablet, `32px` desktop
- Vertical: `12px` mobile, `16px` desktop
- Nav link gap: `24px` desktop; drawer items `48px` min touch height

### Animation & behavior
- Sticky on scroll with subtle shadow (`box-shadow: 0 4px 24px rgba(0,102,204,0.08)`) after `80px` scroll
- Mega menu: fade + slide down `200ms ease-out`, focus trap when open
- Active route: underline accent `#0066cc` 2px
- Reduce motion: respect `prefers-reduced-motion`

---

## 2. Mega Menu (Courses)

### Purpose
Surface all course categories and flagship programs in one scan, support SEO internal linking, and route high-intent users to course detail or location pages.

### Content structure
- **Column 1 — AI & Future Tech:** AI Fundamentals, Generative AI, Python for AI, Data Science
- **Column 2 — Coding & Web:** Full Stack Web Dev, Frontend, Backend, Mobile App Basics
- **Column 3 — Creative & Marketing:** Graphic Design, Digital Marketing, UI/UX Basics
- **Column 4 — Career & Business:** Accounting (Tally/GST), Professional Skills, Internship Track
- Footer strip: “Not sure? Book a free career counselling at Sattadhar →” + phone

### Grid
- **Desktop:** 4 equal columns inside panel `min-width: 900px`, full container width capped at `1280px`
- **Tablet:** 2×2 grid inside dropdown
- **Mobile:** Not mega — accordion inside drawer listing categories → course links

### Padding
- Panel padding: `32px`
- Column title: `12px` bottom margin; links `8px` vertical rhythm
- Featured card (optional): right rail `280px` with image + “Most enrolled: AI + Python”

### Animation
- Open on hover (desktop) with `150ms` delay to prevent accidental open; click toggle on touch devices
- Link hover: color shift to `#004999`, chevron translate `4px`

---

## 3. Hero

### Purpose
Immediate value proposition for Ahmedabad parents, students, and job seekers; local trust (address, phone); primary conversion (demo booking / WhatsApp).

### Content (reference copy in MASTER-BLUEPRINT Section 6)
- H1 with primary keyword variant
- Subhead: outcomes + location
- Bullets: small batch, project-based, placement support (if offered — align with business)
- CTAs: Primary “Book Free Demo”, Secondary “View Courses”, Tertiary text link to call
- Trust row: Google rating placeholder, “Near Sattadhar Cross Road”, student count stat

### Grid
- **Desktop:** 6/6 split — copy left, visual right (photo collage or illustration)
- **Tablet:** stacked, visual below copy
- **Mobile:** single column; CTAs stack full-width buttons

### Padding
- Section: `80px` top / `64px` bottom desktop; `48px` mobile
- Inner max-width `1280px`

### Animation
- Headline: stagger fade-up `400ms` per line (max 3 lines)
- CTA: subtle pulse on primary once on load (disabled if reduced motion)
- Background: soft gradient `#e6f2ff` → white; optional glass card behind stats

---

## 4. Stats

### Purpose
Social proof and specificity — batches, courses, years, placement/internship highlights.

### Content
4–6 stat blocks, e.g. “10+ Job-Ready Tracks”, “Small Batches”, “Sattadhar Center”, “Industry Projects”, “Flexible Timings”, “Certification”

### Grid
- **Desktop:** 4 columns equal
- **Tablet:** 2×2
- **Mobile:** 2 columns or horizontal scroll snap

### Padding
- Block internal: `24px`
- Section vertical: `48px`

### Animation
- Count-up on scroll into view (Intersection Observer), duration `1.2s`
- Icons: line style, `#0066cc` stroke

---

## 5. Course Cards

### Purpose
Scannable catalog on homepage and courses hub; each card links to `/courses/[slug]/`.

### Content per card
- Category badge
- Title (H3)
- 2-line description
- Duration + mode (Classroom / Hybrid)
- “Learn more” + optional “Enquire” icon button

### Grid
- **Desktop:** 3 columns, gap `24px`
- **Tablet:** 2 columns
- **Mobile:** 1 column carousel optional

### Padding
- Card: `24px` padding, `16px` radius, border `1px solid #e5e7eb`
- Hover: lift `translateY(-4px)`, shadow `0 12px 40px rgba(0,102,204,0.12)`

### Animation
- Hover transition `200ms ease`
- Lazy-load images with blur placeholder

---

## 6. Testimonials Slider

### Purpose
Local credibility — names, areas (Ghatlodiya, Satellite, etc.), course taken, outcome.

### Content
- Quote, name, course, optional photo
- Star rating component
- CTA: “Read more stories” → testimonials page

### Grid
- **Desktop:** 3 visible cards, autoplay optional `6s`
- **Tablet:** 2 visible
- **Mobile:** 1 card + dots

### Padding
- Section: `64px` vertical
- Card: `32px` internal

### Animation
- Swipe on touch; keyboard arrows for a11y
- Pause autoplay on hover/focus

---

## 7. FAQ Accordion

### Purpose
Answer objections (fees, timing, prerequisites, certifications) and feed FAQ schema.

### Content
8–12 questions from MASTER-BLUEPRINT; first item open by default on desktop optional.

### Grid
- Single column max-width `800px` centered

### Padding
- Item: `20px` vertical padding per trigger
- Section: `64px` vertical

### Animation
- Accordion height transition `250ms ease`
- Icon rotate `180deg` on expand
- Only one open at a time (configurable)

---

## 8. Contact Form

### Purpose
Lead capture with course interest, preferred batch timing, and consent for WhatsApp follow-up.

### Fields
- Name*, Phone*, Email, Course interest (select), Message, Checkbox consent*
- Submit: “Request Callback”
- Success state: thank you + WhatsApp deep link

### Grid
- **Desktop:** Form 7 cols + map/info 5 cols
- **Mobile:** stacked; map fixed height `240px`

### Padding
- Inputs: `14px` vertical, `16px` horizontal
- Form gap: `16px`

### Animation
- Inline validation on blur
- Submit loading spinner on button
- Honeypot field hidden for spam

---

## 9. Footer

### Purpose
NAP consistency, legal links, course/location sitemap snippets, secondary CTAs.

### Content
- Address: Manorath Complex EL-04, Sattadhar Cross Rd, Shenbhai Nagar, Ahmedabad, Gujarat 380061
- Phone, email, social links
- Columns: Courses, Locations, Company, Legal
- Copyright + “Bright Minds AI Coding Classes Ahmedabad”

### Grid
- **Desktop:** 4 columns + bottom bar
- **Mobile:** accordion sections

### Padding
- `64px` top, `32px` bottom, background `#0f172a` or dark navy with `#0066cc` accents

---

## 10. Floating WhatsApp

### Purpose
High-intent mobile conversion; pre-filled message with page context.

### Behavior
- Fixed bottom-right `24px` (mobile `16px`), z-index `999`
- Pulse ring once after `5s` on first visit (sessionStorage flag)
- Message template: `Hi Bright Minds, I’m interested in [course/page]. Please share batch timings.`
- Hide when footer contact form is in viewport (optional)

### Size
- Button `56px` circle, WhatsApp green `#25D366`, icon white

### Accessibility
- `aria-label="Chat on WhatsApp"`
- Keyboard focusable

---

## Implementation notes

- Use semantic HTML: `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`
- All phone numbers: `tel:+918488057286`
- WhatsApp: `https://wa.me/918488057286?text=...` (URL-encoded)
- Images: WebP with fallback, width/height attributes to prevent CLS
- Forms: server-side validation + email notification; store leads in CRM if available

---

*Version 1.0 — Bright Minds AI · Ahmedabad*
