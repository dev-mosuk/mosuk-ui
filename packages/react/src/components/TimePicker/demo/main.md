```tsx
'use client';

import classNames from 'classnames';
import { TimePicker } from '@mosuk/ui/components/TimePicker';

export default function Example() {
  return (
    <TimePicker
      className={classNames('w-40')}
      placeholder='--:--'
      aria-label='Время'
    />
  );
}
```