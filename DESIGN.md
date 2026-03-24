# Design System Strategy: The Elevated Merchant

## 1. Overview & Creative North Star
**Creative North Star: "The Digital Atelier"**
This design system moves beyond the generic "eCommerce template" to create a high-end, editorial shopping experience. We are not just building a store; we are building a gallery for products. By leveraging **Soft Minimalism**, we replace rigid structural lines with tonal depth and intentional white space. The goal is a "Quiet Luxury" aesthetic—where the interface recedes to let the product photography breathe, using sophisticated Indonesian typography to guide the user with authority and grace.

---

## 2. Colors & Surface Architecture

### The Palette
We utilize a sophisticated Green (`primary: #006b2c`) that feels more organic and established than a standard neon lime. It is supported by a rich spectrum of neutrals and "Surface Containers."

- **Primary & Tonal:** Use `primary` for main actions. For a "signature" feel, apply a subtle linear gradient from `primary` to `primary_container` on hero buttons to add 3D soul without using dated bevels.
- **Tertiary Accents:** Use `tertiary (#a72d51)` sparingly for "Sale" badges or "Limited Stock" alerts to create a high-fashion editorial contrast against the green.

### The "No-Line" Rule
**Explicit Instruction:** Prohibit the use of 1px solid borders for sectioning or card containers.
- Boundaries must be defined solely through background shifts.
- *Example:* A product grid sitting on `surface` should use `surface_container_low` for the card backgrounds.
- *Exception:* If a container is essential, use the **Ghost Border** fallback: `outline_variant` at 15% opacity.

### Surface Hierarchy & Nesting
Treat the UI as layered sheets of fine paper.
1. **Base Layer:** `surface` (#fcf9f8) - The canvas.
2. **Section Layer:** `surface_container_low` (#f6f3f2) - For grouping related content.
3. **Interactive Layer:** `surface_container_lowest` (#ffffff) - For cards and inputs that need to "pop" against the section layer.

---

## 3. Typography: The Editorial Voice
We use **Inter** exclusively, but we treat it with editorial intent. The hierarchy is designed to be scannable yet authoritative.

| Token | Size | Weight | Usage (Indonesian Context) |
| :--- | :--- | :--- | :--- |
| `display-lg` | 3.5rem | 700 | Hero headlines (e.g., "Koleksi Musim Gugur") |
| `headline-md` | 1.75rem | 600 | Category titles and section headers |
| `title-md` | 1.125rem | 500 | Product names in cards |
| `body-md` | 0.875rem | 400 | Product descriptions and general copy |
| `label-md` | 0.75rem | 600 | All-caps utility text (e.g., "TAMBAH KE KERANJANG") |

**The Hierarchy Rule:** Never pair two bold fonts of similar size. Use `display-lg` for emotion and `body-md` for information. Use wide letter-spacing (0.05em) for `label-sm` to create a premium, "branded" feel.

---

## 4. Elevation & Depth: Tonal Layering

### The Layering Principle
Instead of shadows, use **Tonal Stacking**. To make a "Beli Sekarang" (Buy Now) sticky bar feel elevated, set its background to `surface_bright` and place it over a `surface_dim` backdrop.

### Ambient Shadows
When a floating element (like a Modal or Floating Action Button) requires a shadow:
- **Opacity:** 4% - 8% only.
- **Blur:** Large (20px to 40px).
- **Color:** Use a tinted version of `on_surface` (a deep charcoal-green) rather than pure black to keep the shadow "warm" and natural.

### Glassmorphism
For the **Sticky Navbar**, use a backdrop-blur (12px - 16px) combined with a semi-transparent `surface` color (80% opacity). This creates a "frosted glass" effect that allows product colors to bleed through as the user scrolls, maintaining a sense of place.

---

## 5. Signature Components

### Modern Buttons
- **Primary:** `primary` background, `on_primary` text. Radius: `xl` (1.5rem).
- **State Transition:** On hover, shift background to `primary_container`. Do not use a border.
- **Indonesian UX:** Labels should be active. Use "Beli Sekarang" instead of "Beli", and "Checkout" instead of "Bayar".

### Product Cards (The "Atelier" Card)
- **Structure:** No borders. Background: `surface_container_lowest`.
- **Corner Radius:** `xl` (1.5rem) for the outer container; `lg` (1rem) for the internal image.
- **Hover Effect:** On hover, the image should subtly scale (1.05x) and the card should transition from `surface_container_lowest` to a very soft `ambient shadow`.
- **Prohibition:** No divider lines between product name and price. Use a `spacing-2` gap instead.

### Form Inputs
- **Style:** Understated. Use `surface_container_high` as the fill.
- **Focus State:** Transition the background to `surface_lowest` and add a 2px `primary` "Ghost Border" at 40% opacity.
- **Error State:** Use `error` text for helper messages and `error_container` for the input fill.

### Navigation (Sticky Navbar)
- Use a "Floating" design. The navbar shouldn't touch the edges of the screen on desktop; it should sit as a `surface_container_lowest` pill with a `xl` radius, centered at the top.

---

## 6. Do’s and Don’ts

### Do
- **Do** use `spacing-8` or `spacing-10` between sections. White space is a luxury signal.
- **Do** use `tertiary` for the "Notification Dot" on the cart icon to create a high-contrast focal point.
- **Do** use "Ghost Borders" only when a product image is nearly white and needs separation from the background.

### Don’t
- **Don’t** use pure `#000000` for text. Always use `on_surface` (#1c1b1b) for a softer, more professional reading experience.
- **Don’t** use 1px horizontal lines (Dividers). Use a background color shift or `spacing-12` to separate content blocks.
- **Don’t** use "Default" Inter tracking. Tighten headlines slightly (-0.02em) and loosen labels (+0.05em) for a custom look.

---

## 7. Accessibility & Implementation
- **Contrast:** Ensure all `primary` buttons use `on_primary` (#ffffff) to meet WCAG AA standards.
- **Touch Targets:** All interactive elements (Chips, Buttons) must be at least 44px in height.
- **Language:** Ensure that Indonesian labels are checked for length; Indonesian words are often longer than English equivalents (e.g., "Selesai" vs "Done"), so allow for flexible container widths.