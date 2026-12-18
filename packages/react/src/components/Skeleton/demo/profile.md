```tsx
'use client';

import classNames from 'classnames';
import { Skeleton } from '@mosuk/ui/components/Skeleton';

export default function Example() {
  return (
    <div className={classNames('flex items-center', 'gap-3', 'w-full max-w-sm')}>
      <Skeleton className={classNames('size-12', 'rounded-full')} />
      <div className={classNames('flex flex-col flex-1', 'gap-2')}>
        <Skeleton className={classNames('w-2/5 h-4', 'rounded-full')} />
        <Skeleton variant='secondary' className={classNames('w-3/5 h-3', 'rounded-full')} />
      </div>
    </div>
  );
}
```