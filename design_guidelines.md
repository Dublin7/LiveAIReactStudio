# LiveReact Studio - Design Guidelines (Cyberpunk Edition)

## Design Approach: Cyberpunk IDE
**Reference**: VS Code + Cyberpunk 2077 UI aesthetic
**Rationale**: Utility-focused productivity tool with vibrant neon accents that create visual excitement without compromising readability. Drawing from established IDE patterns ensures efficiency while neon purple/yellow/magenta create a distinctive cyberpunk identity.

## Core Design Principles
1. **High Contrast Neons**: Vibrant accent colors against deep blacks for cyberpunk aesthetic
2. **Glowing Elements**: Strategic use of glow effects on active/interactive elements
3. **Information Density**: Maximize code/preview space with efficient layouts
4. **Visual Hierarchy**: Neon colors guide attention to active states and primary actions

## Color System

**Dark Base Palette**:
- Primary background: Near-black (`bg-gray-950`, `bg-black`)
- Secondary panels: Deep charcoal (`bg-gray-900`)
- Borders/dividers: Dark gray with subtle neon tint (`border-gray-800`)

**Neon Accent Colors**:
- **Primary (Purple)**: `purple-500`, `purple-400` - Active files, primary buttons, focus states
- **Secondary (Magenta)**: `fuchsia-500`, `pink-500` - Hover states, warnings, secondary actions
- **Tertiary (Yellow)**: `yellow-400`, `amber-400` - Highlights, folder icons, success states
- Text on dark: `text-gray-100` primary, `text-gray-400` secondary

**Glow Effects**: Use `box-shadow` with neon colors at 50% opacity for active elements, hover states, and focus rings

## Typography System

**Font Stack**:
- Code: `font-mono` - JetBrains Mono, Fira Code, Consolas
- UI: `font-sans` - Inter, system-ui

**Type Scale**:
- Panel headers: `text-xs uppercase tracking-widest` (all caps, spaced)
- File names/buttons: `text-sm`
- Console output: `text-xs font-mono`
- Icons: 18-20px (slightly larger for neon aesthetic)

## Layout System

**Spacing Primitives**: Tailwind units of **2, 3, 4, 6** (consistent with existing)
- Compact: `p-2`, `gap-2` (toolbar, icons)
- Standard: `p-4`, `gap-4` (panels)
- Generous: `p-6` (section separation)

**Grid Structure** (unchanged):
```
Toolbar (h-14) - slightly taller for neon buttons
File Tree (w-64) | Monaco Editor (flex-1) | Preview (w-96/flex)
                 | Console (h-48 collapsed)
```

**Panel Dimensions**:
- Toolbar: `h-14` (56px - accommodate glowing buttons)
- File explorer: `w-64` default, resizable 200-400px
- Preview: `w-96` to `w-1/2`, resizable
- Console: `h-48` expanded, `h-12` collapsed header

## Component Library

### Toolbar
- Container: `h-14 bg-black border-b border-purple-900/50 px-4 flex items-center gap-3`
- Primary button: `px-4 py-2 rounded bg-purple-600 text-white` with purple glow on hover
- Secondary button: `px-4 py-2 rounded border border-purple-500 text-purple-400` with subtle glow
- Icon buttons: `w-10 h-10 rounded hover:bg-purple-900/30`
- Active states: Purple glow effect (`shadow-lg shadow-purple-500/50`)

### File Explorer
- Container: `bg-gray-950 border-r border-gray-800`
- Header: `h-12 px-4 bg-gray-900 border-b border-purple-900/30 text-xs uppercase tracking-widest text-purple-400`
- Tree item: `px-4 py-2 hover:bg-purple-900/20 cursor-pointer flex items-center gap-2 text-sm`
- Active file: `bg-purple-900/30 text-purple-400 border-l-2 border-purple-500` with subtle purple glow
- Folder icons: Yellow (`text-yellow-400`), chevron icons magenta when expanded
- Nested indent: `pl-6` per level

### Monaco Editor Container
- Wrapper: `bg-gray-950 flex-1` (Monaco theme: dark with custom token colors)
- Suggest purple syntax highlighting for keywords, magenta for strings, yellow for functions

### Preview Panel
- Container: `bg-gray-950 border-l border-gray-800 flex flex-col`
- Header: `h-12 px-4 bg-gray-900 border-b border-fuchsia-900/30 text-xs uppercase text-fuchsia-400 flex items-center justify-between`
- Iframe wrapper: `flex-1 bg-white border border-fuchsia-500/20`
- URL bar: Dark input with magenta focus ring
- Refresh button: Magenta accent with glow

### Console Panel
- Container: `border-t border-gray-800 bg-black`
- Header: `h-12 px-4 bg-gray-900 border-b border-yellow-900/30 flex items-center justify-between`
- Toggle button: Yellow accent (`text-yellow-400`) with glow on hover
- Log entries: `px-4 py-2 font-mono text-xs border-b border-gray-900`
- Log types: 
  - `.log`: Gray-white text
  - `.warn`: Yellow (`text-yellow-400`) with yellow glow
  - `.error`: Magenta/pink (`text-fuchsia-400`) with pink glow
  - `.info`: Purple (`text-purple-400`)

### Resizable Handles
- Handle: `w-1 bg-gray-800 hover:bg-purple-500 hover:shadow-lg hover:shadow-purple-500/50 cursor-col-resize transition-all`
- Active dragging: Full purple glow effect

### Modals & Overlays
- Backdrop: `bg-black/70 backdrop-blur-md`
- Modal: `bg-gray-900 rounded-lg border-2 border-purple-500/50 shadow-2xl shadow-purple-500/20 p-6`
- Dropdown: `bg-gray-950 border border-purple-500/30 rounded shadow-xl shadow-purple-500/10`
- Menu items: `px-4 py-2 hover:bg-purple-900/30 text-sm`

## Interaction Patterns

**Focus States**: 
- Purple ring with glow: `focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-black focus:shadow-lg focus:shadow-purple-500/30`

**Hover States**:
- Buttons: Background shift + glow intensifies
- File items: Subtle purple tint background
- Console entries: Slight brightness increase
- All interactive elements: Smooth color transitions (150ms)

**Active States**:
- Purple glow for primary actions
- Magenta glow for secondary/dangerous actions
- Yellow glow for success/completion

**Loading States**:
- Spinner: Animated gradient (purple → magenta → yellow)
- Skeleton: `bg-gray-800 animate-pulse` with purple shimmer overlay

## Animations (Minimal)
- Panel resize: Smooth 200ms ease
- Console toggle: 200ms slide + fade
- Glow effects: 150ms ease on hover
- Modal enter: Fade + scale (200ms) with purple glow fade-in
- NO animations on typing or code changes

## Accessibility
- Maintain WCAG AAA contrast ratios (neon colors against black backgrounds meet this)
- Keyboard navigation: Tab order follows visual hierarchy
- Screen reader labels for all icon buttons
- Reduced motion: Disable glows and transitions when `prefers-reduced-motion`
- Focus indicators always visible (purple rings)

## Cyberpunk Visual Enhancements
- **Scanlines** (optional subtle overlay): 1px horizontal lines at 5% opacity for retro-futuristic feel
- **Glow intensity**: More pronounced on primary actions, subtle on hover states
- **Corner accents**: Small angled cuts on modal corners (optional)
- **Typography**: Slightly increased letter-spacing for futuristic feel (`tracking-wide` on headers)

This design balances productivity with vibrant cyberpunk aesthetics—neon accents guide user attention while maintaining code editor efficiency and readability.