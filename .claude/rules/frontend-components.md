---
paths:
  - 'packages/review-ui/**'
  - 'apps/**'
  - 'packages/core/src/reporters/html/**'
  - '**/*.tsx'
---

# Frontend and reusable component rules

Applies to every React/UI file. Goal: components that can be dropped in anywhere and customized
without editing their source.

## Reusability principles

1. **Compose, don't configure.** Prefer the compound component pattern over a prop-per-feature API.
2. **Headless logic, swappable UI.** Put behaviour (state, keyboard, ARIA) in a hook or context. Styling stays separate.
3. **Controlled and uncontrolled.** Support both (`value`/`onValueChange` and `defaultValue`).
4. **Polymorphism.** Allow an `asChild` or `as` prop so consumers choose the element without losing behaviour.
5. **No business logic in primitives.** Primitives know nothing about screenshots or ShiftLens. Domain components compose primitives.
6. **Forward refs and spread remaining props** (`...rest`) onto the root element; merge `className`; compose event handlers (call the consumer's handler, then ours).
7. **No hardcoded copy, colors, or sizes.** Take text via props/children, style via design tokens (CSS variables).
8. **Rule of three.** Extract a shared component on the second or third real use, not speculatively. But anything that is clearly a UI primitive (Accordion, Dialog, Tabs, Tooltip, Badge, Button) is built reusable from day one.

## Every state, every time (required)

A component that shows data, or does anything async, is not done until **every state it can be in is designed, built and tested**. The happy path alone is half a component.

### The states to cover

| State                  | What the user sees                                                                    | Notes                                                                                                                             |
| ---------------------- | ------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| **Idle / initial**     | What shows before anything is requested                                               | Often a prompt or call to action, never a blank box                                                                               |
| **Loading**            | A skeleton shaped like the real content, or a spinner for short actions               | Reserve the final size so nothing jumps (no layout shift). Show only after ~150 ms to avoid flashes. `aria-busy` on the region    |
| **Happy / success**    | The real content                                                                      | Includes realistic edge data: very long names, one item, hundreds of items                                                        |
| **Empty**              | A clear message that there is nothing yet, why, and what to do next                   | "Empty because new" and "empty because filtered" are different messages. Filtered empty offers "clear filters"                   |
| **Error**              | What went wrong in plain words, and a way out (Retry, Go back, help link)             | Never a raw stack trace or internal path. Keep any data that was already shown. Announce with `role="alert"`                      |
| **Partial**            | Some items loaded and some failed                                                     | Show what worked, mark what failed, offer retry per item. Never let one failure blank the whole list                              |
| **Disabled / read-only** | Controls that can't be used right now, and why                                      | Explain with a hint or tooltip; don't just grey it out                                                                            |
| **Pending action**     | A button or form while its action is running                                          | Block double submit, show progress on the control, keep focus in place. Optimistic updates roll back on failure                   |
| **Offline / slow**     | Where relevant: a slow or lost connection                                             | Timeouts end in the error state, never an endless spinner                                                                         |

Interactive controls also cover **hover, focus-visible, active, selected** and **invalid** (forms: field-level errors next to the field, a summary at the top, focus moves to the first error).

### How to build it

- Model async state as a **discriminated union**, never as separate booleans that can contradict each other:

  ```ts
  type AsyncState<T, E = AppError> =
    | { status: 'idle' }
    | { status: 'loading' }
    | { status: 'success'; data: T }
    | { status: 'empty' }
    | { status: 'error'; error: E; retry: () => void };
  ```

  Render with an exhaustive `switch` on `status` (with a `never` check), so adding a state is a compile error until every view handles it.

- Build the state views as **reusable primitives** in `components/ui/` (`Skeleton`, `EmptyState`, `ErrorState`, `Spinner`) with slots for title, description, icon and action. Feature components compose them; they don't hand-roll a new empty message each time.
- A **data-fetching component** is split in two: a container that owns the async state, and a presentational component that takes the state as props. The presentational one is then easy to render in every state for tests and previews.
- Every feature root sits inside an **error boundary** with a friendly fallback and a reset. Render errors never blank the whole page.
- The same rule applies to UI that isn't React, such as the static HTML report: no changes, only new pages, failed pages, a missing image and a very large number of changes are all designed states.

### Proving it

- Tests cover **each state** the component can reach: render it in loading, empty, error (and retry works), partial and success, plus one hostile-string render.
- Where the project has previews (a demo route or stories), add one preview per state so they can be checked by eye in light and dark mode and at mobile width.
- A PR that adds a data-driven component lists which states it covers in its description.

## Layers and folders

```
src/
  components/
    ui/                       generic primitives, zero domain knowledge
      accordion/
        accordion.tsx         root + context + compound parts
        accordion-item.tsx
        accordion-trigger.tsx
        accordion-content.tsx
        use-accordion.ts      headless state/keyboard logic
        accordion.test.tsx
        accordion.module.css
        index.ts              exports { Accordion } with parts attached
    domain/                   built from ui/ primitives (DiffViewer, StatusBadge)
  features/                   feature slices (review-queue/, page-diff/) with own components, hooks, types
  hooks/                      generic reusable hooks (useControllableState, useMediaQuery)
  lib/                        framework-agnostic helpers (format-path.ts)
  styles/                     tokens.css, globals.css
```

Dependency direction: `features` -> `components/domain` -> `components/ui` -> `hooks`/`lib`. Never upward.

## Compound component pattern (reference implementation)

Every multi-part component follows this shape:

```tsx
// accordion/index.ts
export const Accordion = Object.assign(AccordionRoot, {
  Item: AccordionItem,
  Trigger: AccordionTrigger,
  Content: AccordionContent,
});

// usage: works for single/multiple, controlled/uncontrolled, any content
<Accordion type="single" collapsible defaultValue="a">
  <Accordion.Item value="a">
    <Accordion.Trigger>Changed pages</Accordion.Trigger>
    <Accordion.Content>...</Accordion.Content>
  </Accordion.Item>
</Accordion>;
```

- State lives in the root and is shared through a typed context; a custom `useAccordionContext()` throws a clear error when used outside the root.
- Parts are independently stylable and orderable. Consumers can wrap or replace any part.
- The same approach applies to Tabs, Dialog, Menu, Select, Tree, Card, and so on.

## Component quality bar

- Function components + hooks only. Props typed with an exported interface; extend native element props (`ComponentPropsWithoutRef<'button'>`).
- A component does one thing. Over ~150 lines or more than ~7 props means split it.
- Side effects in `useEffect` only when syncing with external systems. Derive state during render instead. Always clean up subscriptions.
- Lists use stable ids as `key`, never array index for reorderable data.
- Every state is designed, built and tested (see "Every state, every time" above). Wrap feature roots in an error boundary.
- Prefer CSS variables and CSS Modules (or the chosen styling system) over inline styles. No `!important`.

## Accessibility (required, not optional)

- Semantic HTML first (`button`, `nav`, `main`, `ul`), ARIA only to fill gaps.
- Full keyboard support and visible focus. Follow the WAI-ARIA Authoring Practices pattern for each widget (roles, `aria-expanded`, `aria-controls`, roving tabindex, Escape to close).
- Manage focus for dialogs (trap and restore). Respect `prefers-reduced-motion` and `prefers-color-scheme`.
- Color is never the only signal. Meet WCAG 2.2 AA contrast.
- Every interactive element has an accessible name. Images have `alt`.

## Frontend security (see also security.md)

- No `dangerouslySetInnerHTML`, no `innerHTML`. Treat all config- and page-derived strings as untrusted text.
- Validate link schemes before rendering `href`. Add `rel="noopener noreferrer"` on external links.
- No secrets in client code. Do not store tokens in `localStorage`.

## Testing components

- Test behaviour through the DOM with Testing Library: roles and accessible names, not class names or implementation details.
- Cover: every UI state (loading, empty, error with retry, partial, success), keyboard interaction, controlled and uncontrolled modes, a11y (axe), and one malicious-string render (`<img onerror>` stays inert).
