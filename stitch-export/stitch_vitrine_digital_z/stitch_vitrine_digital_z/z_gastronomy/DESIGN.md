---
name: Íz Gastronomy
colors:
  surface: '#faf9f7'
  surface-dim: '#dadad8'
  surface-bright: '#faf9f7'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f4f3f1'
  surface-container: '#efeeec'
  surface-container-high: '#e9e8e6'
  surface-container-highest: '#e3e2e0'
  on-surface: '#1a1c1b'
  on-surface-variant: '#444748'
  inverse-surface: '#2f3130'
  inverse-on-surface: '#f1f1ef'
  outline: '#747878'
  outline-variant: '#c4c7c7'
  surface-tint: '#5f5e5e'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1c1b1b'
  on-primary-container: '#858383'
  inverse-primary: '#c8c6c5'
  secondary: '#735a3a'
  on-secondary: '#ffffff'
  secondary-container: '#fddab2'
  on-secondary-container: '#785e3e'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#1b1c19'
  on-tertiary-container: '#858480'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e5e2e1'
  primary-fixed-dim: '#c8c6c5'
  on-primary-fixed: '#1c1b1b'
  on-primary-fixed-variant: '#474746'
  secondary-fixed: '#ffddb6'
  secondary-fixed-dim: '#e2c19b'
  on-secondary-fixed: '#291801'
  on-secondary-fixed-variant: '#594325'
  tertiary-fixed: '#e5e2dd'
  tertiary-fixed-dim: '#c8c6c2'
  on-tertiary-fixed: '#1b1c19'
  on-tertiary-fixed-variant: '#474743'
  background: '#faf9f7'
  on-background: '#1a1c1b'
  surface-variant: '#e3e2e0'
typography:
  display-lg:
    fontFamily: Libre Caslon Text
    fontSize: 64px
    fontWeight: '400'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Libre Caslon Text
    fontSize: 40px
    fontWeight: '400'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Libre Caslon Text
    fontSize: 32px
    fontWeight: '400'
    lineHeight: '1.3'
  headline-sm:
    fontFamily: Libre Caslon Text
    fontSize: 24px
    fontWeight: '400'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-caps:
    fontFamily: Hanken Grotesk
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1.0'
    letterSpacing: 0.1em
spacing:
  unit: 8px
  container-max: 1200px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
---

## Brand & Style
The design system centers on **Sophisticated Minimalism**, reflecting the artisanal and intellectual nature of high-end gastronomy. The aesthetic balances the raw, earthy textures of Brazilian roots with the refined architectural elegance of Iberian and Italian traditions.

The user experience must feel exclusive yet welcoming, utilizing expansive whitespace to allow high-quality food photography to serve as the primary visual anchor. Transitions should be fluid and intentional, evoking the deliberate pace of a tasting menu. The interface avoids unnecessary decoration, relying instead on impeccable typography and a palette of tactile, organic tones.

## Colors
The palette is derived from natural elements—charcoal, stone, and gold—to create a sense of timeless luxury.

*   **Deep Charcoal (#1A1A1A):** Used for primary text and grounding elements. It provides a sharp, authoritative contrast against light backgrounds.
*   **Warm Stone Grey (#7D7C78):** A muted, earthy neutral used for secondary text, dividers, and subtle backgrounds to soften the interface.
*   **Muted Gold (#A68966):** An accent color used sparingly for calls to action, active states, and decorative highlights to signify exclusivity.
*   **Clean Off-White (#F9F8F6):** The primary canvas color. It is warmer than pure white, suggesting the texture of fine linen or limestone.

## Typography
The typographic hierarchy creates an editorial feel. **Libre Caslon Text** provides a literary, historical weight for headings, reflecting the "authorial" aspect of the chef's work. **Hanken Grotesk** offers a sharp, contemporary contrast for functional text, ensuring high legibility in menu descriptions and reservation flows.

Use `label-caps` for overlines, category tags, and small buttons to introduce a structured, modern rhythm to the page layouts.

## Layout & Spacing
This design system utilizes a **fixed-width grid** for desktop to maintain editorial control over line lengths and image placement. 

*   **Desktop:** 12-column grid with a 1200px max-width. Use generous vertical margins (minimum 120px between sections) to create a "gallery" feel.
*   **Mobile:** 4-column fluid grid. 
*   **Rhythm:** Use an 8px base unit. Component internal padding should be spacious (e.g., 24px or 32px) to prevent the UI from feeling cramped. Elements should often be center-aligned to evoke a formal menu structure.

## Elevation & Depth
In alignment with the minimalist and tactile theme, depth is communicated through **Tonal Layering** and **Subtle Textures** rather than heavy shadows.

*   **Surface Tiers:** Use the primary neutral (`#F9F8F6`) for the base. Use a slightly darker stone tint (`#F2F1EE`) for container elements like cards or inset sections.
*   **Borders:** Use thin (1px), low-contrast borders in Warm Stone Grey to define areas without creating visual noise.
*   **Interactivity:** Hover states should involve subtle shifts in background tone or a slight desaturation of images, rather than lifting the element off the page.

## Shapes
The design system employs **Sharp (0px)** roundedness. Right angles reinforce the architectural, sophisticated nature of the brand. This creates a sense of precision and formality. 

Images should maintain these hard edges, resembling framed photographs in an art gallery. The only exception is the use of circular or organic-shaped mask overlays for specific artisanal highlights (e.g., a signature ingredient close-up).

## Components

*   **Buttons:** Primary buttons use a solid Deep Charcoal background with Off-White text. Secondary buttons are ghost-style with a 1px Stone Grey border. Label-caps typography is used for button text to maintain a modern look.
*   **Inputs:** Minimalist underlines or 1px borders. Focus states transition the border color to Muted Gold. Labels always sit above the input in `label-caps`.
*   **Cards:** Borderless or defined by a subtle tonal background change. Imagery should occupy at least 60% of the card area.
*   **Lists (Menu Items):** Use a traditional dot-leader or wide-spacing layout. Dish names in `headline-sm`, descriptions in `body-md` (Stone Grey), and prices in `body-lg` (Charcoal).
*   **Reservations Widget:** A persistent, understated bar or floating action that uses the Muted Gold accent color to draw attention without breaking the minimalist aesthetic.
*   **Navigation:** A clean, centered top-bar with generous letter-spacing. On scroll, it transitions to a semi-transparent Off-White with a thin bottom divider.