# Dialog

Import: `mosuk-ui/components/dialog`

```tsx
import { Dialog } from 'mosuk-ui/components/Dialog';
import { Button } from 'mosuk-ui/components/Button';
```

## Usage

Compound: `Dialog` → `Dialog.Open` / `Dialog.Viewport` → Backdrop + Popup (Header / Body / Footer) → `Dialog.Close`.

Prefer `Button` for Open / Close actions.

## Anti-patterns

- Do not invent a one-shot `isOpen` API if the compound Open/Close pattern is the public surface.
- Do not restyle built-in hosts with random `action-fill-*` when `Button` exists.
