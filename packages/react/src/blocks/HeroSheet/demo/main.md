```tsx
'use client';

import classNames from 'classnames';
import { HeroSheet } from '@mosuk/ui/blocks/HeroSheet';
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
      className={classNames('w-full', 'overflow-hidden', 'rounded-xl')}
    >
      <HeroSheet.Hero className={classNames('flex items-end', 'h-40', 'p-4')}>
        <span>Hero</span>
      </HeroSheet.Hero>

      <HeroSheet.Backdrop />

      <HeroSheet.Sheet
        as='main'
        style={sheetStyle}
        className={classNames('min-h-48', 'p-4')}
      >
        <HeroSheet.Sheet.Handle />
        <span>Sheet</span>
      </HeroSheet.Sheet>
    </HeroSheet>
  );
}
```
