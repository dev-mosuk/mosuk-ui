```tsx
'use client';

import classNames from 'classnames';
import { Resizable } from '@mosuk/ui/layout/Resizable';

export default function Example() {
  return (
    <Resizable className={classNames('h-64 w-full')}>
      <Resizable.Panel defaultSize={50}>A</Resizable.Panel>
      <Resizable.Handle />
      <Resizable.Panel>B</Resizable.Panel>
    </Resizable>
  );
}
```
