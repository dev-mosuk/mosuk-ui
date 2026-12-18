```tsx
'use client';

import classNames from 'classnames';
import { ScrollShadow } from '@mosuk/ui/components/ScrollShadow';

export default function Example() {
  return (
    <ScrollShadow orientation='vertical' size={40} variant='secondary' className={classNames('h-48')}>
      <div className={classNames('p-4')}>Длинный контент…</div>
    </ScrollShadow>
  );
}
```