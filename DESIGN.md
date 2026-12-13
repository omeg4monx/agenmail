---
version: alpha
name: AgentMail
description: Inbox infrastructure UI - light by default, full dark mode, mobile-first PWA, iOS-flavored, single accent.
colors:
  primary: "#0066cc"
  on-primary: "#ffffff"
  accent-dark: "#0a84ff"
  secondary: "#57575f"
  tertiary: "#63636d"
  success: "#1a7f37"
  warning: "#9a4a00"
  danger: "#d70015"
  light:
    canvas: "#f2f2f7"
    surface: "#ffffff"
    elevated: "#ffffff"
    label: "#0b0b0f"
    hairline: "rgba(60, 60, 67, 0.14)"
    accent-soft: "rgba(0, 122, 255, 0.12)"
    segment-track: "rgba(120, 120, 128, 0.18)"
    segment-active: "#ffffff"
  dark:
    canvas: "#050507"
    surface: "#101013"
    elevated: "#1a1a1f"
    label: "#f5f5f7"
    secondary: "#a1a1aa"
    tertiary: "#98989f"
    hairline: "rgba(255, 255, 255, 0.1)"
    accent-soft: "rgba(10, 132, 255, 0.16)"
    segment-track: "rgba(255, 255, 255, 0.08)"
    segment-active: "#2c2c31"
    success: "#3ddc6a"
    warning: "#ffb340"
    danger: "#ff6961"
typography:
  body-sm:
    fontFamily: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", system-ui, sans-serif
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", system-ui, sans-serif
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.6
  body-lg:
    fontFamily: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", system-ui, sans-serif
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", system-ui, sans-serif
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.2
  caption:
    fontFamily: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", system-ui, sans-serif
    fontSize: 11px
    fontWeight: 500
    lineHeight: 1.2
  mono:
    fontFamily: ui-monospace, "SF Mono", "JetBrains Mono", Menlo, monospace
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.5
rounded:
  sm: 9px
  md: 12px
  lg: 16px
  ios: 22px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  2xl: 32px
motion:
  state-change:
    duration: 200ms
    timingFunction: ease-out
  surface-enter:
    duration: 320ms
    timingFunction: cubic-bezier(0.32, 0.72, 0, 1)
  content-rise:
    duration: 420ms
    timingFunction: cubic-bezier(0.32, 0.72, 0, 1)
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.full}"
    padding: 12px
    typography: "{typography.label}"
  icon-button:
    backgroundColor: "{colors.light.segment-track}"
    textColor: "{colors.light.label}"
    rounded: "{rounded.full}"
    size: 36px
  segmented-control:
    backgroundColor: "{colors.light.segment-track}"
    textColor: "{colors.light.label}"
    rounded: "{rounded.md}"
    padding: 4px
  card:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.label}"
    rounded: "{rounded.md}"
    padding: 16px
  avatar:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.full}"
    size: 36px
---

## Overview

AgentMail is inbox infrastructure: real mailboxes on your own domains, readable as structured JSON. The audience is developers wiring mail into their own agents, so the interface should feel like a precise instrument. Character: quiet, exact, a little cool. Default mode is light, because the product is also installed as a PWA on phones and used in daylight; dark mode is a full peer theme for night work, not a stripped-down variant.

## Colors

Two complete themes. `:root` holds the light theme, `[data-theme="dark"]` overrides it. One neutral ramp per theme, one blue accent (`#0066cc` light, `#0a84ff` dark) reserved for the primary action, the selection, and the one number that matters. Semantic colors carry meaning only, never decoration.

- Light: canvas `#f2f2f7`, surface `#ffffff`, label `#0b0b0f`, hairline `rgba(60,60,67,.14)`.
- Dark: canvas `#050507`, surface `#101013`, label `#f5f5f7`, hairline `rgba(255,255,255,.1)`.
- Email bodies are the exception: sender HTML renders on a forced white surface (`.email-surface`) in both themes, so untrusted mail can never restyle the app chrome.

## Typography

The system SF stack first, then Segoe UI, then system-ui. A mono partner for addresses, tokens and code. Tight scale: 11, 12, 13, 14, 15 with rare display steps. Hierarchy comes from size and color, not heavy weights.

## Layout

Mobile-first. Base styles target small screens, and `sm:`/`md:` breakpoints widen them. Safe-area padding (`pb-safe`, `pt-safe`, `env(safe-area-inset-*)`) is required for installed PWA and notch contexts. Content is capped for readability on desktop: inbox shells around 520-760px, dashboard around 520px.

## Elevation & Depth

Light mode uses a soft two-layer neutral shadow (`--shadow-card`) on raised cards and sheets. Dark mode gets depth from surface steps and 1px hairlines instead of shadows. A glass layer (`backdrop-filter: saturate(180%) blur(20px)`) is used for floating chrome over content.

## Shapes

iOS-flavored rounding: pills (`full`) for controls and avatars, 12px for cards and surfaces, 9px for the inner segment thumb, 22px for sheet corners (`rounded-ios`, 28px on mobile sheets). Nested radius stays consistent: inner = outer minus padding.

## Motion & Micro-interaction

Short and functional: 200ms fades, 320ms sheets, 420ms content rise, on `cubic-bezier(0.32, 0.72, 0, 1)`. Nothing loops except ambient background float, and `prefers-reduced-motion: reduce` disables every animation.

## Voice & Content Strategy

Plain, specific product copy. Labels name the thing (`Search`, `Inbox`, `Dashboard`), not a slogan. Errors say what failed and what to do next.

## Components

- Buttons: pill shape. Accent fill for the single primary action, `accent-soft` tint for secondary icon buttons.
- Segmented control: track with a raised thumb, 13px medium labels with counts.
- Cards and sheets: surface fill, hairline border, 12px radius (sheets 28px top corners on mobile), 16px padding.
- Avatars: deterministic gradient from the address, initials in white, 36px default.

## Contrast and color roles

Every text role is measured, not eyeballed. Target WCAG 2.2 AA (4.5:1) for normal text:

- Light on `#ffffff`: label 19.6:1, secondary 6.6:1, tertiary 5.0:1, primary 5.6:1 (and white on primary 5.6:1), danger 5.4:1, warning 6.3:1, success 5.1:1.
- Dark on `#101013`: label 17.5:1, secondary 7.4:1, tertiary 6.6:1, primary 5.2:1, danger 6.7:1, warning 10.7:1, success 10.5:1.

Semantic hues are kept far apart so a color never means two things: warning and danger differ by at least 22 degrees of hue in light and 33 in dark, and each is also separated from success by more than 100 degrees. Warning is amber-brown (caution), danger is red (error or destructive), success is green (done). Never use semantic color as decoration, and never rely on color alone: pair it with an icon or a word.

## Do's and Don'ts

- Do keep the chrome neutral and let the accent mark only one thing per screen.
- Do define every new surface in both themes. A light-only or dark-only token is a bug.
- Do respect safe areas, viewport units (`dvh`), and reduced motion.
- Do keep untrusted email HTML inside the white `.email-surface` sandbox.
- Don't add a second accent hue, gradient text, glowing shadows or decorative blobs.
- Don't add a library for a cosmetic effect.
- Don't cache `/api/*` responses in the service worker: mail is private and must stay fresh.
