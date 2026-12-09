---
trigger: always_on
---

# Ozone Design System Guidelines

- **Touch-first, not compact**: Ozone was developed for Touch. Prioritize room to breathe, comfort, and generous tap targets (medium-to-large elements) over dense/compact layouts so components stay fluent across mobile and desktop.
- **Use Ozone primitives**:
  - Use `<Indicator />` / `<InlineIndicator />` for transient counts and live status dots.
  - Use `<Badge />` for category, status, or tier tags (e.g., `PRO`, `SOON`).
  - Use `<PillButton />` (`@/components/primitives/PillButton`) for touch-first soft-surface circular/pill header and toolbar buttons (`iconOnly` for circles, default for labeled pills).
  - Use Ozone `<Button />`, `<Dialog />`, and `<Icon />` instead of ad-hoc styled elements.
- **Clean headers & no emojis**: Keep modal/dialog headers clean without decorative icons or unnecessary supportive text, and never use emojis in Ozone UI.
- **Intentionality & no "sprinkles"**: Every visual element, color, and motion must serve a clear purpose. Avoid decorative color bars, unnecessary dividers, and `"Option A / Option B"` slash labels (pick one standard term).
- **Envelopes, Headers & Footers**:
  - Use `<Card variant="envelope" trayHeader={...} />` (or `envelope-flush`) for sections, placing section titles in `trayHeader`.
  - Use `<ModuleHeader />` for sticky edge-to-edge module breadcrumbs (except Calendar), replacing duplicate page titles.
  - Use `<ActionFooter bordered />` for modal/drawer/card commit footers.
- **Auto-save & Empty States**: Auto-save toggles, switches, and selects; place explicit `Save` in `<ModuleHeader right={...} />` instead of repeating `Save` per section. Hide top-right section action buttons while `<EmptyState />` with an action is active.
- **Actionable Icons & Upgrades**: Prefer filled icons over outlined icons on actionable buttons, and use amber/orange (`bg-amber-500`) for `Upgrade` / `PRO` CTAs.

### Envelope Trays & Lists
- **No Card-Inside-a-Card**: Render `divide-y` lists directly inside `<Card variant="envelope">` (using `-m-4 sm:-m-5` if needed) rather than wrapping them in an extra bordered `rounded-2xl` box.
- **Tray Header Actions**: Place section-level primary/destructive actions (e.g. `Sign Out All Other Devices`) in the tray's `trayHeader` (upper right), not in a separate row with supportive text.
- **Tray Footer Pagination**: Place `<Pagination>` in `trayFooter` with `className="!border-0 !bg-transparent !shadow-none !p-0"` so the tray itself encloses the controls cleanly.

### SmartSpace & Portaled Overlays
- **Escape Overflow Clipping**: All dropdowns, selects, comboboxes, and popovers (`CustomSelect`, `Combobox`, `Popover`, `DropdownMenu`) MUST portal their floating menu to `document.body` (`createPortal(..., document.body)`) using `position: fixed` coordinates from `getBoundingClientRect()` and `z-[9999]`, so they are never clipped by modal headers or `overflow-y-auto` containers.

### Multi-Tab Dialogs & Transitions
- **Viewport-Relative Height**: Multi-tab dialogs MUST use a fixed viewport-relative height (e.g., `h-[90vh] md:h-[78vh]`) instead of content-driven `max-h-[...]` so the modal never jumps in size when switching tabs.
- **Sidebar Navigation & Spring Pill**: For 4+ section dialogs, use a left-sidebar navigation (`md:w-52`) with a Framer Motion `layoutId` spring pill (`stiffness: 420, damping: 32`) on the active item.
