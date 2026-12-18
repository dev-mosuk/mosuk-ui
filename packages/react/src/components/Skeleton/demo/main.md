```tsx
'use client';

import classNames from 'classnames';
import { Skeleton } from '@mosuk/ui/components/Skeleton';

export default function Example() {
  return (
    <div className={classNames('flex flex-col', 'w-full max-w-md', 'gap-3')}>
      <Skeleton className={classNames('w-2/5 h-5', 'rounded-full')} />
      <Skeleton className={classNames('w-full h-4', 'rounded-full')} />
      <Skeleton className={classNames('w-4/5 h-4', 'rounded-full')} />
      <Skeleton className={classNames('w-3/5 h-4', 'rounded-full')} />
    </div>
  );
}
```