```tsx
'use client';

import classNames from 'classnames';
import { ChevronRight } from 'lucide-react';
import { Accordion } from '@mosuk/ui/components/Accordion';

export default function Example() {
  return (
    <Accordion defaultValue={['description']} className={classNames('w-full max-w-md')}>
      <Accordion.Item value='description' className={classNames('py-4')}>
        <Accordion.Header>
          <span>Подробнее о товаре</span>
          <ChevronRight aria-hidden strokeWidth={2} className={classNames('size-4')} />
        </Accordion.Header>
        <Accordion.Content isShadow variant='secondary' className={classNames('pt-1')}>
          <p>Каркас из массива, обивка съёмная.</p>
        </Accordion.Content>
      </Accordion.Item>
    </Accordion>
  );
}
```