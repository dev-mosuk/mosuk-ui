```tsx
'use client';

import classNames from 'classnames';
import { Calendar } from '@mosuk/ui/components/Calendar';

export default function Example() {
  return (
    <Calendar className={classNames('w-fit')} variant='outline'>
      <Calendar.Header>
        <Calendar.NavButton slot='previous' />
        <Calendar.Heading />
        <Calendar.NavButton slot='next' />
      </Calendar.Header>
      <Calendar.Grid>
        <Calendar.GridHeader />
        <Calendar.GridBody />
      </Calendar.Grid>
    </Calendar>
  );
}
```