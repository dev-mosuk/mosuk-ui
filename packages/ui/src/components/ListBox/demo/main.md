```tsx
'use client';

import classNames from 'classnames';
import { ListBox } from '@mosuk/ui/components/ListBox';

export default function Example() {
  return (
    <ListBox defaultSelected={['a']} className={classNames('w-48')}>
      <ListBox.Item id='a' textValue='Москва'>
        Москва
        <ListBox.Item.Indicator />
      </ListBox.Item>
      <ListBox.Item id='b' textValue='Казань'>
        Казань
        <ListBox.Item.Indicator />
      </ListBox.Item>
    </ListBox>
  );
}
```