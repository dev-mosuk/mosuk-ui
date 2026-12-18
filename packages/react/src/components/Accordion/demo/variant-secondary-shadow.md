```tsx
'use client';

import classNames from 'classnames';
import { Accordion } from '@mosuk/ui/components/Accordion';

export default function Example() {
  return (
    <Accordion defaultValue={['panel']}>
      <Accordion.Item value='panel'>
        <Accordion.Header>Фон secondary + isShadow</Accordion.Header>
        <Accordion.Content variant='secondary' isShadow>
          <p className={classNames('pb-4')}>
            Фон и fade задаёт kit через variant и isShadow, не CSS variables на родителе.
          </p>
        </Accordion.Content>
      </Accordion.Item>
    </Accordion>
  );
}
```