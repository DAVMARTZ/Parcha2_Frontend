---
name: Vibrant Pulse
colors:
  surface: '#fbf8ff'
  surface-dim: '#dbd9e0'
  surface-bright: '#fbf8ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f5f2f9'
  surface-container: '#f0edf4'
  surface-container-high: '#eae7ee'
  surface-container-highest: '#e4e1e8'
  on-surface: '#1b1b20'
  on-surface-variant: '#4f4634'
  inverse-surface: '#303035'
  inverse-on-surface: '#f2eff6'
  outline: '#817661'
  outline-variant: '#d2c5ad'
  surface-tint: '#785a00'
  primary: '#785a00'
  on-primary: '#ffffff'
  primary-container: '#ffc83d'
  on-primary-container: '#715400'
  inverse-primary: '#f5bf34'
  secondary: '#b3253d'
  on-secondary: '#ffffff'
  secondary-container: '#ff5e70'
  on-secondary-container: '#640018'
  tertiary: '#603ce2'
  on-tertiary: '#ffffff'
  tertiary-container: '#d3c9ff'
  on-tertiary-container: '#5a34dc'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdf9c'
  primary-fixed-dim: '#f5bf34'
  on-primary-fixed: '#251a00'
  on-primary-fixed-variant: '#5b4300'
  secondary-fixed: '#ffdada'
  secondary-fixed-dim: '#ffb3b6'
  on-secondary-fixed: '#40000c'
  on-secondary-fixed-variant: '#910228'
  tertiary-fixed: '#e6deff'
  tertiary-fixed-dim: '#cabeff'
  on-tertiary-fixed: '#1c0062'
  on-tertiary-fixed-variant: '#4816cb'
  background: '#fbf8ff'
  on-background: '#1b1b20'
  surface-variant: '#e4e1e8'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: '800'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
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
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.01em
  button:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '700'
    lineHeight: 24px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 40px
  xl: 64px
  container-max: 1280px
  gutter: 20px
  margin-mobile: 16px
  margin-desktop: 32px
---

## Brand & Style

The design system is built to evoke a sense of high energy, optimism, and social connection. It targets a youthful, mobile-first audience looking for inspiration and inclusive community experiences.

The aesthetic follows a **Modern-Vibrant** style, blending clean minimalist structures with playful, expressive elements. It utilizes generous whitespace to allow saturated brand colors to "pop" without overwhelming the user. Key characteristics include:
- **Optimistic Geometry:** Large corner radii and soft, circular motifs.
- **Dynamic Energy:** Intentional use of multi-stop gradients (e.g., Purple to Coral) to imply movement and life.
- **Approachable Sophistication:** A balance of professional layout logic with friendly, rounded typography and iconography.

## Colors

The palette is anchored by **Sun Yellow**, used for primary calls to action and brand identification. **Coral** and **Vital Purple** act as the secondary and tertiary emotional drivers, used for accents, category badges, and energetic gradients.

**Functional Color Application:**
- **Primary (Sun Yellow):** Main CTAs, high-priority interactions, and brand highlights.
- **Secondary (Coral) & Tertiary (Purple):** Interactive secondary elements, progress indicators, and visual flair.
- **Support Colors:** **Fresh Turquoise**, **Nature Green**, and **Sky Blue** are reserved for category filtering (e.g., Gastronomy, Sports, Art) and status feedback.
- **Typography:** **Graphite Gray** is the default for high readability against the **Pure White** background, avoiding the harshness of pure black.

## Typography

This design system employs a dual-font strategy. **Plus Jakarta Sans** provides a friendly, modern personality for headlines and interactive labels. Its geometric but soft nature aligns with the "youthful" brand pillars. **Inter** is used for body text and long-form descriptions to ensure maximum legibility and a clean, systematic feel across all devices.

Use **Bold** weights for headlines to create a strong visual hierarchy. Maintain generous line height for body text (1.5x) to support an airy, spacious layout.

## Layout & Spacing

The system uses a **Fluid Grid** model with an 8px base unit. 

- **Mobile:** 4-column layout with 16px side margins and 16px gutters.
- **Tablet:** 8-column layout with 24px side margins and 20px gutters.
- **Desktop:** 12-column layout with a maximum container width of 1280px, centered.

The layout philosophy emphasizes **Spaciousness**. Large vertical gaps (40px–64px) between major sections prevent the vibrant colors from feeling cluttered. Use the "md" (24px) spacing for internal card padding and general element grouping.

## Elevation & Depth

Hierarchy is established through **Ambient Shadows** and **Tonal Layering**. 

Shadows should be extremely soft and diffused, using a low-opacity version of the neutral color or a slight tint of the primary color (e.g., a subtle Sun Yellow glow for active cards). Avoid sharp, high-contrast shadows.

- **Level 1 (Standard Cards):** 0px 4px 20px rgba(31, 31, 36, 0.05).
- **Level 2 (Hover/Active):** 0px 12px 32px rgba(31, 31, 36, 0.10).
- **Overlays/Modals:** Backdrop blurs (12px radius) are used behind surfaces to maintain the "Vibrant Pulse" energy while focusing the user's attention.

## Shapes

The design system utilizes **Rounded (Value 2)** as the default for most components. This creates a friendly, approachable interface that feels "human" and safe.

- **Standard Buttons & Inputs:** 0.5rem (8px).
- **Content Cards:** 1rem (16px) for inner containers, 1.5rem (24px) for outer containers.
- **Chips & Tags:** Fully pill-shaped (capsule) to distinguish them from actionable buttons.

## Components

### Buttons
- **Primary:** Sun Yellow background with Graphite Gray text. Bold weight.
- **Secondary:** Vital Purple or Coral background with White text.
- **Ghost:** Transparent background with a 2px Graphite Gray border.

### Chips & Filters
Pill-shaped with light background tints (e.g., 10% opacity of the category color). When selected, they transition to full-color saturation with white text.

### Input Fields
Soft white background with a subtle 1px border (#E5E7EB). On focus, the border thickens to 2px and changes to Sun Yellow or Vital Purple.

### Cards (Events/Places)
The signature component of this design system. Cards feature a 24px corner radius, a top-aligned image with a subtle gradient overlay for text legibility, and Level 1 elevation.

### Iconography
Line-based icons with rounded terminals (2px stroke). Icons can be dual-tone, using a neutral color for the main body and a brand accent color (Coral or Turquoise) for a specific detail or "sparkle" element.