```tsx
'use client';

import classNames from 'classnames';
import { Tabs } from '@mosuk/ui/components/Tabs';
import { Typography } from '@mosuk/ui/components/Typography';

export default function Example() {
  return (
    <Tabs defaultValue='overview' className={classNames('w-full max-w-md')}>
      <Tabs.Header>
        <Tabs.Header.Indicator />
        <Tabs.Header.Item value='overview'>Обзор</Tabs.Header.Item>
        <Tabs.Header.Item value='api'>API</Tabs.Header.Item>
      </Tabs.Header>

      <Tabs.Content isShadow>
        <Tabs.Content.Item value='overview'>
          <Typography variant='tertiary' type='p3'>
            Краткое описание.
          </Typography>
        </Tabs.Content.Item>
        <Tabs.Content.Item value='api'>
          <Typography variant='tertiary' type='p3'>
            Пропсы и слоты.
          </Typography>
        </Tabs.Content.Item>
      </Tabs.Content>
    </Tabs>
  );
}
```