# EcropGuard Design Guidelines

## Design Approach

**Hybrid Approach: Material Design Foundation + Agricultural Customization**

Drawing from Material Design's accessibility principles and mobile-first patterns, heavily customized for rural farmer usability. The interface must work brilliantly under bright sunlight, with gloved hands, and for users with varying digital literacy.

**Core Design Principles:**
- **Oversized & Obvious**: Every interactive element must be immediately recognizable
- **Visual First, Text Second**: Icons and images communicate before words
- **Field-Ready**: High contrast, large touch targets, minimal scrolling
- **Multilingual by Default**: Layout accommodates text expansion (Hindi/Marathi can be 30-40% longer)

## Typography System

**Font Families:**
- Primary: Inter (via Google Fonts) - exceptional multilingual support
- Devanagari: Noto Sans Devanagari (for Hindi/Marathi)

**Type Scale (Mobile-First):**
- Hero Headline: text-4xl md:text-6xl font-bold
- Section Headers: text-2xl md:text-4xl font-semibold
- Disease Names: text-xl md:text-2xl font-medium
- Body Text: text-lg md:text-xl (larger than typical for outdoor readability)
- Button Text: text-lg md:text-xl font-semibold
- Helper Text: text-base md:text-lg

**Critical Typography Rules:**
- Minimum font size: 16px (1rem) - never smaller
- Line height: 1.6-1.8 for body text (generous for multilingual)
- Letter spacing: slightly wider (tracking-wide) for headers in Devanagari scripts
- Text always on solid backgrounds - never over complex images without overlay

## Layout System

**Spacing Primitives:** Use Tailwind units of 4, 6, 8, 12, 16, 20 consistently
- Component padding: p-6 md:p-8
- Section spacing: py-12 md:py-20
- Element gaps: gap-4, gap-6, gap-8
- Button padding: px-8 py-4 (extra large for touch)

**Grid Structure:**
- Mobile: Single column, full-width cards
- Desktop: max-w-7xl container, 2-column max (never 3+ columns for simplicity)
- Touch targets: minimum 56x56px (h-14 w-14 or larger)
- Card spacing: space-y-6 md:space-y-8

**Responsive Breakpoints:**
- Mobile: base (primary design target)
- Tablet: md: (768px)
- Desktop: lg: (1024px) - limited use, most farmers on mobile

## Component Library

### 1. Navigation & Header
- Sticky header with language switcher (prominent flags/icons)
- Large hamburger menu (w-12 h-12) for mobile
- Logo + App name on left, language selector on right
- Dark/light mode toggle (sun/moon icon, minimum 48x48px)
- Height: h-16 md:h-20

### 2. Hero Section
**Large Hero Image**: Full-width agricultural scene showing healthy crop field with farmer
- Image: Vibrant green chickpea/blackgram field with farmer inspecting plants
- Overlay: Semi-transparent gradient (top to bottom) for text readability
- Content: Centered, max-w-3xl
- Primary CTA: Oversized button "Detect Disease Now" with camera icon (h-16 px-12)
- Secondary text: Trust indicator "Trusted by 10,000+ Maharashtra farmers"
- Height: 70vh on mobile, 80vh on desktop

### 3. Disease Detection Interface
**Image Upload Zone:**
- Large dashed border rectangle (min-h-96)
- Prominent camera icon (w-20 h-20)
- Two large buttons side-by-side: "Take Photo" | "Upload Image"
- Button size: h-14 md:h-16, full-width on mobile
- Preview: Full-width image display after upload
- Action button: "Analyze Leaf" (primary, h-14, w-full)

**Results Display:**
- Disease card: Rounded container with shadow
- Two-column layout: Disease image (left) | Info (right) on desktop
- Single column stack on mobile
- Disease name: Large heading with confidence badge
- Severity indicator: Visual bar with icon (mild/moderate/severe)
- Comparison section: Side-by-side "Healthy vs Infected" images

### 4. Information Cards
**Disease Info Pop-ups:**
- Modal overlay: Full-screen on mobile, centered card on desktop (max-w-2xl)
- Image: Large disease photo at top (h-64)
- Sections with clear headings and icons:
  - Symptoms (list with checkmarks)
  - Prevention (numbered steps with icons)
  - Treatment (tabbed: Chemical | Organic | Cultural)
- Close button: Top-right, large X icon (w-10 h-10)

### 5. Remedy Guide Cards
- Visual step cards: Numbered circles (1, 2, 3...) with large icons
- Icon size: w-16 h-16 minimum
- Card layout: Icon top, heading, short description
- Download button: "Download Guide" with PDF icon
- Grid: grid-cols-1 md:grid-cols-2

### 6. Chatbot Interface
- Fixed bottom-right bubble: w-16 h-16 with chat icon
- Expanded chat window: Full screen on mobile, w-96 on desktop
- Input: Large text field (h-14) with send button
- Messages: Left-aligned (bot), right-aligned (user)
- Voice input button: Microphone icon in input field

### 7. Expert Connect Form
- Full-width form with generous spacing (space-y-6)
- Input fields: h-14 minimum, text-lg
- Labels: Above inputs, font-semibold, text-lg
- Image upload zone: Same as detection interface
- Submit button: Full-width, h-16, "Connect with Expert"

### 8. Feedback System
- Three large icon buttons in row: ✓ Correct | ? Unsure | ✗ Incorrect
- Button size: h-20 w-20 md:h-24 md:w-24
- Icons: Oversized and colorful (even without color guidelines - high contrast)
- Feedback toast: Top-center, auto-dismiss after 3s

### 9. Footer
- Three-column on desktop, stacked on mobile
- Columns: Quick Links | Language Support | Contact Info
- Large social icons: w-10 h-10
- Newsletter signup: Full-width input + button combo
- Trust badges: "Secure" and "Maharashtra Govt Approved" indicators

## Images

**Required Images:**
1. **Hero Image**: Wide agricultural landscape - farmer in chickpea/blackgram field during golden hour, inspecting healthy plants. Bright, hopeful, productive atmosphere.

2. **Feature Section Images**: 
   - AI Detection illustration: Abstract representation of leaf being scanned
   - Expert Connect: Farmer talking with agricultural officer
   - Community: Group of farmers using mobile phones

3. **Disease Comparison Images**: Side-by-side healthy vs infected leaves for each disease (created as placeholder boxes with descriptive labels in code)

4. **Remedy Illustrations**: Simple icon-based visuals for each treatment step (use icon library)

5. **Empty States**: Friendly illustrations for no results, offline mode, error states

## Interaction Patterns

**Minimal Animation Strategy:**
- Button states: Subtle scale on press (scale-95), no complex hovers
- Card reveals: Simple fade-in on scroll (once)
- Loading states: Simple spinner, no skeleton screens
- Page transitions: Instant, no slide animations
- Focus states: Thick outline (ring-4) for keyboard navigation

**Touch Optimization:**
- All buttons: Minimum h-14 with generous padding
- Swipe gestures: For image galleries and chat history
- Pull-to-refresh: On detection history page
- Tap feedback: Brief opacity change (active:opacity-80)

**Accessibility Patterns:**
- High contrast mode support (respects system preferences)
- Screen reader labels on all interactive elements
- Skip to main content link
- Form validation with large, clear error messages (text-lg, icon included)
- Language-specific number formatting

**Offline Indicators:**
- Persistent banner when offline (top of page, not dismissible)
- Cached content marked with "Offline Available" badge
- Sync indicator when reconnecting