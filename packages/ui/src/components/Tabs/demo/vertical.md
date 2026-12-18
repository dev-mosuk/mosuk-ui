```tsx
'use client';

import classNames from 'classnames';
import { Tabs } from '@mosuk/ui/components/Tabs';

export default function Example() {
  return (
    <Tabs orientation='vertical' defaultValue='one' className={classNames('flex gap-4')}>
      <Tabs.Header>
        <Tabs.Header.Indicator />
        <Tabs.Header.Item value='one'>Один</Tabs.Header.Item>
        <Tabs.Header.Item value='two'>Два</Tabs.Header.Item>
      </Tabs.Header>
      <Tabs.Content>
        <Tabs.Content.Item value='one'>Панель 1</Tabs.Content.Item>
        <Tabs.Content.Item value='two'>Панель 2</Tabs.Content.Item>
      </Tabs.Content>
    </Tabs>
  );
}
```