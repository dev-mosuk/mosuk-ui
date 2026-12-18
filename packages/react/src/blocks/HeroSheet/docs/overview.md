# HeroSheet

Import: `mosuk-ui/blocks/HeroSheet`

```tsx
import { HeroSheet } from 'mosuk-ui/blocks/HeroSheet';
```

Legacy (deprecated): `mosuk-ui/blocks/hero-sheet` — same API, prefer PascalCase path.

## Usage

Mobile pattern: hero plane, backdrop, and a sheet that rides over it. `--hero-sheet-progress` (0…1) is set on the root for chrome/radius sync.

```tsx
'use client';

import classNames from 'classnames';
import { HeroSheet } from 'mosuk-ui/blocks/HeroSheet';
import type { CSSProperties } from 'react';

const sheetRadius =
  'calc(var(--radius-2xl) * min(1, max(0, (1 - var(--hero-sheet-progress)) / 0.1)))';

const sheetStyle = {
  borderTopLeftRadius: sheetRadius,
  borderTopRightRadius: sheetRadius,
} satisfies CSSProperties;

export default function Example() {
  return (
    <HeroSheet
      direction={HeroSheet.ENUMS.Direction.Bottom}
      variant={HeroSheet.ENUMS.Variant.Primary}
    >
      <HeroSheet.Hero>{/* hero content */}</HeroSheet.Hero>
      <HeroSheet.Backdrop />
      <HeroSheet.Sheet as='main' style={sheetStyle}>
        <HeroSheet.Sheet.Handle />
        {/* sheet content */}
      </HeroSheet.Sheet>
    </HeroSheet>
  );
}
```

## Compound

| Slot | Role |
| --- | --- |
| `HeroSheet` | root + provider |
| `HeroSheet.Hero` | stage / hero plane |
| `HeroSheet.Backdrop` | overlay (sibling of Hero or inside it) |
| `HeroSheet.Sheet` | sliding panel |
| `HeroSheet.Sheet.Handle` | drag handle |

## Props (root)

| Prop | Notes |
| --- | --- |
| `direction` | `top` \| `left` \| `right` \| `bottom` (or `HeroSheet.ENUMS.Direction`) |
| `variant` | `primary` \| `secondary` \| `tertiary` |
| `mode` | `default` \| `free` |
| `openThreshold` / `closeThreshold` | numbers |
| `isOpen` / `onOpenChange` | controlled open |
| `progress` / `onProgressChange` | 0…1 |
| `isDisabled` | flag |
