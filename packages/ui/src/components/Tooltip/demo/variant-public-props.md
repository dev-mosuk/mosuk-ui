```tsx
'use client';

import { Button } from '@mosuk/ui/components/Button';
import { Tooltip } from '@mosuk/ui/components/Tooltip';

export default function Example() {
  return (
    <Tooltip>
      <Tooltip.Open as={Button} variant='secondary' size={8}>
        Наведите
      </Tooltip.Open>
      <Tooltip.Content variant='secondary'>Подсказка с фоном secondary</Tooltip.Content>
    </Tooltip>
  );
}
```