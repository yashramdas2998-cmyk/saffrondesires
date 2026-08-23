---
name: ui-ux-pro-max
description: >-
  AI design intelligence for building professional UI/UX across multiple platforms and frameworks.
  Features 192 industry-specific reasoning rules, 79 UI styles (Bento grid, Claymorphism, Brutalism,
  Editorial, High-Density Terminal, Minimalist Canvas), 192 color palettes, 74 typography combinations,
  accessibility standards, and pre-delivery design checklists.
---

# UI UX Pro Max — Design Intelligence Engine

A comprehensive AI design intelligence framework that provides design system reasoning, component rules, color theory, typography pairings, and interaction models for building production-grade UI/UX.

---

## 1. Core Design Intelligence Principles

### The 6 Golden Rules of Professional UI
1. **Never Default to Generic AI Aesthetics**: Avoid saturated purple/pink glow gradients, floaty meaningless shapes, and generic sans-serif cards unless explicitly requested.
2. **Context-Driven Styling**:
   - **B2B SaaS / Enterprise**: High information density, clear typographic hierarchy, subtle border definitions (`border-slate-200/80` or `border-zinc-800`), monospaced data alignment, and accessible focus states.
   - **FinTech / Analytics**: Tabular figures (`tabular-nums`), WCAG-compliant dual-channel state colors (green/red paired with micro-directional icons), compact 24-28px row heights.
   - **Editorial / Portfolio**: Expressive typography pairing (Serif or Pixel display + geometric sans + handwritten annotations), tactile physical materials (washi tape, ruled lines, polaroids, stamp badges), generous spatial pacing.
   - **Developer Tools / AI**: Monospace code integration, instant keyboard shortcut cues (`⌘K`, `ESC`), real-time telemetry indicators, and collapsible inspector panels.
3. **Typography Mastery**:
   - Limit to 2–3 font families per application (Display/Headline + Body/UI + Code/Telemetry/Annotation).
   - Establish strict modular scale: `11px` (micro), `12px` (meta/badge), `14px` (body-sm), `16px` (body), `20px` (subhead), `28px` (h3), `36px` (h2), `48px-72px` (display h1).
   - Body line-height minimum: `1.5` to `1.6` for long reading; `1.2` for compact display headlines.
4. **Color Hierarchy & Semantics**:
   - **60-30-10 Rule**: 60% dominant canvas (e.g. warm cream `#FAF8F5` or dark slate `#121316`), 30% structural contrast (cards, borders, text `#334155`), 10% high-intent accent (e.g. Vermilion `#FF5722`, Electric Blue `#2547FA`, Emerald `#10B981`).
   - Contrast ratio: Minimum `4.5:1` for body text against backgrounds, `3:1` for large headlines and interactive boundaries.
5. **Tactile Interaction & Motion Physics**:
   - Use spring physics (`stiffness: 280-350, damping: 25-30`) over linear easing for natural responsiveness.
   - Hover states should provide spatial feedback (e.g., `-translate-y-0.5`, subtle shadow lift, border highlight).
   - Contextual custom cursors and keyboard accelerators for high-frequency operations.
6. **Zero Fluff & High Decision Quality**:
   - Replace generic mockup placeholders with real-world domain data, metrics, state machines (empty, loading, streaming, error, partial, success), and explicit ownership indicators.

---

## 2. UI Style Museum & Pattern Catalog

| Style Name | Key Visual Characteristics | Best Used For |
| :--- | :--- | :--- |
| **Living Canvas / Sketchbook** | Ruled/grid paper texture, washi tape, stamps, polaroids, handwriting annotations, reactive canvas physics | Creative portfolios, studio sites, design agency showcases |
| **Bento Grid** | Modular asymmetrical card clusters, nested pill badges, variable card spans | Product overview pages, feature summaries, personal homepages |
| **High-Density Terminal** | 24-28px compact rows, monospaced tabular data, instant hotkeys, dark-mode semantic deltas | Financial terminals, DevOps dashboards, hedge fund analytics |
| **Clean Modern SaaS** | Crisp 1px borders, subtle drop shadows, neutral zinc/slate palettes, bold sans headlines | B2B web apps, admin consoles, customer support tools |
| **Spatial Node Canvas** | Infinite pan/zoom canvas, bezier connectors, magnetic snap ports, live node telemetry | AI agent builders, workflow orchestrators, pipeline visualizers |

---

## 3. Pre-Delivery Quality Checklist

Before finalizing any UI component or page, verify against this checklist:

- [x] **No generic emojis as UI icons**: Use crisp, accessible SVG icons (Lucide, Heroicons, Phosphor) with consistent stroke widths.
- [x] **Clear Cursor & Interactive Affordance**: `cursor-pointer` or custom morphing cursor cues on all interactive elements.
- [x] **Keyboard Accessibility & Focus Traps**: Modals support `ESC` dismissal, trap focus cleanly, and restore body scroll upon closing.
- [x] **Responsive Breakpoints**: Seamless scaling across `375px` (mobile), `768px` (tablet), `1024px` (laptop), and `1440px` (desktop canvas).
- [x] **Dark / Light Contrast**: WCAG 2.1 AA compliant contrast ratios across all text states.
- [x] **Motion Preferences**: Respect `prefers-reduced-motion` for accessibility.
- [x] **Typographic Polish**: No truncated labels or awkward line wrapping on key value metrics and badge chips.
