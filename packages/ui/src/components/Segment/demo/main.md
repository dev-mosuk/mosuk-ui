```tsx
'use client';

import { Store, Truck } from 'lucide-react';
import { Segment } from '@mosuk/ui/components/Segment';
import { useState } from 'react';

export default function Example() {
  const [method, setMethod] = useState('pickup');

  return (
    <Segment value={method} onChange={setMethod} variant="secondary">
      <Segment.Button value="pickup">
        <Store strokeWidth={1.5} />
        Самовывоз
      </Segment.Button>
      <Segment.Button value="delivery">
        <Truck strokeWidth={1.5} />
        Доставка
      </Segment.Button>
      <Segment.Indicator />
    </Segment>
  );
}
```