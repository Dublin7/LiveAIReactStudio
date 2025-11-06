# LiveReact Studio - Design Guidelines

## Design Approach: IDE Design System
**Reference**: VS Code, CodeSandbox, StackBlitz (productivity-focused code editors)
**Rationale**: This is a utility-focused productivity tool where efficiency, learnability, and visual clarity are paramount. Drawing from established IDE patterns ensures familiarity while the cyan/glow accents add modern distinction.

## Core Design Principles
1. **Information Density**: Maximize usable screen space for code and preview
2. **Visual Hierarchy**: Clear distinction between interactive elements and content areas
3. **Consistent Patterns**: Predictable behavior across all panels and interactions
4. **Performance Feel**: Instant visual feedback, smooth transitions

## Color & Theme Strategy
**Dark Theme (Primary)**:
- Background: Deep charcoal/near-black (`bg-gray-900`, `bg-gray-950`)
- Panel separators: Subtle borders (`border-gray-800`, `border-gray-700`)
- Cyan/glow accents: Active states, highlights, focus indicators (`cyan-400`, `cyan-500`)
- Interactive elements: Cyan hover states with subtle glow effect
- Text: High contrast white/gray scale (`text-gray-100` for primary, `text-gray-400` for secondary)

**Light Theme (Secondary)**:
- Background: Pure white/light gray (`bg-white`, `bg-gray-50`)
- Accents: Darker cyan (`cyan-600`, `cyan-700`)
- Text: Dark gray scale for readability

## Typography System
**Font Stack**: System fonts for performance (use default sans-serif stack)
- **Code**: `font-mono` - Monaco, Consolas, 'Courier New'
- **UI Elements**: `font-sans` - Inter, system-ui, -apple-system

**Type Scale**:
- Toolbar buttons/labels: `text-sm` (14px)
- File names/tree items: `text-sm` (14px)
- Panel headers: `text-xs uppercase tracking-wide` (12px, all caps)
- Console output: `text-xs font-mono` (12px)
- Icons: 16-20px (use consistent sizing)

## Layout System
**Spacing Primitives**: Use Tailwind units of **2, 3, 4, 6, 8** for consistency
- Tight spacing: `p-2`, `gap-2` (8px) - toolbar buttons, icon padding
- Standard spacing: `p-4`, `gap-4` (16px) - panel padding, component gaps
- Generous spacing: `p-6`, `gap-6` (24px) - section separation

**Grid Structure**:
```
┌─────────────────────────────────────────┐
│  Toolbar (h-12)                         │ ← Fixed height
├──────┬────────────────────┬─────────────┤
│ File │                    │             │
│ Tree │   Monaco Editor    │   Preview   │
│ (w)  │      (flex-1)      │   (w/flex)  │
│      ├────────────────────┤             │
│      │   Console Panel    │             │
│      │   (h-collapsed)    │             │
└──────┴────────────────────┴─────────────┘
```

**Panel Widths**:
- File explorer: `w-64` (256px) default, resizable 200-400px
- Preview pane: `w-96` to `w-1/2` (384px - 50%) default, resizable
- Editor: `flex-1` (fills remaining space)
- Console: `h-48` (192px) default when expanded, `h-10` when collapsed

## Component Library

### Toolbar
- Fixed top bar: `h-12 bg-gray-900 border-b border-gray-800 px-4`
- Button group: `flex items-center gap-2`
- Buttons: `px-3 py-1.5 rounded text-sm hover:bg-gray-800 transition-colors`
- Active button: `bg-cyan-600 hover:bg-cyan-500`
- Icon buttons: `w-8 h-8 rounded flex items-center justify-center`

### File Explorer
- Container: `bg-gray-900 border-r border-gray-800 overflow-y-auto`
- Header: `h-10 px-4 flex items-center border-b border-gray-800 text-xs uppercase tracking-wide text-gray-400`
- Tree item: `px-4 py-1.5 hover:bg-gray-800 cursor-pointer text-sm flex items-center gap-2`
- Active file: `bg-gray-800 text-cyan-400 border-l-2 border-cyan-400`
- Folder indent: `pl-6` per level (24px nested indent)
- Icons: 16px, subtle gray (`text-gray-500`), folder icons yellow/blue when open

### Monaco Editor Container
- Wrapper: `bg-gray-900 flex-1 relative`
- No padding (Monaco handles its own spacing)
- Full height fill parent

### Preview Panel
- Container: `bg-gray-900 border-l border-gray-800 flex flex-col`
- Header: `h-10 px-4 flex items-center justify-between border-b border-gray-800 text-xs uppercase`
- Iframe wrapper: `flex-1 bg-white` (preview renders in light background by default)
- Loading state: Centered spinner with cyan accent

### Console Panel
- Collapsible bottom panel: `border-t border-gray-800 bg-gray-950`
- Header: `h-10 px-4 flex items-center justify-between border-b border-gray-800`
- Log entries: `px-4 py-2 text-xs font-mono border-b border-gray-800`
- Log types: `.log` white text, `.warn` yellow (`text-yellow-400`), `.error` red (`text-red-400`)
- Clear button: Small, subtle, right-aligned in header

### Resizable Handles
- Drag handle: `w-1 hover:w-2 bg-gray-800 hover:bg-cyan-500 transition-all cursor-col-resize`
- Visual feedback on hover: Slight glow effect on cyan
- Hit area: Minimum 8px for touch/mouse accuracy

### Modals & Dropdowns
- Modal backdrop: `bg-black/50 backdrop-blur-sm`
- Modal content: `bg-gray-900 rounded-lg border border-gray-800 shadow-2xl max-w-md`
- Dropdown menus: `bg-gray-900 border border-gray-800 rounded shadow-xl py-2`
- Menu items: `px-4 py-2 hover:bg-gray-800 text-sm cursor-pointer`

## Interaction Patterns

**Focus States**: 
- Cyan ring: `focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-gray-900`
- Subtle glow on focused inputs

**Hover States**:
- Buttons/items: Lighten background slightly (`hover:bg-gray-800`)
- Active elements: Cyan accent (`hover:text-cyan-400`)

**Loading States**:
- Spinner: Cyan colored, 20px, centered
- Skeleton screens: `bg-gray-800 animate-pulse` for file tree during load

## Animations (Minimal)
Use Framer Motion sparingly:
- Panel resize: Smooth spring animation on snap-to positions
- Console expand/collapse: 200ms ease transition
- File tree expand/collapse: 150ms ease
- Modal enter/exit: Fade + scale (duration: 200ms)
- NO animations on typing, code changes, or frequent interactions

## Accessibility
- All interactive elements keyboard navigable
- File tree: Arrow keys for navigation, Enter to open
- Editor: Full keyboard shortcuts (Monaco default)
- Console: Scrollable with keyboard
- Theme toggle: Accessible label and state announcement
- Minimum touch target: 40px for mobile (though desktop-focused)

## Responsive Considerations
**Desktop-First** (primary target: 1440px+):
- Minimum width: 1024px for usable experience
- Below 1024px: Stack panels vertically, collapse file explorer to overlay/drawer
- Mobile: Not primary target, but ensure toolbar remains functional

This design creates a professional, distraction-free coding environment with clear visual hierarchy and familiar IDE patterns while the cyan accents provide modern visual interest without compromising productivity.