---
name: Sentinel Core
colors:
  surface: '#f7f9ff'
  surface-dim: '#c9dcf2'
  surface-bright: '#f7f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#edf4ff'
  surface-container: '#e3efff'
  surface-container-high: '#d8eaff'
  surface-container-highest: '#d1e4fb'
  on-surface: '#091d2d'
  on-surface-variant: '#43474d'
  inverse-surface: '#203243'
  inverse-on-surface: '#e8f2ff'
  outline: '#74777e'
  outline-variant: '#c4c6ce'
  surface-tint: '#49607e'
  primary: '#000f22'
  on-primary: '#ffffff'
  primary-container: '#0a2540'
  on-primary-container: '#768dad'
  inverse-primary: '#b0c8eb'
  secondary: '#4a3ee6'
  on-secondary: '#ffffff'
  secondary-container: '#645cff'
  on-secondary-container: '#fffbff'
  tertiary: '#001200'
  on-tertiary: '#ffffff'
  tertiary-container: '#002b02'
  on-tertiary-container: '#00a117'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d2e4ff'
  primary-fixed-dim: '#b0c8eb'
  on-primary-fixed: '#001c37'
  on-primary-fixed-variant: '#314865'
  secondary-fixed: '#e2dfff'
  secondary-fixed-dim: '#c3c0ff'
  on-secondary-fixed: '#0f0069'
  on-secondary-fixed-variant: '#321ed2'
  tertiary-fixed: '#75ff69'
  tertiary-fixed-dim: '#25e531'
  on-tertiary-fixed: '#002201'
  on-tertiary-fixed-variant: '#005307'
  background: '#f7f9ff'
  on-background: '#091d2d'
  surface-variant: '#d1e4fb'
  slate-dark: '#0A2540'
  stripe-blue: '#635BFF'
  success-vibrant: '#00D924'
  warning-amber: '#F5A623'
  error-critical: '#DF1B41'
  background-subtle: '#F6F9FC'
  border-light: '#E6EBF1'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 30px
    fontWeight: '600'
    lineHeight: 38px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-sm:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 14px
    letterSpacing: 0.03em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  container-max: 1440px
  gutter: 24px
  sidebar-width: 260px
  margin-mobile: 16px
  margin-desktop: 32px
---

## Brand & Style

The design system is engineered for **Sentinel Core**, a mission-critical SaaS platform for Active Directory and Microsoft 365 auditing. The brand personality is **authoritative, precise, and hyper-reliable**, catering to IT administrators and Managed Service Providers (MSPs) who require clarity in complex data environments.

The visual direction follows a **Corporate / Modern** aesthetic, specifically drawing from "Stripe-like" design principles. This includes:
- **Exceptional Clarity:** High information density without visual clutter, achieved through generous whitespace and a rigid 4px grid.
- **Subtle Sophistication:** Use of microscopic borders, soft gradients, and precise typography to convey a high-end, secure feel.
- **Action-Oriented:** A clear hierarchy that prioritizes security alerts and system health status above secondary management tasks.
- **Global Readiness:** A neutral but confident tone that accommodates both English and Portuguese (PT-BR) syntax lengths effortlessly.

## Colors

The palette is anchored by **Slate Dark (#0A2540)** for headers and primary navigation to establish a sense of security and depth. The **Stripe Blue (#635BFF)** serves as the primary action color, driving the user's eye toward conversions and primary buttons.

For auditing and status reporting:
- **Success Vibrant:** Used for "Healthy" status, compliant audits, and active integrations.
- **Error Critical:** Reserved strictly for security breaches, unauthorized access attempts, and system failures.
- **Neutral Grays:** Used for secondary text and structural borders to maintain a clean, professional "SaaS" look.

The default mode is **Light**, utilizing a very soft off-white background (`#F6F9FC`) to reduce eye strain during long auditing sessions while maintaining high contrast for text.

## Typography

This design system utilizes **Inter** for all primary interface elements due to its exceptional legibility and modern, neutral tone. It handles the diverse character sets of English and Portuguese with ease.

For technical data—such as Active Directory paths, GUIDs, and log entries—we use **JetBrains Mono**. This monospaced font provides the necessary distinction for technical strings, ensuring administrators can differentiate between "0" and "O" during critical audits.

**Hierarchy Rules:**
- Use `display-lg` only for dashboard hero stats (e.g., total users audited).
- Use `label-sm` in all-caps for sidebar category headings and table headers.
- Maintain a minimum body size of `14px` for accessibility in data-heavy admin panels.

## Layout & Spacing

The layout utilizes a **Fixed-Fluid Hybrid Grid**. The main content area lives within a `1440px` max-width container, centered on the screen, while the sidebar remains fixed to the left.

- **Grid:** 12-column system for dashboard layouts.
- **Rhythm:** All spacing (padding, margins) must be a multiple of the `4px` base unit.
- **Multi-tenant View:** The MSP/Admin panel uses a "Master-Detail" pattern where the left 25% is the tenant selector/navigation and the right 75% is the active audit data.
- **Responsiveness:**
  - **Mobile:** Single column, margins reduced to `16px`, sidebar transforms into a bottom-sheet or hamburger overlay.
  - **Tablet:** Sidebar collapses to icons only (64px width).
  - **Desktop:** Full 260px sidebar with persistent navigation.

## Elevation & Depth

To maintain the clean, "Stripe-like" aesthetic, depth is communicated through **Low-contrast Outlines** and **Tonal Layers** rather than heavy shadows.

- **Level 0 (Base):** Background color `#F6F9FC`.
- **Level 1 (Cards/Containers):** White background with a `1px` solid border (`#E6EBF1`). No shadow.
- **Level 2 (Dropdowns/Popovers):** White background, `1px` border, and a subtle "Ambient Shadow": `0px 4px 12px rgba(0, 0, 0, 0.05)`.
- **Level 3 (Modals/Critical Alerts):** White background, `1px` border, and a more pronounced shadow: `0px 12px 24px rgba(10, 37, 64, 0.1)`.

Use subtle background tints (e.g., a 5% opacity primary color wash) to highlight active states in lists or navigation menus.

## Shapes

The design system uses a **Rounded (0.5rem)** logic to soften the technical nature of the software and make it feel approachable.

- **Standard Buttons & Inputs:** `8px` (rounded-md).
- **Cards & Dashboard Widgets:** `12px` (rounded-lg).
- **Status Badges & Chips:** `100px` (pill-shaped) to clearly distinguish them from clickable buttons.
- **Focus States:** A `2px` offset with a `2px` solid primary color ring.

## Components

### Buttons
- **Primary:** Background `#635BFF`, Text White, `8px` radius. Hover state: darken by 10%.
- **Secondary:** White background, `1px` border `#E6EBF1`, Text `#425466`.
- **Destructive:** Background `#DF1B41`, for "Delete Tenant" or "Revoke Access" actions.

### Alert Center
- Alerts use a "Border-Left" accent: `4px` solid bar on the left side of a card, colored by severity (Green, Amber, Red).
- Include a "Quick Resolve" button within the card for AI-driven recommendations.

### Input Fields
- Use floating labels or high-contrast top-aligned labels.
- Borders use `#E6EBF1`. On focus, the border changes to `#635BFF` with a subtle glow.

### Status Chips
- Small, uppercase `label-sm` typography. 
- Example: "Syncing" (Blue), "Secure" (Green), "Risk Detected" (Red).

### Data Tables
- Header row: Light gray background (`#F6F9FC`), `label-sm` text, uppercase.
- Row hover: Subtle change to `#F9FAFB`.
- Cell padding: `12px 16px` for high density without sacrificing legibility.

### Dashboard Widgets
- Each widget must have a clear title (`headline-sm`) and a "View Report" secondary button in the top-right corner.
- Use simple Sparkline charts for "License Cost Saving" trends.