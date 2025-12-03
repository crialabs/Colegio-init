---
title: UI Package - Technical Documentation
component_path: packages/ui
version: 1.0
date_created: 2025-09-02
last_updated: 2025-09-02
owner: Makerkit Team
tags:
  [
    component,
    ui,
    library,
    typescript,
    react,
    shadcn,
    documentation,
    architecture,
  ]
---

# UI Package Documentation

The `@kit/ui` package provides a comprehensive set of reusable UI components, hooks, and utilities for Makerkit-based applications. It is designed for rapid development, consistent design, and seamless integration with Next.js, TailwindCSS, and Shadcn UI. The package supports both marketing and application interfaces, with a focus on maintainability, extensibility, and developer experience.

## 1. Component Overview

### Purpose/Responsibility

- OVR-001: Centralizes all shared UI components for the monorepo, including marketing, application, and Shadcn-based elements.
- OVR-002: Scope includes React components, hooks, and utility functions for UI logic. Excludes business logic and feature-specific state management.
- OVR-003: Serves as the primary UI layer for all Makerkit apps, ensuring design consistency and rapid prototyping. Integrates with feature packages and external libraries.

## 2. Architecture Section

- ARC-001: Uses composition and modular design patterns. Shadcn UI components are wrapped/adapted for project needs. Context API is used for stateful UI (e.g., sidebar).
- ARC-002: Internal dependencies: React, TailwindCSS, Shadcn UI, Makerkit feature packages. External dependencies: Next.js, Supabase (indirect), i18n, Drizzle ORM (for types).
- ARC-003: Components interact via props, context, and hooks. Utilities provide helper functions for UI logic. No direct data access or business logic.
- ARC-004: See diagrams below for structure and relationships.
- ARC-005: Mermaid diagrams illustrate main component groups, dependencies, and data flow.

### Component Structure and Dependencies Diagram

```mermaid
graph TD
    subgraph "UI Package"
        A[UI Components] --> B[Hooks]
        A --> C[Utilities]
        A --> D[Context]
        A --> E[Marketing Components]
        A --> F[Shadcn Components]
    end

    subgraph "External Dependencies"
        G[React]
        H[TailwindCSS]
        I[Shadcn UI]
        J[Next.js]
        K[i18n]
    end

    A --> G
    A --> H
    F --> I
    A --> J
    A --> K

    classDiagram
        class UIComponent {
            +props: Props
            +render(): JSX.Element
        }
        class Hook {
            +useFeature(): ReturnType
        }
        class Utility {
            +fn(...args): ReturnType
        }
        class Context {
            +Provider
            +Consumer
        }
        UIComponent --> Hook
        UIComponent --> Utility
        UIComponent --> Context
        UIComponent --> UIComponent
```

## 3. Interface Documentation

- INT-001: All components export standard React interfaces (props, children, event handlers).
- INT-002: See method/property reference table below for key components and hooks.
- INT-003: Event handling via props, context, and callback functions.

| Method/Property     | Purpose                   | Parameters      | Return Type | Usage Notes                 |
| ------------------- | ------------------------- | --------------- | ----------- | --------------------------- |
| `card-button`       | Actionable card UI        | props           | JSX.Element | Used for dashboard actions  |
| `sidebar`           | App navigation            | props, context  | JSX.Element | Uses SidebarContext         |
| `spinner`           | Loading indicator         | props           | JSX.Element | For async UI states         |
| `use-mobile`        | Detect mobile viewport    | none            | boolean     | Used for responsive logic   |
| `feature-card`      | Marketing feature display | props           | JSX.Element | Used in landing pages       |
| `cookie-banner`     | Cookie consent UI         | props           | JSX.Element | Integrates with app config  |
| `global-loader`     | Global loading overlay    | props           | JSX.Element | For app-wide loading states |
| `mode-toggle`       | Theme switcher            | props           | JSX.Element | Light/dark mode toggle      |
| `language-selector` | i18n language picker      | props           | JSX.Element | Integrates with i18n        |
| `shadcn/button`     | Standard button           | props           | JSX.Element | Shadcn UI base button       |
| `shadcn/dialog`     | Modal dialog              | props           | JSX.Element | Shadcn UI modal             |
| `sidebar.context`   | Sidebar state provider    | children, value | JSX.Element | Context API usage           |

## 4. Implementation Details

- IMP-001: Main classes are React function components, hooks, and context providers. Responsibilities are UI rendering, stateful UI logic, and composition.
- IMP-002: No special configuration required; components are imported and used directly. Some components (e.g., language-selector) require i18n setup.
- IMP-003: Key logic includes responsive design (use-mobile), context-driven navigation (sidebar), and composition of Shadcn UI elements.
- IMP-004: Performance is optimized via memoization, lazy rendering, and minimal re-renders. Bottlenecks may occur with large data tables or overlays.

## 5. Usage Examples

### Basic Usage

```tsx
import { CardButton } from '@kit/ui/makerkit/card-button';

<CardButton label="Click Me" onClick={handleClick} />;
```

### Advanced Usage

```tsx
import { SidebarProvider } from '@kit/ui/makerkit/context/sidebar.context';
import { Sidebar } from '@kit/ui/makerkit/sidebar';

<SidebarProvider>
  <Sidebar />
  {/* App content */}
</SidebarProvider>;
```

```tsx
import { useMobile } from '@kit/ui/hooks/use-mobile';

const isMobile = useMobile();
if (isMobile) {
  // Render mobile UI
}
```

- USE-001: Import components from `@kit/ui/makerkit/` or `@kit/ui/shadcn/` as needed.
- USE-002: Wrap app sections with context providers for stateful UI.
- USE-003: Use hooks/utilities for responsive and dynamic UI logic.

## 6. Quality Attributes

- QUA-001: Security: No direct data access; relies on parent app for auth/data protection.
- QUA-002: Performance: Memoized components, lazy rendering, minimal dependencies.
- QUA-003: Reliability: Stateless components, context for stateful UI, tested with Playwright.
- QUA-004: Maintainability: Modular structure, clear naming, TypeScript types, ESLint/Prettier enforced.
- QUA-005: Extensibility: Easy to add new components, override styles, and extend context/hooks.

## 7. Design System

The UI package implements a comprehensive design system built on top of Shadcn UI and TailwindCSS v4, providing consistent visual language, patterns, and components across all applications.

### 7.1 Design Tokens

#### Color Palette

The design system uses a semantic color approach with CSS custom properties:

```css
/* Primary Colors */
--background: Light/dark adaptive background --foreground: Primary text color
  --primary: Brand primary color --primary-foreground: Text on primary
  background /* UI Colors */ --card: Card background --card-foreground: Card
  text --popover: Popover background --popover-foreground: Popover text
  --secondary: Secondary actions --secondary-foreground: Secondary text
  --muted: Subdued backgrounds --muted-foreground: Subdued text
  --accent: Highlight color --accent-foreground: Accent text
  /* Feedback Colors */ --destructive: Error/danger states
  --destructive-foreground: Error text /* Interface Colors */ --border: Border
  color --input: Input field borders --ring: Focus ring color /* Chart Colors */
  --chart-1 through --chart-5: Data visualization;
```

#### Typography Scale

```css
/* Font Families */
--font-sans: System font stack with fallbacks --font-heading: Heading-specific
  font /* Typography follows TailwindCSS scale */ text-xs: 0.75rem (12px)
  text-sm: 0.875rem (14px) text-base: 1rem (16px) text-lg: 1.125rem (18px)
  text-xl: 1.25rem (20px) text-2xl: 1.5rem (24px) text-3xl: 1.875rem (30px);
```

#### Spacing & Layout

```css
/* Border Radius */
--radius: Base radius value --radius-sm: calc(var(--radius) - 4px)
  --radius-md: calc(var(--radius) - 2px) --radius-lg: var(--radius)
  /* Spacing follows TailwindCSS scale */ 0.5: 0.125rem (2px) 1: 0.25rem (4px)
  2: 0.5rem (8px) 3: 0.75rem (12px) 4: 1rem (16px) 6: 1.5rem (24px) 8: 2rem
  (32px);
```

### 7.2 Component Variants

#### Button Variants

```tsx
// Visual variants
default: Primary brand button
destructive: Error/danger actions
outline: Secondary outlined button
secondary: Subtle secondary actions
ghost: Minimal hover-only button
link: Text link styling

// Size variants
sm: Small button (h-8, px-3, text-xs)
default: Standard button (h-9, px-4, py-2)
lg: Large button (h-10, px-8)
icon: Square icon button (h-9, w-9)
```

#### Badge Variants

```tsx
default: Primary badge
secondary: Subtle badge
destructive: Error/warning badge
outline: Outlined badge
```

#### Alert Variants

```tsx
default: Informational alert
destructive: Error/warning alert
```

### 7.3 Animation System

```css
/* Built-in animations */
--animate-accordion-down: Smooth accordion expand --animate-accordion-up: Smooth
  accordion collapse --animate-fade-up: Content entrance animation
  --animate-fade-down: Content exit animation /* Transition standards */
  transition-colors: Color transitions (0.15s) transition-all: All properties
  (0.15s);
```

### 7.4 Component Composition Patterns

#### Compound Components

Many components follow compound patterns for flexibility:

```tsx
<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
    <CardDescription>Description</CardDescription>
  </CardHeader>
  <CardContent>Content</CardContent>
  <CardFooter>Actions</CardFooter>
</Card>
```

#### Polymorphic Components

Components support `asChild` prop for composition:
  
```tsx
<Button asChild>
  <Link href="/dashboard">Dashboard</Link>
</Button>
```

#### Variant-driven Design

Using `class-variance-authority` for consistent variants:

```tsx
const buttonVariants = cva(baseClasses, {
  variants: { variant: {...}, size: {...} },
  defaultVariants: { variant: 'default', size: 'default' }
});
```

### 7.5 Accessibility Standards

- DSN-001: All interactive components support keyboard navigation
- DSN-002: Focus indicators use consistent ring styles
- DSN-003: Color contrast meets WCAG 2.1 AA standards
- DSN-004: Screen reader support via semantic HTML and ARIA
- DSN-005: Dark mode support with system preference detection

### 7.6 Responsive Design Principles

- DSN-006: Mobile-first approach with `useMobile` hook
- DSN-007: Consistent breakpoints (sm: 640px, md: 768px, lg: 1024px, xl: 1280px)
- DSN-008: Adaptive layouts using CSS Grid and Flexbox
- DSN-009: Touch-friendly interactive elements (44px minimum)

### 7.7 Theme Customization

#### Light/Dark Mode

```tsx
// Automatic theme detection
<ThemeProvider attribute="class" defaultTheme="system">
  <App />
</ThemeProvider>

// Manual toggle
<ModeToggle />
```

#### Custom Themes

Override CSS custom properties:

```css
:root {
  --primary: hsl(your-brand-color);
  --radius: 0.5rem;
}
```

### 7.8 Design System Governance

- DSN-010: Component changes require design review
- DSN-011: New components follow established patterns
- DSN-012: Breaking changes require migration guide
- DSN-013: Visual regression testing via Playwright
- DSN-014: Design tokens centralized in theme files

## 8. Reference Information

- REF-001: Dependencies:
  - React (v18+)
  - TailwindCSS (v4)
  - Shadcn UI (latest)
  - Next.js (v15)
  - i18n (latest)
  - class-variance-authority
  - @radix-ui/\* (component primitives)
- REF-002: No runtime configuration required; some components require i18n or theme setup.
- REF-003: Testing via Playwright in `apps/e2e/`.
- REF-004: Troubleshooting: Ensure peer dependencies are installed; check for missing context providers.
- REF-005: Related docs: Makerkit blog, Shadcn UI docs, Next.js docs, TailwindCSS docs.
- REF-006: Change history: See repo commits and changelog for updates.
